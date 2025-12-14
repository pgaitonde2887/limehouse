from __future__ import annotations

import json
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable


@dataclass(frozen=True)
class Page:
    key: str
    title: str
    lines: list[str]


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


def is_page_header(line: str) -> bool:
    # Page headers in the document are consistently ALL CAPS and often include parentheses.
    # Examples: "HOME PAGE", "ABOUT US (BELOW HOME)", "ACADEMICS (BELOW HOME)".
    if line in {"HOME PAGE", "ACADEMICS (BELOW HOME)", "BOARDING (BELOW HOME)", "ADMISSIONS (BELOW HOME)", "LIFE AT LIME HOUSE (BELOW HOME)", "INTERNATIONAL SUMMER SCHOOL (BELOW HOME)", "NEWS & EVENTS (BELOW HOME)"}:
        return True

    # Covers most of the remaining: "PRIMARY SCHOOL (BELOW ACADEMICS)", etc.
    if re.match(r"^[A-Z0-9 &]+\(BELOW [A-Z0-9 &]+\)$", line):
        return True

    # Some headings have double-spaces before parentheses in source.
    if re.match(r"^[A-Z0-9 &]+\s+\(BELOW [A-Z0-9 &]+\)$", line):
        return True

    return False


def display_title(header: str) -> str:
    # Turn "ABOUT US (BELOW HOME)" into "About Us".
    base = header.split("(", 1)[0].strip()
    words = base.lower().split()
    return " ".join(w.capitalize() if w not in {"&"} else "&" for w in words)


def to_docx(lines: list[str], out_file: Path, title: str) -> None:
    import docx  # type: ignore

    doc = docx.Document()
    doc.add_heading(title, level=1)
    for line in lines:
        # Preserve bullet-like lines from the source (starts with b or hyphen)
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
    out_dir = Path(r"d:\Lime House School\lhs-main\lhs-main\_content_pages")
    out_dir.mkdir(parents=True, exist_ok=True)

    text = src.read_text(encoding="utf-8")
    lines = list(iter_lines(text))

    pages: list[Page] = []
    current_header: str | None = None
    current_lines: list[str] = []

    def flush() -> None:
        nonlocal current_header, current_lines
        if not current_header:
            return
        title = display_title(current_header)
        key = slugify(title)
        pages.append(Page(key=key, title=title, lines=[current_header, *current_lines]))
        current_header = None
        current_lines = []

    for line in lines:
        if is_page_header(line):
            flush()
            current_header = line
            continue
        if current_header is None:
            # Ignore any preamble before first page header.
            continue
        current_lines.append(line)

    flush()

    manifest = []

    for page in pages:
        base = f"{page.key}."  # ensure stable
        txt_path = out_dir / f"{base}txt"
        docx_path = out_dir / f"{base}docx"

        txt_path.write_text("\n".join(page.lines) + "\n", encoding="utf-8")
        to_docx(page.lines, docx_path, page.title)

        manifest.append(
            {
                "key": page.key,
                "title": page.title,
                "source_header": page.lines[0],
                "txt": str(txt_path),
                "docx": str(docx_path),
            }
        )

    (out_dir / "manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    print(f"WROTE {len(pages)} pages to {out_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
