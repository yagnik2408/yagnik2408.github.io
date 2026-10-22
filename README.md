# Yagnik Domadiya — Portfolio

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 · Three.js / React Three Fiber / Drei. No backend, database or CMS.

## Run

```bash
npm ci
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm run build
npm start            # serve the production build
```

## Content

All copy lives in `constants/` (no strings in components):

- `constants/site.ts` — contact details, nav, SEO strings
- `constants/profile.ts` — intro, skills, experience, education
- `constants/projects.ts` — typed project and case-study data (repo links, verified/unverified evidence)

Add or edit a project in `projects.ts`; its case study page, card, sitemap entry and filter update automatically.
Résumé: replace `public/Yagnik-Domadiya-Resume.pdf`.

## Deploy (Vercel)

1. Push to GitHub: `git remote add origin <repo-url> && git add -A && git commit -m "Portfolio" && git push -u origin main`.
2. Vercel → Add New Project → import the repo. Framework preset: Next.js. Build command `npm run build`, install `npm ci`, no output override.
3. Environment variable: `NEXT_PUBLIC_SITE_URL` = your final URL with no trailing slash (e.g. `https://yourname.com`). It drives canonical URLs, sitemap, robots and Open Graph. Redeploy after setting it.
4. Custom domain: Project → Settings → Domains → add the domain, then create the DNS record Vercel shows (A record for an apex domain, CNAME for `www`).
5. Check `/sitemap.xml`, `/robots.txt` and a project page on the live URL.

## Accessibility and motion

Skip link, semantic headings, visible focus, keyboard-operable filter and menu. The 3D scenes load after idle, pause off-screen, use a lighter material on small screens, and are replaced by a static poster when WebGL is unavailable or `prefers-reduced-motion` is set.
