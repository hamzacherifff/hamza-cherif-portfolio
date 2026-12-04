# Deployment

Free tier only: GitHub (public repo) + Vercel Hobby. No paid services, no payment method. A custom domain is optional and needs the owner's purchase (see SEO_GUIDE.md).

## Production

- Vercel project: `hamza-cherif-portfolio` (separate from every Internship Hunter AI project).
- URL: see README (target `https://hamzacherif.vercel.app`).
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
E2E_BASE_URL=https://hamzacherif.vercel.app npx playwright test tests/e2e/smoke.spec.ts
node scripts/psi.mjs https://hamzacherif.vercel.app/en https://hamzacherif.vercel.app/en/work/internship-hunter-ai
```

## Custom domain

Not bought yet. The options, prices and step-by-step switch are in [SEO_GUIDE.md](SEO_GUIDE.md) (sections 1 and 3).
In short: buy at Vercel, attach apex and www, set `NEXT_PUBLIC_SITE_URL`, redeploy. `next.config.ts` then
308-redirects `hamzacherif.vercel.app` and the www/apex variant to the canonical domain.
