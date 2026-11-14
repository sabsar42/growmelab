# GROWMELAB: WEBSITE REBUILD

Build the complete Growmelab website as a working Astro project. Do not stop at a proposal or static mockup.

## Goal

Rebuild https://growmelab.com/ so it **looks and feels like https://www.designmonks.co/**: the same level of polish, the same layout rhythm, type scale feel, navigation, hero composition, portfolio presentation, section pacing, footer and motion restraint. Use Growmelab's own palette and content.

- **Keep from Growmelab:** colors, logo, icons, brand personality. Inspect the live site, CSS and assets to extract them. Do not recreate, recolor or distort the logo.
- **Do not copy from Designmonks:** text, logo, images, illustrations, branding or other assets. All copy and visuals are original Growmelab.
- Fonts, layout, section names and page structure may all change. Invent memorable section headlines instead of "What we do / How it works / Our work".
- If a live site is blocked to automated access, ask me for assets. Do not assume they don't exist.

## Business facts (use verbatim, never invent more)

- Growmelab: creative social media and design studio. Founded 2021. Team in Sylhet, Bangladesh. Main market: UK independent small businesses; clients outside the UK are welcome.
- Email: tazkir@growmelab.com
- WhatsApp: +44 7441 345397
- WhatsApp link: https://wa.me/447441345397?text=Hi%20Growmelab%2C%20I%27d%20like%20a%20free%20sample%20post%20for%20my%20business.
- **Halal-only by choice.** We do not accept: alcohol and beer, gambling, interest-based finance, adult or dating content, tobacco or vape, pork products. Present this confidently, not apologetically.
- Trust signals (only these): founded 2021; trusted by Sweet Hut; clients approve every post before publishing.
- Main conversion: **Get a Free Sample Post**. Secondary: **WhatsApp Us**. Closing offer: "Get a free sample post for your business. Tell us about your business and we'll make one post, designed for you, within 48 hours. No card, no contract."

### Services
- **Social media marketing:** monthly content strategy, post designs, captions, short-form video where applicable, Facebook / Instagram / TikTok publishing, Meta Ads setup and management, client approval workflow.
- **UI/UX and website design:** website design, landing pages, Shopify product pages, app screens, digital experiences.

### Industries
Restaurants and takeaways; salons, shops and trades; halal brands; Muslim charities.

### Process
1. Tell us about your business.
2. Receive a free sample post within 48 hours.
3. Choose a suitable plan.
4. We plan, design and publish your content after your approval.

### Why Growmelab
Halal-only by choice; client approval before publishing; consistent monthly content; creative support; simple communication; less work for the business owner.

### Pricing (three plans; NO prices)
- **Starter:** 8 designed posts with captions; Facebook and Instagram; monthly content plan; client approval; 14-day free trial.
- **Growth:** 12 designed posts with captions; Facebook, Instagram and TikTok; Meta Ads setup and management; monthly content plan; client approval; 14-day free trial.
- **Scale:** 16 designed posts with captions; Facebook, Instagram and TikTok; Meta Ads management; Google Business Profile updates; short videos; one additional design per month.
- Quoted in GBP, USD or AUD. Ad budget is paid separately by the client. Plans are paid monthly in advance. Do not invent prices.

### Example work (inspect real assets before choosing)
Restaurant "Biryani Night"; charity "Ramadan Appeal"; fashion "Winter Collection"; salon "Bridal Season Bookings"; a restaurant website; a Shopify product page. Categories: Social Media, Websites, UI/UX, Branding.

### FAQ topics
What won't you do? How quickly do I get my free sample post? Can I talk to someone first? Is there a free trial? How do I pay? Do you work outside the UK? (Improve the wording.)

## Stack

- **Astro** (latest stable), TypeScript strict, static output, reusable components.
- Tailwind v4 or scoped CSS, with all design tokens (colors, type, spacing) in one file, `src/styles/tokens.css`.
- **No CMS for now.** Content lives in the repo:
  - `src/content/` collections with Zod schemas: projects, services, pricing, faqs, testimonials, team.
  - `src/data/site.ts`: nav, contact details, social links, CTAs.
  - Keep content separate from layout so a CMS can be added later without rewriting components.
- **Deploy: Cloudflare Pages** (static). Redirects in `public/_redirects`, headers in `public/_headers`. No adapter unless SSR is truly needed.
- **Contact form:** Cloudflare Pages Function at `functions/api/contact.ts`, sending via **Resend**, with **Turnstile** spam protection. Secrets in Cloudflare env vars, `.dev.vars` locally (git-ignored), `.dev.vars.example` committed.
- Fonts self-hosted (Fontsource). Images via `astro:assets`, lazy-loaded.

