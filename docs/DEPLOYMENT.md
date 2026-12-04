# Deployment

Free tier only: GitHub (public repo) + Vercel Hobby. No paid services, no payment method, no custom domain.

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

## Custom domain (later, optional, paid)

Buy a domain at any registrar, add it in Vercel → Project → Domains, set `NEXT_PUBLIC_SITE_URL` to it and
redeploy. Old `*.vercel.app` URLs keep working; canonical tags point to the new domain.

## Rollback

Vercel dashboard → Deployments → previous deployment → *Promote to Production*.
