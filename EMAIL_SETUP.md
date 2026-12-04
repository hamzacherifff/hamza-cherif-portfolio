# E-mail setup: hamzacherif.com

Set up and tested on 2026-12-04. No credentials, recovery codes or private keys are stored in this
repository. The DKIM value below is a **public** key, published in DNS by design.

## Summary

| Item | Value |
| --- | --- |
| Provider | Zoho Mail, **Forever Free** plan, **EU data centre** (zoho.eu) |
| Recurring cost | €0 |
| Primary mailbox | `contact@hamzacherif.com` (sender name "Hamza Cherif") |
| Aliases (same mailbox) | `hc@hamzacherif.com`, `hello@hamzacherif.com` |
| Webmail | https://mail.zoho.eu |
| Admin console | https://mailadmin.zoho.eu |
| Mobile | "Zoho Mail" app (iOS / Android), sign in with `contact@hamzacherif.com` |
| DNS host | Vercel DNS (nameservers unchanged: `ns1/ns2.vercel-dns.com`) |

`hamza@hamzacherif.com` is deliberately **not** created.

## Why Zoho Mail Free

| Option | Send as the domain | Receive | Cost | Rejected because |
| --- | --- | --- | --- | --- |
| **Zoho Mail Free (EU)** | yes, DKIM-signed | yes | €0 | chosen |
| Cloudflare Email Routing | no | forward only | €0 | receive only, needs a nameserver move |
| ImprovMX free | no | forward only | €0 | receive only |
| Gmail "Send mail as" through smtp.gmail.com | yes | via forwarding | €0 | not DKIM-aligned with the domain, DMARC fails |
| Google Workspace / Microsoft 365 | yes | yes | paid | cost |

The first Zoho account was opened on the Canadian data centre (paid plans only) because of a stale
geolocation cookie from a VPN session; it was closed without any purchase and recreated on the EU
data centre.

### Limits of the free plan

- Web and mobile apps only: **no IMAP, POP, SMTP or ActiveSync**, so Gmail cannot send as
  `contact@` and desktop clients (Outlook, Thunderbird, Apple Mail) cannot connect.
- 5 GB per user, 25 MB attachments, 1 domain, up to 30 aliases per mailbox.
- Outgoing volume capped by Zoho (dynamic, roughly 50 external messages per hour at first). Fine for
  personal correspondence, not for mass mailing.
- Upgrade path if IMAP/SMTP or Gmail integration is ever needed: **Mail Lite**, about €1 per user
  per month, billed yearly. Not activated; requires the owner's explicit decision.

## Gmail integration status

Not configured, on purpose. Without IMAP/SMTP, Gmail cannot fetch or send as the domain. Zoho can
forward incoming mail to Gmail (Settings → Mail forwarding), but replying from Gmail would expose the
personal address and break DMARC alignment, so it is left **off**. Read and reply from Zoho (web or
mobile app). Enable forwarding only if you accept that trade-off.

## DNS records

Backup taken before any change: `docs/email/dns-backup-2026-12-04.json`. Nothing existing was
modified or removed (Vercel ALIAS records, CAA records and the Google Search Console TXT are intact).

Records added (Vercel DNS, all confirmed through public resolvers):

