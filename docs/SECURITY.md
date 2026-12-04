# Security and privacy

## Threat model

A static personal site. Assets worth protecting: the owner's private data (phone number, address,
documents), credentials of the accounts that deploy it, and the integrity of the published claims.
There are no user accounts, forms, cookies other than the language preference, analytics or third-party scripts.

## Personal data policy

| Data | Published? | Where / how |
| --- | --- | --- |
| Name, photo, city (Lille), e-mail, GitHub, LinkedIn | yes | site and CVs |
| Phone number | **no** | removed irreversibly from the public CVs (see below); not in source, build or history |
| Home address, date of birth, passport/visa, transcripts | no | never added |
| Private repositories, recruiter or personal messages | no | never read or copied |
| Employer (AXODYN) internals, employee names, internal screenshots | no | case study uses illustrations and public-level descriptions only |

## CV redaction (irreversible)

`scripts/redact_cv.py` uses PyMuPDF redaction annotations, which **remove** the text, glyphs and drawing
operators under the area and rewrite the content stream (`apply_redactions`), then saves with
`garbage=4` so orphaned objects are dropped. The e-mail/city fragment is re-placed to keep the header centred.
Verified by `scripts/check-privacy.py`: one page each, `+33` absent from the text layer *and* from every
decompressed stream, metadata clean. Originals in Downloads were never modified.

## Automated gates

- `python scripts/check-privacy.py` (CI): phone patterns, private keys, GitHub/AWS/OpenAI/Anthropic/Vercel
  tokens, database URLs with passwords in `src`, `public`, `scripts`, `tests`, docs and the **built output**;
  PDF page count/text/streams; EXIF in every image.
- Gitleaks in CI over the full git history.
- Unit test `content.test.ts`: no phone, Imperial wording stays "pending", McKinsey not "certified",
  excluded projects absent.

## Headers

CSP `default-src 'self'` (inline scripts/styles allowed for the theme boot script and Next's runtime;
no external origins), `frame-ancestors 'none'`, X-Frame-Options DENY, nosniff, strict referrer policy,
Permissions-Policy denying camera/mic/geolocation. HSTS from Vercel. No secrets exist in this project;
`NEXT_PUBLIC_SITE_URL` is public by design.

## Reporting

Open a GitHub issue without personal data, or e-mail the address on the site.
