"""Build privacy-safe public copies of the CVs.

Removes the phone number (and its separator) from the contact line with a true
redaction (the characters are deleted from the content stream, not covered), then
re-centres the remaining "email | city" fragment by re-placing it as a vector form
taken from a copy of the page in which everything else was already redacted.

Usage: python scripts/redact_cv.py <source.pdf> <output.pdf>
The source file is never modified.
"""
import re
import sys

import fitz  # PyMuPDF

PHONE = re.compile(r"^\+?\d[\d ]{6,}$")


def contact_line(page):
    for block in page.get_text("dict")["blocks"]:
        for line in block.get("lines", []):
            text = "".join(s["text"] for s in line["spans"])
            if "@" in text and "+33" in text:
                return line
    raise SystemExit("contact line not found")


def main(src, dst):
    doc = fitz.open(src)
    page = doc[0]
    line = contact_line(page)
    x0, y0, x1, y1 = line["bbox"]
    spans = line["spans"]
    # first span that belongs to the e-mail address
    email_x = next(s["bbox"][0] for s in spans if "@" in s["text"])
    mailto = next((l for l in page.get_links() if l.get("uri", "").startswith("mailto:")), None)
    cut = fitz.Rect(x0 - 1, y0 - 1, email_x - 0.2, y1 + 1)
    page.add_redact_annot(cut, fill=False)
    page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE)

    keep = fitz.Rect(email_x - 0.5, y0 - 1.5, x1 + 1, y1 + 1.5)
    shift = ((x0 + x1) / 2) - ((email_x + x1) / 2)  # negative: move left to re-centre

    # copy of the page containing only the kept fragment
    frag = fitz.open()
    frag.insert_pdf(doc)
    fp = frag[0]
    W, H = fp.rect.width, fp.rect.height
    for r in (fitz.Rect(0, 0, W, keep.y0), fitz.Rect(0, keep.y1, W, H),
              fitz.Rect(0, keep.y0, keep.x0, keep.y1), fitz.Rect(keep.x1, keep.y0, W, keep.y1)):
        fp.add_redact_annot(r, fill=False)
    fp.apply_redactions(images=fitz.PDF_REDACT_IMAGE_REMOVE, graphics=fitz.PDF_REDACT_LINE_ART_REMOVE_IF_TOUCHED)
    for annot_link in fp.get_links():
        fp.delete_link(annot_link)

    # remove the fragment from its original place, then draw it shifted
    page.add_redact_annot(keep, fill=False)
    page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE)
    target = fitz.Rect(keep.x0 + shift, keep.y0, keep.x1 + shift, keep.y1)
    page.show_pdf_page(target, frag, 0, clip=keep)

    # redaction drops links that touch the redacted area: put the mailto link back, shifted
    for link in page.get_links():
        if link.get("uri", "").startswith("mailto:"):
            page.delete_link(link)
    if mailto:
        page.insert_link({"kind": fitz.LINK_URI, "uri": mailto["uri"],
                          "from": fitz.Rect(mailto["from"]) + (shift, 0, shift, 0)})

    doc.set_metadata({"title": "Hamza Cherif - CV", "author": "Hamza Cherif",
                      "creator": "LaTeX with hyperref", "producer": "redact_cv.py (PyMuPDF)"})
    doc.save(dst, garbage=4, deflate=True, clean=True)
    print(f"wrote {dst}, shift {shift:.1f} pt")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
