# Deployment

GitHub (public repo) + Vercel Hobby (free). The only paid item is the domain `hamzacherif.com`, bought by the owner at Vercel on 2026-12-04 (US$12.03/year, renews 2027-12-04).

## Production

- Vercel project: `hamzacherif` (team `hamzacherifff`), separate from every Internship Hunter AI project.
- URL: <https://hamzacherif.com> (canonical). `www.hamzacherif.com` and `hamzacherif.vercel.app` redirect to it (308).
- Environment variable: `NEXT_PUBLIC_SITE_URL` = the production origin (canonical URLs, sitemap, OG).
- Build: `npm run build` (Vercel autodetects Next.js). Node 20+.

## First-time setup

```bash
npx vercel login                       # once, interactive (owner)
npx vercel link --yes --project hamza-cherif-portfolio
npx vercel env add NEXT_PUBLIC_SITE_URL production   # https://<project>.vercel.app
npx vercel deploy --prod
```

Or in the Vercel dashboard: *Add New → Project → Import* the GitHub repo; every push to `main` then
deploys to production and every PR gets a preview URL.

## Checks after a deploy

```bash
E2E_BASE_URL=https://hamzacherif.com npx playwright test tests/e2e/smoke.spec.ts tests/e2e/seo.spec.ts --project=desktop
node scripts/psi.mjs https://hamzacherif.com/en https://hamzacherif.com/en/work/internship-hunter-ai
```

## Custom domain

`hamzacherif.com`, registered through Vercel (registrar Name.com, nameservers `ns1/ns2.vercel-dns.com`). DNS and
HTTPS are managed by Vercel. In Vercel → Project → Domains:

| Domain | Role |
| --- | --- |
| `hamzacherif.com` | Production (canonical) |
| `www.hamzacherif.com` | 308 → `hamzacherif.com` (Vercel domain redirect) |
| `hamzacherif.vercel.app` | Production alias; `next.config.ts` 308-redirects it to `hamzacherif.com` |

`NEXT_PUBLIC_SITE_URL=https://hamzacherif.com` is set for Production only (type Config: it is public by design).
Search Console and indexing: [SEO_GUIDE.md](SEO_GUIDE.md) section 4.
