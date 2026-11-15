# Growmelab Website

A complete website rebuild for **Growmelab**, a creative social media and design studio serving independent small businesses in the UK. Built with Astro, deployed on Cloudflare Pages.

> **Client:** Growmelab (founded 2021, studio in Sylhet, Bangladesh, main market the UK)
> **Project:** Full redesign and build of https://growmelab.com/, from research to a working, deployable site.

![Homepage on desktop](docs/home-desktop.jpg)

## The brief

Growmelab wanted its website to look and feel like a premium international creative studio rather than a typical agency template, while keeping the brand recognisable: the logo, the green and navy colour theme and the brand personality. Everything else was open to redesign.

The main goal was **lead generation**: get small-business owners to request a **free sample post**, or message the studio on WhatsApp.

Key constraints from the client:
- Halal-only positioning, communicated confidently, with a clear list of work the studio does not take.
- No invented content: no made-up prices, statistics, testimonials or biographies.
- Fast, accessible and easy to host, with the form working without a server to maintain.

## What was built

| Area | Details |
|---|---|
| **Pages** | Home, Services and Pricing, Restaurants, Halal Marketing, Website and UI/UX Design, Work (with category filter), 10+ project detail pages, About, Contact, Privacy, 404 |
| **Portfolio** | Real studio design work shown in a scrolling hero gallery, stacked project cards and a filterable work page, with a detail page per project |
| **Conversion** | A dedicated "Get Free Sample Post" call to action in the hero, nav, plans, closing section and contact form |
| **Contact form** | Validation, loading, success and error states, spam protection (honeypot plus optional Cloudflare Turnstile) and email delivery through Resend |
| **Navigation** | A floating glass nav: Home, Work, Free Sample, Pricing, More |
| **Design system** | Central tokens for colour, type and spacing; reusable components; gradient accent headings; five coordinated card themes |
| **Responsive** | Designed separately for large desktop, laptop, tablet and phone, checked for horizontal overflow at 1440, 390 and 360px |
| **SEO** | Per-page titles and descriptions, canonical URLs, Open Graph image, sitemap, robots.txt, Organization structured data, old URLs kept |
| **Accessibility** | Semantic HTML, skip link, visible focus states, labelled form fields, keyboard-friendly menu, reduced-motion support |

<table>
<tr>
<td width="62%"><img src="docs/industries.jpg" alt="Industry cards"></td>
<td width="38%"><img src="docs/home-mobile.jpg" alt="Homepage on mobile"></td>
</tr>
</table>

![Selected work section](docs/work.jpg)

## Design approach

The visual direction takes cues from premium studio sites (large editorial type, serif-italic accent words, rounded sections that slide over a dark hero, stacked project cards) and applies them to Growmelab's own identity:

- **Colour:** the green and navy from the Growmelab logo, with tinted card themes that share the same lightness so no card overpowers another.
- **Type:** Red Hat Display for headings, Outfit for body text, Playfair Display italic for accent words.
- **Motion:** deliberately minimal and CSS-only. A small scroll-reveal, a scrolling project gallery and hover transitions, with no animation libraries. It respects `prefers-reduced-motion`.
- **Content:** the logo, colours, services, pricing plan contents and business facts come from the client. Nothing was invented.

## Tech stack

- **[Astro](https://astro.build/)** with TypeScript (strict), static output
- **Content collections** (Zod-validated JSON) for projects, pricing plans and FAQs, plus a typed `site.ts` for site-wide data. No CMS yet; the structure is ready for one.
- **Plain CSS** with design tokens, no UI framework
- **Cloudflare Pages** for hosting and a **Pages Function** for the contact form
- **Resend** for email, **Cloudflare Turnstile** (optional) for spam protection
- Fonts self-hosted through Fontsource, images optimised by `astro:assets`

## Project structure

```
growmelab/
├── site/                     Astro project
│   ├── src/
│   │   ├── components/       Header, Footer, Team, Plans, Faq, CtaBand, ...
│   │   ├── content/          projects, plans, faqs (JSON)
│   │   ├── data/site.ts      contact details, services, team, process
│   │   ├── pages/            one file per route
│   │   ├── styles/           tokens.css and global.css
│   │   └── assets/           project and team images
│   ├── functions/api/        contact form (Cloudflare Pages Function)
│   └── public/               logo, favicon, share image, _headers, _redirects
├── docs/                     screenshots used in this README
├── BRAND_AUDIT.md            what must stay recognisable about the brand
├── DESIGN_REFERENCE.md       design patterns the build follows
└── MISSING_ASSETS.md         what the client still needs to supply
```

## Getting started

Requires Node 22 or newer.

```sh
cd site
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into site/dist
npx astro check    # type check
```

To test the contact form locally:

```sh
cp .dev.vars.example .dev.vars      # then fill in the keys
npm run build && npx wrangler pages dev dist
```

## Environment variables

Set these in the Cloudflare Pages project (Settings, Variables and Secrets). Never commit real values.

| Name | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Yes | Sends the enquiry email |
| `CONTACT_FROM` | Yes | Sender on a domain verified in Resend |
| `CONTACT_TO` | Yes | Where enquiries are delivered |
| `TURNSTILE_SECRET` | Optional | Verifies the Turnstile spam check |
| `PUBLIC_TURNSTILE_SITEKEY` | Optional | Build-time key that shows the Turnstile widget |

Until the first three are set, the form shows a clear "not set up yet" message instead of failing silently.

## Deployment

Hosted on **Cloudflare Pages**, connected to this repository.

| Setting | Value |
|---|---|
| Production branch | `main` |
| Root directory | `site` |
| Build command | `npm run build` |
| Output directory | `dist` |

Every push to `main` redeploys the site. Redirects live in `site/public/_redirects` and security headers in `site/public/_headers`.

## Editing content

| What | Where |
|---|---|
| Contact details, nav, services, industries, process, team, testimonials | `site/src/data/site.ts` |
| Portfolio projects | `site/src/content/projects/*.json` (add an image in `site/src/assets/work/` and reference it) |
| Pricing plans | `site/src/content/plans/*.json` |
| FAQs | `site/src/content/faqs/*.json` |
| Colours, fonts, spacing | `site/src/styles/tokens.css` |

## Status

Built and deployed. Still waiting on the client for items listed in [MISSING_ASSETS.md](MISSING_ASSETS.md), mainly:
- real testimonials (two clearly marked placeholders are shown for now),
- social media creative to replace the placeholder examples,
- the original privacy policy wording,
- higher-resolution team photos and a connected domain.

The contact form is tested for validation and error handling; live email delivery needs the client's Resend keys.