## Motion: minimal and selective

- CSS only: a small vanilla `IntersectionObserver` reveal, hover transitions, Astro view transitions.
- **No GSAP, no Motion, no smooth-scroll library, no loading screen, no scroll hijacking.**
- Respect `prefers-reduced-motion`.
- At most 2–3 signature moments (e.g. hero text reveal, portfolio hover, closing CTA).

## Pages (keep existing URLs for SEO)

`/`, `/social-media-marketing/`, `/restaurants/`, `/halal-marketing/`, `/website-design/`, `/work/` (with category filter) and `/work/[slug]/`, `/about/`, `/contact/`, `/privacy/` (preserve the existing legal text; adapt only the styling). Redirect any URL that changes.

## Homepage sections

Hero (what we do, who we help, why it matters, both CTAs) · trust · selected work (asymmetric, editorial, not identical cards) · services · industries · process · why Growmelab · halal-only commitment · pricing · testimonials · FAQ · closing CTA (a strong visual moment) · footer (logo, description, nav, services, email, WhatsApp, socials, privacy, copyright).

Each section gets its own composition within one cohesive system. Avoid generic SaaS or WordPress-template looks, repeated rounded cards, heavy gradients, blobs and glassmorphism.

Inner pages: Social Media Marketing (workflow, deliverables, platforms, approvals, plans); Restaurants (food creative, offers, menu promotion, local engagement, Meta ads); Halal Marketing (the positioning and who it suits); Website Design (websites, landing pages, Shopify, UI/UX); Work (portfolio + details); About (real story only); Contact (conversion-focused form + WhatsApp + email).

## Hard rules

- Never invent prices, statistics, awards, customer numbers, testimonials, people, bios or project results.
- Testimonials and team photos are clearly replaceable placeholders until real ones are supplied.
- Missing images get tasteful branded placeholders at the correct size. Never use unrelated stock photos as client work.
- No fake forms or buttons. The contact form needs validation, loading, success and error states, accessible labels and spam protection.
- Do not claim the form works until you have tested it. If credentials are missing, prepare the integration and document what's needed.
- Flag any business fact you cannot establish in `MISSING_ASSETS.md`.

Contact form fields: name, business name, email, website or social profile, business category, services required, optional message.

## Quality

- Responsive: large desktop, laptop, tablet, mobile. Recompose for small screens, don't just shrink. No horizontal overflow.
- SEO: unique titles and meta descriptions, canonical URLs, Open Graph, `@astrojs/sitemap`, robots.txt, JSON-LD (Organization/LocalBusiness), one `h1` per page.
- Accessibility: contrast, keyboard navigation, alt text, reduced motion.
- Performance: avoid unnecessary JS; target Lighthouse 95+.
- Clean code: reusable components, centralized tokens, no duplication, no hardcoded secrets, environment variables for config.

## Milestones: do ONE at a time, then stop and report

**Stop 1: Audit and scaffold.**
- Fetch growmelab.com and its pages; extract colors, logo, icons, images, copy, SEO metadata. Study designmonks.co on desktop and mobile (Playwright if available): grid, type scale, nav, hero, portfolio, footer, motion.
- Write only three files: `BRAND_AUDIT.md` (what must be preserved), `DESIGN_REFERENCE.md` (concrete Designmonks patterns to match: sizes, spacing, layouts), `MISSING_ASSETS.md` (what I need to supply).
- Scaffold the Astro project: tokens, base layout, nav, footer, SEO component, content collections and schemas, Cloudflare config. `npm run build` must pass.

**Stop 2: All pages and the form.**
- Build the homepage first (all sections, placeholder content, CSS motion), then the inner pages: service pages, `/work/` with filter and detail pages, `/about/`, `/contact/`, `/privacy/`.
- Build the contact form and Pages Function. Test locally with `wrangler pages dev`.
- Show screenshots at 1440 / 1024 / 390 px next to Designmonks screenshots.

**Stop 3: QA and deploy.** `astro check`, broken links, missing images, console errors, accessibility, Lighthouse, redirects, sitemap, Cloudflare Pages deploy. Report real results and honest gaps.

Make reasonable decisions on small creative questions without asking. Commit at each stop.

## Docs

One `README.md`: local development, environment variables, editing content files, replacing assets, Cloudflare deployment, form configuration.
