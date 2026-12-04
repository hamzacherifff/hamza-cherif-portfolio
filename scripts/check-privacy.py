"""Privacy gate: fails if the phone number, secrets or image metadata could be published.

Scans source, public assets and the built output, extracts the text layer of every PDF,
and checks every JPEG/PNG for EXIF/GPS. Run after `npm run build`.
Usage: python scripts/check-privacy.py
"""
import re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SCAN = ["src", "public", "scripts", "tests", ".next/server/app", ".next/static", "README.md", "docs"]
SKIP = {"node_modules", ".git", "cache"}
TEXT_EXT = {".ts", ".tsx", ".js", ".mjs", ".json", ".md", ".html", ".txt", ".xml", ".css", ".rsc", ".body", ".meta", ".yml", ".py", ".svg"}

PHONE = [re.compile(r"\+33[\s.]?7[\s.]?45"), re.compile(r"0?7[\s.]?45[\s.]?13[\s.]?24[\s.]?33")]
SECRETS = [
    ("private key", re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")),
    ("github token", re.compile(r"gh[pousr]_[A-Za-z0-9]{30,}")),
    ("aws key", re.compile(r"AKIA[0-9A-Z]{16}")),
    ("openai/anthropic key", re.compile(r"sk-(ant-)?[A-Za-z0-9_-]{24,}")),
    ("postgres url with password", re.compile(r"postgres(ql)?://[^:\s]+:[^@\s]{6,}@")),
    ("vercel token", re.compile(r"vercel_[A-Za-z0-9]{20,}")),
]
ALLOW_IN = {"scripts/check-privacy.py", "scripts/redact_cv.py", "tests/unit/content.test.ts"}

problems = []

def rel(p): return p.relative_to(ROOT).as_posix()

for base in SCAN:
    b = ROOT / base
    if not b.exists(): continue
    files = [b] if b.is_file() else [p for p in b.rglob("*") if p.is_file() and not (SKIP & set(p.parts))]
    for f in files:
        r = rel(f)
        if f.suffix.lower() in TEXT_EXT and r not in ALLOW_IN:
            t = f.read_text(encoding="utf-8", errors="ignore")
            for rx in PHONE:
                if rx.search(t): problems.append(f"phone pattern in {r}")
            for name, rx in SECRETS:
                if rx.search(t): problems.append(f"{name} in {r}")

# PDFs: text layer and raw streams
try:
    import pymupdf as fitz
    for pdf in (ROOT / "public").rglob("*.pdf"):
        doc = fitz.open(pdf)
        text = "".join(p.get_text() for p in doc)
        raw = b"".join(doc.xref_stream(x) or b"" for x in range(1, doc.xref_length()) if doc.xref_is_stream(x))
        if doc.page_count != 1: problems.append(f"{rel(pdf)} has {doc.page_count} pages")
        if "+33" in text or "745" in text.replace(" ", ""): problems.append(f"phone in text layer of {rel(pdf)}")
        if b"+33" in raw: problems.append(f"phone bytes in streams of {rel(pdf)}")
        for k, v in (doc.metadata or {}).items():
            if v and re.search(r"\+33|C:\\|Users", v): problems.append(f"metadata {k} leaks in {rel(pdf)}")
except ImportError:
    problems.append("PyMuPDF missing: cannot verify PDFs")

# Images: no EXIF / GPS
from PIL import Image
for img in list((ROOT / "public").rglob("*.jpg")) + list((ROOT / "public").rglob("*.jpeg")) + list((ROOT / "public").rglob("*.png")):
    with Image.open(img) as im:
        exif = im.getexif()
        if len(exif): problems.append(f"EXIF ({len(exif)} tags) in {rel(img)}")
        if im.info.get("exif"): problems.append(f"EXIF blob in {rel(img)}")

if problems:
    print("PRIVACY CHECK FAILED"); [print(" -", p) for p in sorted(set(problems))]; sys.exit(1)
print("privacy check passed: no phone, no secrets, PDFs one page and clean, images without EXIF")
