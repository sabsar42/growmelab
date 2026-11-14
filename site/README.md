# Growmelab website

Astro static site, deployed to Cloudflare Pages. No CMS: content lives in files.

## Local development
```sh
npm install
npm run dev          # http://localhost:4321
npm run build        # outputs dist/
npx astro check      # type check
```

## Editing content
| What | Where |
|---|---|
| Contact details, nav, social links, services, industries, process, testimonials | `src/data/site.ts` |
| Portfolio projects | `src/content/projects/*.json` (one file per project) |
| Pricing plans | `src/content/plans/*.json` |
| FAQs | `src/content/faqs/*.json` |
| Colors, fonts, spacing | `src/styles/tokens.css` |
| Page text | `src/pages/*.astro` |

Project fields: `title`, `category` (Social Media, Websites, UI/UX or Branding), `sector`, `summary`, `tone`, `kicker`, `headline`, `sub`, `placeholder`, `order`. Set `"placeholder": false` once real creative is in. Real images are not wired in yet: replace the `PostMock` in `src/components/ProjectCard.astro` and `src/pages/work/[slug].astro` with an `<Image>` from `astro:assets` (files in `src/assets/`).

To replace the logo, overwrite `public/logo.png` (an SVG is better; update the `<img>` paths in `Header.astro`, `Footer.astro` and `SEO.astro`).

## Contact form
`functions/api/contact.ts` is a Cloudflare Pages Function that sends mail through Resend.

Environment variables (Cloudflare dashboard, Pages project, Settings, Variables and Secrets; locally copy `.dev.vars.example` to `.dev.vars`):

| Name | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | yes | Resend API key |
| `CONTACT_FROM` | yes | Sender on a Resend-verified domain |
| `CONTACT_TO` | yes | Where enquiries go (`tazkir@growmelab.com`) |
| `TURNSTILE_SECRET` | optional | Enables Turnstile verification |
| `PUBLIC_TURNSTILE_SITEKEY` | optional | Build-time variable that shows the Turnstile widget |

Test locally: `npm run build && npx wrangler pages dev dist`. Without keys the API returns "The form is not set up yet." A hidden honeypot field also filters basic bots.

## Deploy to Cloudflare Pages
1. Push this folder to a Git repository.
2. Cloudflare dashboard, Workers & Pages, Create, Pages, connect the repo.
3. Build command `npm run build`, output directory `dist`, root directory `site` (if the repo root is the parent folder).
4. Add the environment variables above.
5. Add the custom domain `growmelab.com`.

Redirects go in `public/_redirects`, headers in `public/_headers`. Page URLs match the old site, so no redirects are needed yet.

## Status
See `../MISSING_ASSETS.md` for what still needs supplying. The form has been tested for validation and error handling, but not for a real Resend delivery.