| Type | Name | Value | TTL | Vercel record id |
| --- | --- | --- | --- | --- |
| TXT | `@` | `zoho-verification=zb51245505.zmverify.zoho.eu` | 300 | `rec_b2c462bd766eac45777ab89a` |
| MX | `@` | `10 mx.zoho.eu` | 3600 | `rec_972562ce370e6779505d993c` |
| MX | `@` | `20 mx2.zoho.eu` | 3600 | `rec_930e8a5b3ee2004f6a1ee6cb` |
| MX | `@` | `50 mx3.zoho.eu` | 3600 | `rec_dbdd915d2927aeb8b0372d4d` |
| TXT | `@` | `v=spf1 include:zohomail.eu ~all` | 3600 | `rec_49d4cc737650e4c1637669e0` |
| TXT | `zoho2048._domainkey` | `v=DKIM1; k=rsa; p=…` (2048-bit public key from Zoho) | 3600 | `rec_1f03344493e065fe72350b7c` |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:contact@hamzacherif.com; adkim=r; aspf=r; fo=1` | 3600 | `rec_ee63da12b26baafe6b916c53` |

Check them at any time:

```bash
nslookup -type=mx hamzacherif.com 8.8.8.8
nslookup -type=txt hamzacherif.com 8.8.8.8
nslookup -type=txt zoho2048._domainkey.hamzacherif.com 8.8.8.8
nslookup -type=txt _dmarc.hamzacherif.com 8.8.8.8
```

The zone has a wildcard `*` ALIAS record (Vercel). The explicit TXT records at `_dmarc` and
`zoho2048._domainkey` take precedence over it, so they resolve correctly.

### SPF, DKIM, DMARC

- **SPF** allows Zoho's EU servers only. `~all` (soft fail) for now; can become `-all` once nothing
  else sends for the domain.
- **DKIM**: selector `zoho2048`, 2048-bit RSA, set as default in Zoho, status ON. The 1024-bit
  `zmail` selector Zoho proposed was deleted unused.
- **DMARC**: monitoring (`p=none`), aggregate reports to `contact@`. Escalation path:
  1. Read the aggregate reports for 2 to 4 weeks; every legitimate source must show SPF or DKIM
     aligned with `hamzacherif.com`.
  2. Change to `p=quarantine; pct=25`, then `pct=100`.
  3. After another few clean weeks, `p=reject`.
  If a new service ever sends for the domain (newsletter, form tool), add it to SPF and give it
  DKIM **before** tightening.

## Mailbox configuration

- Aliases `hc@` and `hello@` attached to `contact@`; all three land in one inbox. When replying,
  Zoho uses the address the message was sent to.
- Signature "Hamza Cherif (EN)" linked to all three addresses, placed above quoted text. Sources:
  `docs/email/signature-en.{html,txt}`; French version in `docs/email/signature-fr.{html,txt}`
  (paste in Zoho → Settings → Signatures to add it as a second signature).
- Organisation time zone Europe/Paris. Zoho account recovery e-mail: the owner's personal address.

### Security: owner actions

These require the owner personally and are **not** done by any assistant:

1. Enable two-factor authentication: https://accounts.zoho.eu → Security → Multi-Factor
   Authentication (Zoho OneAuth app or an authenticator app).
2. Store the backup verification codes offline (password manager), never in this repository.
3. Check recovery e-mail and phone in https://accounts.zoho.eu → Profile.
4. Use a unique password (password manager).

## Test results (2026-12-04)

| Test | Result |
| --- | --- |
| Gmail → `contact@` | received in the Zoho inbox |
| Gmail → `hc@` | received in the same inbox |
| Gmail → `hello@` | received in the same inbox |
| Zoho `contact@` → Gmail (new message) | Inbox (not spam). `From: Hamza Cherif <contact@hamzacherif.com>`. `spf=pass`, `dkim=pass header.i=@hamzacherif.com header.s=zoho2048`, `dmarc=pass header.from=hamzacherif.com` |
| Zoho reply from `hc@` → Gmail | Inbox (not spam). `From: Hamza Cherif <hc@hamzacherif.com>`, threaded (`In-Reply-To` set). SPF, DKIM (`zoho2048`) and DMARC pass |

No `Reply-To` header is added, so replies go to the sending address. Sending IP: `136.143.169.58`
(`sender-of-o58.zoho.eu`), TLS 1.3. No Outlook test was run (no authorised Outlook recipient).

## How to

- **Add an alias**: mailadmin.zoho.eu → Users → Hamza Cherif → Mail accounts → Email alias → Add.
  Free plan allows up to 30 per mailbox.
- **Change the signature**: mail.zoho.eu → Settings (gear) → Signatures. Keep it text-only, no
  images, under 1 KB.
- **Change the address shown on the site**: `src/content/profile.ts` → `email`. The footer, contact
  block, command palette, copy button and JSON-LD all read it.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Mail not arriving | MX records resolve (above); Zoho admin → Domains → hamzacherif.com shows MX green |
| Mail to recipients in spam | Gmail "Show original": SPF, DKIM, DMARC must say PASS. If DKIM fails, compare the DNS TXT with Zoho admin → Domains → Email configuration → DKIM |
| "Sending limit reached" | Zoho free-plan throttling; wait an hour |
| Zoho asks for a paid plan | Make sure you are on `zoho.eu`, not `zoho.com` or `zohocloud.ca` |

## Rollback

Every change is additive. To undo the e-mail setup entirely, delete the seven records listed above
by id in Vercel (Dashboard → Domains → hamzacherif.com → DNS records, or
`DELETE /v2/domains/hamzacherif.com/records/<id>`), then restore `profile.email`. The original zone
is in `docs/email/dns-backup-2026-12-04.json`. Removing only the MX records stops reception without
touching the website, which uses the ALIAS records.

## Domain renewal

The domain is registered through Vercel until **2027-12-04** with **auto-renew off**. Turn it on in
Vercel → Domains → hamzacherif.com (requires a billing address on the account), or the e-mail stops
working when the domain expires.
