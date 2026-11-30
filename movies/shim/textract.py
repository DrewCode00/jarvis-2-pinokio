"""Stand-in for `textract`, which the Movie-Script-Database scrapers import.

textract 1.6.3 no longer installs on current Python/pip, and the scrapers only
call textract.process(path, encoding=...) to pull text out of PDF and DOC
scripts. This does the same for PDFs with pdfminer.six. Word .doc files are
skipped (returns empty text), so those few scripts are left out.
"""


def process(path, encoding="utf-8", **_):
    path = str(path)
    if path.lower().endswith(".pdf"):
        from pdfminer.high_level import extract_text
        return extract_text(path).encode(encoding, errors="ignore")
    return b""
