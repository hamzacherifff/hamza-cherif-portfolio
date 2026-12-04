"""Rewrite the contact line of a CV PDF with the professional address and the portfolio URL.

The line is removed with a true redaction (characters deleted from the content stream), then
re-typeset with the CV's own embedded Type 1 fonts (same face, size and spacing as the LaTeX
output), centred like the original, with clickable mailto: and https: links.

Usage:
  python scripts/update_cv_contact.py <source.pdf> <output.pdf> [--public]

  --public  leaves out the phone number (copy for the website). Without it, the phone number
            is carried over unchanged from the source line (private copy for applications).

The source file is never modified. Nothing read from the source line is printed.
"""
import re
import sys

import pymupdf as fitz

EMAIL = "contact@hamzacherif.com"
SITE = "hamzacherif.com"
SITE_URL = "https://hamzacherif.com"


def contact_line(page):
    for block in page.get_text("rawdict")["blocks"]:
        for line in block.get("lines", []):
            text = "".join(c["c"] for s in line["spans"] for c in s["chars"])
            if "@" in text and "|" in text:
                return line, text
    raise SystemExit("contact line not found")


def embedded_font(doc, page, base):
    for xref, _ext, _type, name, _ref, _enc in page.get_fonts():
        if name.split("+")[-1] == base:
            _n, _e, _t, buf = doc.extract_font(xref)
            return buf
    raise SystemExit(f"font {base} not embedded")


def main(src, dst, public):
    doc = fitz.open(src)
    page = doc[0]
    line, text = contact_line(page)
    parts = [p.strip() for p in text.split("|")]
    phone = next((p for p in parts if re.fullmatch(r"\+?[\d ]{8,}", p)), None)
    city = parts[-1]
    if "@" not in parts[-2] and "@" not in parts[1 if phone else 0]:
        raise SystemExit("unexpected contact line layout")

    rm_span = next(s for s in line["spans"] if "@" not in "".join(c["c"] for c in s["chars"]) and s["font"].startswith("SFRM"))
    size = rm_span["size"]
    baseline = rm_span["origin"][1]
    rm_buf = embedded_font(doc, page, rm_span["font"])
    sy_buf = embedded_font(doc, page, "CMSY9")
    rm, sy = fitz.Font(fontbuffer=rm_buf), fitz.Font(fontbuffer=sy_buf)

    fields = ([] if public or not phone else [phone]) + [EMAIL, SITE, city]
    needed = set("".join(fields)) - {" "}  # TeX fonts have no space glyph: spaces are positioning
    missing = [c for c in needed if not rm.has_glyph(ord(c))]
    if missing or not sy.has_glyph(ord("|")):
        raise SystemExit(f"glyphs missing from the embedded subset: {missing}")

    # inter-word space exactly as typeset by TeX in the source line
    space = next(c["bbox"][2] - c["bbox"][0] for sp in line["spans"] if sp["font"].startswith("SFRM") for c in sp["chars"] if c["c"] == " ")

    def width(f):
        words = f.split(" ")
        return sum(rm.text_length(w, size) for w in words) + (len(words) - 1) * space

    def draw(x, f):
        for w in f.split(" "):
            page.insert_text((x, baseline), w, fontname="cvrm", fontsize=size)
            x += rm.text_length(w, size) + space

    bar = sy.text_length("|", size)
    widths = [width(f) for f in fields]
    total = sum(widths) + (len(fields) - 1) * (2 * space + bar)

    x0, y0, x1, y1 = line["bbox"]
    centre = (x0 + x1) / 2
    old_mailto = [l for l in page.get_links() if l.get("uri", "").startswith("mailto:")]

    page.add_redact_annot(fitz.Rect(x0 - 2, y0 - 1, x1 + 2, y1 + 1), fill=False)
    page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=fitz.PDF_REDACT_LINE_ART_NONE)
    for l in page.get_links():
        if l.get("uri", "").startswith("mailto:"):
            page.delete_link(l)
    del old_mailto

    page.insert_font(fontname="cvrm", fontbuffer=rm_buf)
    page.insert_font(fontname="cvsy", fontbuffer=sy_buf)
    x = centre - total / 2
    for i, (field, w) in enumerate(zip(fields, widths)):
        draw(x, field)
        uri = f"mailto:{EMAIL}" if field == EMAIL else SITE_URL if field == SITE else None
        if uri:
            page.insert_link({"kind": fitz.LINK_URI, "uri": uri, "from": fitz.Rect(x, y0, x + w, y1)})
        x += w
        if i < len(fields) - 1:
            x += space
            page.insert_text((x, baseline), "|", fontname="cvsy", fontsize=size)
            x += bar + space

    doc.set_metadata({**doc.metadata, "producer": "update_cv_contact.py (PyMuPDF)"})
    doc.save(dst, garbage=4, deflate=True, clean=True)
    print(f"wrote {dst} ({'public, no phone' if public else 'private'}), {doc.page_count} page")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    main(args[0], args[1], "--public" in sys.argv)
