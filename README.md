# VIKIORA — Official Website

**AI Digital Growth · Building a Smarter Digital Future.**

The official company website for [vikiora.com](https://vikiora.com/). It's built with Next.js (App Router), React,
TypeScript (strict), Tailwind CSS 4 and Motion for React.

---

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, React Server Components, Turbopack) |
| UI | React 19, TypeScript 6 (strict), Tailwind CSS 4 |
| Motion | Motion for React (`motion/react`, LazyMotion), CSS keyframes |
| Hero visual | Custom Canvas 2D "neural sphere" (lazy-loaded, no WebGL dependency) |
| Icons | Lucide React (+ inline SVG brand glyphs) |
| Fonts | Geist Sans / Geist Mono via `geist` (`next/font/local`, self-hosted) |
| Forms | React Hook Form + Zod (shared client/server schema) |
| Email | Resend (server-side only) |
| Testing | Vitest (unit), Playwright (end-to-end) |
| Hosting | Vercel |

**Why no Three.js or GSAP?** The hero's 3D effect comes from a lightweight Canvas 2D projection. It gives a similar
look at a small fraction of the JavaScript and GPU cost. It pauses when off-screen and respects reduced motion. None of
the scroll sequences needed GSAP, so the site avoids loading a second animation system.

## Project structure

```
brand-assets/source/      Original logo files as supplied (unmodified)
public/brand/             Web-optimised logo derivatives + Open Graph image
public/icons/             Manifest icons
scripts/                  generate-brand-assets.mjs
src/
  app/                    Routes (/, about, solutions, products, insights, insights/[slug],
                          contact, privacy-policy, terms), api/contact, sitemap, robots,
                          manifest, icon/apple-icon/favicon
  components/
    animations/           MotionProvider, Reveal, WordReveal, Spotlight
    cards/                ServiceCard, ProductCard, ArticleCard
    forms/                ContactForm
    icons/                Social brand glyphs
    layout/               SiteHeader, SiteFooter, Logo
    sections/             home/*, insights/*, products/*, shared/* (PageHero, CtaPanel, LegalPage)
    seo/                  JsonLd
    ui/                   Button, Section, Badge, Breadcrumbs, Icon
    visuals/              HeroVisual, NeuralSphere, ServiceArt
  content/                company, navigation, services, products, home, articles  ← edit content here
  lib/                    seo, validation, articles, rate-limit, env.server, utils
  styles/globals.css      Design tokens + utilities
  types/content.ts        Content types
tests/unit, tests/e2e
```

Content is kept separate from presentation. To update copy, products or articles, edit the files in `src/content/`.

## Brand assets

| File | Source | Used for |
| --- | --- | --- |
| `public/brand/vikiora-brand.png` | `Vikiora brand.png` (horizontal) | Header logo |
| `public/brand/vikiora-logo-stacked.png` | `favicon new.png` (stacked) | Footer, About page |
| `public/brand/vikiora-symbol.png` | `favicon.jpg` (V symbol) | Hero core |
| `public/brand/vikiora-symbol-512.png` | `favicon.jpg` | JSON-LD logo |
| `src/app/icon.png`, `apple-icon.png`, `favicon.ico`, `public/icons/*` | `favicon.jpg` | Favicons and manifest |
| `public/brand/og-image.png` | `Vikiora brand.png` | Social sharing image |

The derivatives are only resized; the artwork itself is never changed. The supplied files have a dark navy background
and no transparency. To blend that background into the page, the site uses a CSS mask that softly fades the image
edges. The mark and the wordmark are never cropped or recoloured. If you get transparent logo files later, add them to
`brand-assets/source/` and run `npm run brand:assets` again.

## Local development

Requirements: Node.js 20.9+ (tested on Node 24) and npm.

```bash
npm install
cp .env.example .env.local   # optional — needed only for real email delivery
npm run dev                  # http://localhost:3000
```

Scripts:

```bash
npm run typecheck   # TypeScript
npm run lint        # ESLint
npm test            # Vitest unit tests
npm run build       # Production build
npm run test:e2e    # Playwright (run `npm run build` first; run `npx playwright install chromium` once)
npm run check       # typecheck + lint + unit tests + build
```

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL. Defaults to `https://vikiora.com`. |
| `RESEND_API_KEY` | For email | Resend API key. Server-only. |
| `CONTACT_EMAIL` | Optional | Inbox that receives enquiries. Defaults to `vikiora.ai@gmail.com`. |
| `CONTACT_FROM_EMAIL` | For email | Verified sender, e.g. `Vikiora Website <website@vikiora.com>`. |

