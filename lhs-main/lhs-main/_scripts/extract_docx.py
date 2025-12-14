from __future__ import annotations

from pathlib import Path


def main() -> int:
    docx_path = Path(r"d:\Lime House School\Website Content Format.docx")
    out_dir = Path(r"d:\Lime House School\lhs-main\lhs-main\_content_extracted")
    out_dir.mkdir(parents=True, exist_ok=True)

    try:
        import docx  # type: ignore
    except Exception:
        raise SystemExit(
            "python-docx is not installed. Run: python -m pip install python-docx"
        )

    document = docx.Document(str(docx_path))

    lines: list[str] = []
    for para in document.paragraphs:
        text = (para.text or "").rstrip()
        if text:
            lines.append(text)

    output_text = "\n".join(lines)
    out_file = out_dir / "Website Content Format.txt"
    out_file.write_text(output_text, encoding="utf-8")

    print(f"WROTE {out_file} chars={len(output_text)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
