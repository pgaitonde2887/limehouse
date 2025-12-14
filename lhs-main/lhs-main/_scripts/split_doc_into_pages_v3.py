from __future__ import annotations

import json
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable


@dataclass
class Section:
    heading: str
    lines: list[str]


@dataclass
class Page:
    header: str
    title: str
    key: str
    sections: list[Section]


SECTION_MARKERS = {"TOP SECTION", "BOTTOM SECTION", "FOOTER", "Note"}


def slugify(value: str) -> str:
    value = value.strip().lower()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    value = value.strip("-")
    return value or "page"


def iter_lines(text: str) -> Iterable[str]:
    for raw in text.splitlines():
        line = raw.rstrip()
        if line:
            yield line


def is_page_start(line: str) -> bool:
    # True top-level page headers.
    if line == "HOME PAGE":
        return True

    # Most pages are like "ABOUT US (BELOW HOME)", "PRIMARY SCHOOL (BELOW ACADEMICS)", etc.
    if "(BELOW " in line and line.endswith(")"):
        # Exclude in-page section headers like "SECTION 1 (BELOW TOP SECTION)".
        if re.match(r"^SECTION\s+\d+\s*\(BELOW .+\)$", line):
            return False
        # Exclude in-page sections like "OUR CORE VALUES SECTION 1 (BELOW TOP SECTION)".
        if re.match(r"^OUR CORE VALUES SECTION\s+\d+\s*\(BELOW .+\)$", line):
            return False
        return True

    return False


def is_section_start(line: str) -> bool:
    if line in SECTION_MARKERS:
        return True
    if re.match(r"^SECTION\s+\d+\s*\(BELOW .+\)$", line):
        return True
    if re.match(r"^OUR CORE VALUES SECTION\s+\d+\s*\(BELOW .+\)$", line):
        return True
    return False


def page_title_from_header(header: str) -> str:
    if header == "HOME PAGE":
        return "Home"
    base = header.split("(", 1)[0].strip()
    words = base.lower().split()
    return " ".join(w.capitalize() if w != "&" else "&" for w in words)


def section_key(heading: str) -> str:
    if heading == "TOP SECTION":
        return "top"
    if heading == "BOTTOM SECTION":
        return "bottom"
    if heading == "FOOTER":
        return "footer"
    if heading == "Note":
        return "note"

    m = re.match(r"^SECTION\s+(\d+)", heading)
    if m:
        return f"section-{m.group(1)}"

    m2 = re.match(r"^OUR CORE VALUES SECTION\s+(\d+)", heading)
    if m2:
        return f"core-values-section-{m2.group(1)}"

    return slugify(heading)


def section_index_prefix(heading: str) -> str:
    if heading == "TOP SECTION":
        return "00"

    m = re.match(r"^SECTION\s+(\d+)", heading)
    if m:
        return f"{int(m.group(1)):02d}"

    m2 = re.match(r"^OUR CORE VALUES SECTION\s+(\d+)", heading)
    if m2:
        # Keep these after standard sections
        return f"{50 + int(m2.group(1)):02d}"

    if heading == "BOTTOM SECTION":
        return "90"
    if heading == "FOOTER":
        return "95"
    if heading == "Note":
        return "99"

    return "60"


def to_docx(title: str, sections: list[Section], out_file: Path) -> None:
    import docx  # type: ignore

    doc = docx.Document()
    doc.add_heading(title, level=1)

    for sec in sections:
        doc.add_heading(sec.heading, level=2)
        for line in sec.lines:
            if line.startswith("•"):
                doc.add_paragraph(line.lstrip("• "), style="List Bullet")
            elif re.match(r"^\d+\)\s+", line):
                doc.add_paragraph(line, style="List Number")
            else:
                doc.add_paragraph(line)

    out_file.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(out_file))


def to_section_docx(page_title: str, section: Section, out_file: Path) -> None:
    import docx  # type: ignore

    doc = docx.Document()
    doc.add_heading(page_title, level=1)
    doc.add_heading(section.heading, level=2)
    for line in section.lines:
        if line.startswith("•"):
            doc.add_paragraph(line.lstrip("• "), style="List Bullet")
        elif re.match(r"^\d+\)\s+", line):
            doc.add_paragraph(line, style="List Number")
        else:
            doc.add_paragraph(line)

    out_file.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(out_file))


def main() -> int:
    src = Path(r"d:\Lime House School\lhs-main\lhs-main\_content_extracted\Website Content Format.txt")
    out_root = Path(r"d:\Lime House School\lhs-main\lhs-main\_content_pages_v3")
    out_root.mkdir(parents=True, exist_ok=True)

    lines = list(iter_lines(src.read_text(encoding="utf-8")))

    pages: list[Page] = []
    current_page_header: str | None = None
    current_page_lines: list[str] = []

    def flush_page() -> None:
        nonlocal current_page_header, current_page_lines
        if not current_page_header:
            return

        title = page_title_from_header(current_page_header)
        key = slugify(title)

        sections: list[Section] = []
        current_section_heading: str | None = None
        current_section_lines: list[str] = []

        def flush_section() -> None:
            nonlocal current_section_heading, current_section_lines
            if not current_section_heading:
                return
            sections.append(Section(heading=current_section_heading, lines=current_section_lines))
            current_section_heading = None
            current_section_lines = []

        for line in current_page_lines:
            if is_section_start(line):
                flush_section()
                current_section_heading = line
                continue

            if current_section_heading is None:
                current_section_heading = "TOP SECTION"

            current_section_lines.append(line)

        flush_section()

        pages.append(Page(header=current_page_header, title=title, key=key, sections=sections))
        current_page_header = None
        current_page_lines = []

    for line in lines:
        if is_page_start(line):
            flush_page()
            current_page_header = line
            continue
        if current_page_header is None:
            continue
        current_page_lines.append(line)

    flush_page()

    manifest: list[dict] = []

    for page in pages:
        page_dir = out_root / page.key
        page_dir.mkdir(parents=True, exist_ok=True)

        combined_txt_lines: list[str] = [page.header]
        for sec in page.sections:
            combined_txt_lines.append("")
            combined_txt_lines.append(sec.heading)
            combined_txt_lines.extend(sec.lines)

        (page_dir / "page.txt").write_text("\n".join(combined_txt_lines).strip() + "\n", encoding="utf-8")
        to_docx(page.title, page.sections, page_dir / "page.docx")

        sec_entries: list[dict] = []
        for sec in page.sections:
            idx = section_index_prefix(sec.heading)
            skey = section_key(sec.heading)
            base = f"{idx}-{skey}"

            txt_path = page_dir / f"{base}.txt"
            docx_path = page_dir / f"{base}.docx"

            txt_body = "\n".join([sec.heading, *sec.lines]).strip() + "\n"
            txt_path.write_text(txt_body, encoding="utf-8")
            to_section_docx(page.title, sec, docx_path)

            sec_entries.append(
                {
                    "heading": sec.heading,
                    "key": skey,
                    "index": idx,
                    "txt": str(txt_path),
                    "docx": str(docx_path),
                }
            )

        manifest.append(
            {
                "page_key": page.key,
                "page_title": page.title,
                "source_header": page.header,
                "dir": str(page_dir),
                "page_txt": str(page_dir / "page.txt"),
                "page_docx": str(page_dir / "page.docx"),
                "sections": sec_entries,
            }
        )

    (out_root / "manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    print(f"WROTE {len(pages)} pages to {out_root}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