Never commit `.env*` files. They're already in `.gitignore`.

## Contact form configuration

The form posts to `/api/contact`. That route:

- validates every field on the server with the same Zod schema the client uses;
- rejects submissions that fill the hidden honeypot field, arrive faster than 2.5 seconds, come from another site, or
  are oversized;
- rate-limits each IP to 5 messages per 10 minutes. This limit is held in memory, so on serverless it's best-effort.
  For a hard limit, swap in Upstash or Vercel KV.
- escapes all user content before it goes into the email.

**If Resend isn't configured, the API returns `503 EMAIL_NOT_CONFIGURED`.** The form then tells the visitor that the
message was not sent and shows a direct link to `vikiora.ai@gmail.com`. It never claims a message was delivered when it
wasn't.

To turn on email delivery:

1. Create an account at [resend.com](https://resend.com) and add the domain `vikiora.com`.
2. Add the DNS records Resend shows you (SPF/DKIM, usually TXT and MX records on a subdomain such as `send`) at your
   DNS provider. Wait until Resend marks the domain as **Verified**.
3. Create an API key with "Sending access".
4. In Vercel, go to Project → Settings → Environment Variables and add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (for
   example `Vikiora Website <website@vikiora.com>`) and `CONTACT_EMAIL`. Then redeploy.
5. Send a test enquiry from the live site and confirm it arrives in your inbox.

## GitHub setup

```bash
git init
git add .
git commit -m "Initial release of the Vikiora website"
git branch -M main
git remote add origin https://github.com/<your-account>/vikiora-website.git
git push -u origin main
```

## Vercel deployment

1. Sign in at [vercel.com](https://vercel.com), choose **Add New → Project**, and import the GitHub repository.
2. Vercel detects Next.js automatically. Keep the defaults: build command `next build`, install command `npm install`.
3. Add the environment variables listed above for Production (and Preview if you want).
4. Click **Deploy**. Every push to `main` then deploys to production, and every pull request gets a preview URL.

## Domain and DNS (vikiora.com)

1. In Vercel, open Project → Settings → **Domains** and add `vikiora.com`, then `www.vikiora.com`.
2. Set `vikiora.com` as the primary domain and choose **Redirect** for `www.vikiora.com` → `vikiora.com` (308). The app
   also sends a permanent www-to-apex redirect.
3. At your domain registrar or DNS provider, create the records Vercel shows you. Usually these are:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | `@` | `76.76.21.21` |
   | CNAME | `www` | `cname.vercel-dns.com` |

   Always use the exact values shown in your Vercel dashboard, because they can differ per project. The alternative
   is to point the domain's nameservers to Vercel.
4. Wait for DNS to propagate (minutes to a few hours). Vercel issues the HTTPS certificate automatically.
5. Check the results: `https://vikiora.com` loads, `https://www.vikiora.com` redirects, and `/sitemap.xml` and
   `/robots.txt` are reachable.
6. Optional: submit `https://vikiora.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Content guidelines

- **Articles:** add them to `src/content/articles.ts`. Set `status: "draft"` to keep one hidden. Only `published`
  articles appear in listings, detail pages and the sitemap.
- **Products:** add them to `src/content/products.ts`, always with an honest status. Don't add prices, ratings or
  download links until they are real.
- **Social links:** set the URLs in `src/content/company.ts` → `social`. Links stay disabled, and are left out of the
  structured data, until a URL is set.
- **Legal pages:** these are **templates** and must be reviewed by a lawyer before you rely on them.

## Future architecture

These are planned and documented only; none of them is implemented yet:

- `api.vikiora.com`: Python FastAPI services. Contact submission and content could move behind it.
- `app.vikiora.com`: future SaaS applications.
- `docs.vikiora.com`: technical documentation.
- PostgreSQL: can be added later. Content types in `src/types/content.ts` are already shaped for a database or CMS.

## Security

- Security headers in `next.config.ts`: CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy.
- Secrets are read only in `src/lib/env.server.ts`, on the server.
- No user-generated HTML is rendered. Article content uses structured blocks that React renders safely.
