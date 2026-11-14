# Design reference: patterns from designmonks.co

Source: rendered text of `/`, `/services` and `/projects`, fetched on 2026-11-14. Inspiration only; nothing here is to be copied (text, logo, images, illustrations).

**Measured with Playwright (desktop 1440px, 2026-11-14):**
- Fonts: headings Red Hat Display 700; body Outfit 400; accent words in a serif italic (Playfair-style).
- Sizes: hero/section H2 72px and 48px at 1.2 line height; card titles 20px; body 14 to 16px.
- Colors: page `#fafafa`, text `#0a0a0a`, body copy `#333`. Purple accent (replaced by Growmelab green).
- Hero: dark with a dot grid and glow, centred logo, centred two-line heading with serif-italic words, a pill tag, one CTA, then a scrolling strip of large rounded project cards.
- Navigation: the logo is centred at the top; the nav is a dark rounded pill fixed to the bottom of the screen (Projects, Services, CTA, Pricing, More).
- Sections slide up over the hero with a large rounded top edge (about 40px radius).
- Case cards: full-width pastel cards (light blue, lime, orange, pink) that stack as you scroll; serif-italic sector label, title, short text, two stat pairs, a client pill, and an image on the right.
- Section tags: small green outline pill above each heading.
- Client stories: tall rounded photo cards with a dark gradient and quote at the bottom. A black rounded section holds the AI/tools part.

**Still not captured:** exact spacing scale, grid columns, breakpoints and hover states.

## Chrome
- Top bar: wordmark left, a few text links, a "Services" flyout with short descriptors, a pill CTA ("Let's Talk" with arrow) on the right, plus a "More" menu.
- Breadcrumb under the header on inner pages; "back to top" control.

## Homepage order
Hero (two-line H1 with an emphasised second line, rating/trust row, pill CTA, looping strip of project thumbnails) > client logo wall > industry case cards (eyebrow label, title, short text, two stats, whole card links) > CTA > single client story > process strip > services (four cards) > projects > CTA > why choose us > comparison table > testimonials > FAQ accordion > consultation form > footer.

## Patterns to adapt for Growmelab
- Two-line headings with the second line in a different style; short eyebrow labels above section titles.
- Dark pill CTA with an arrow icon, repeated at the end of most sections.
- Logo/thumbnail marquee strips (trust and hero), CSS-only.
- Case cards that are fully clickable and carry a small stat pair. Use only real Growmelab facts, never invented numbers.
- Project filter as simple category pills (Designmonks uses separate category routes; Growmelab can use the same, which suits static hosting).
- Alternating service blocks with sub-service link rows.
- Soft gradient glows behind CTA bands and a large decorative footer wordmark.
- Consultation CTA block with form, direct contact options and a budget selector.
- Footer with grouped link columns, badges row and a legal row.

## Next step
Capture exact measurements (type scale, spacing, grid, colors, motion) with Playwright or user-supplied DevTools/CSS, then append them here.
