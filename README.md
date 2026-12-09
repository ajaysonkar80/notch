# Notch — marketing site

Landing page, trial flow and legal pages for the Windows "notch / dynamic island" app.
Built to convert first, look premium second, and be trivially re-skinned with the real
product name, widget list and screenshots once the Windows build is ready.

```
Next.js 15 (App Router) · React 19 · Tailwind CSS v4 · TypeScript
```

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

Deploy target: Vercel (zero config). Any Node host works — every page is static.

## Where everything lives

| What | File |
| --- | --- |
| **All copy, price, trial, widget list, FAQs, proof, footer** | `src/config/site.ts` |
| Design tokens, motion, utilities | `src/app/globals.css` |
| Icons (inline SVG, no icon library) | `src/components/ui/icons.tsx` |
| The interactive island mockup | `src/components/notch/notch-demo.tsx` + `widgets.tsx` |
| Section components | `src/components/site/*` |
| Landing page composition | `src/app/page.tsx` |
| Trial / download page | `src/app/download/page.tsx` |
| Legal | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |
| Metadata, sitemap, robots, OG image | `src/app/layout.tsx`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx` |

Change `site.ts` and the whole site follows — nav, hero proof line, pricing, FAQ,
footer, JSON-LD, OG image. No component edits needed.

## Icons

There is **no icon library** in `package.json` — no `lucide-react`, no `react-icons`.
Every glyph is served from `src/components/ui/icons.tsx`, a generated file of inline
Tabler Icons (MIT) SVGs that inherit `currentColor` and take a `strokeWidth` prop,
so they size with `className="size-4"` exactly like the old components.

```tsx
import { ArrowRight } from "@/components/ui/icons";
<ArrowRight className="size-4" strokeWidth={1.75} />;
```

`src/components/ui/icon.tsx` is the name-keyed wrapper used by `site.ts` widget and
behaviour data (`<Icon name="clipboard" />`).

These were generated locally because the iconserve MCP was returning
`Please enable R2 through the Cloudflare Dashboard (10042)` for every set. To switch
to iconserve-hosted icons later, keep the same export names — that file is the only
place that needs to change.

## Before this goes live — replace these placeholders

1. **Product name + domain** — `site.name`, `site.domain`, `site.url`. Currently
   "Notch" / `notch.app`. This also drives metadata, JSON-LD, OG image and footer.
2. **Proof numbers** — `site.proof.headline` claims "4,000+". Invented. Replace with
   real numbers or delete the claim.
3. **Testimonials** — `site.testimonials` are written placeholders. Swap in real,
   permissioned quotes with real names before launch. Do not ship fabricated reviews.
4. **Widget list** — `site.widgets` is a plausible 9-widget set (music, meetings,
   clipboard, focus, stats, notifications, shelf, scratchpad, AI). Replace with the
   real feature list; the grid, counts and pricing bullets all read from this array.
5. **Screenshots** — the hero currently uses a **live CSS mockup**, not screenshots.
   When you have real captures, drop them in `public/shots/` and replace `<NotchDemo />`
   in `src/components/site/hero.tsx` (or keep the mockup — it demos interaction).
6. **Email** — `hello@notch.app` appears in the footer, FAQ and legal pages.
7. **Legal review** — privacy/terms are a sensible draft, not legal advice. The terms
   assume India governing law (Pune) and a Cashfree merchant account.
8. **System requirements** — download page states 64-bit, <60 MB, <1% idle. Verify
   against the real build.
9. **Version strings** — `v0.1 beta` in the footer and download page.

## Cashfree (not wired yet)

The money path is deliberately stubbed. Everything routes to `/download`, which is
currentlya beta-waitlist page. To connect subscriptions:

1. Create the plan in Cashfree (₹999/month, 7-day trial).
2. Add an API route `POST /api/checkout` that creates a Cashfree subscription/session
   and returns the payment link; point the trial CTAs at it (they all live in
   `src/components/site/pricing.tsx`, `hero.tsx`, `final-cta.tsx`, `nav.tsx`,
   `mobile-cta.tsx`, and `src/app/download/page.tsx`).
3. Add `/checkout/success` + a webhook handler that issues the licence key.
4. Add a licence-validation endpoint the desktop app can call, and a `/account`
   page for cancellation. Cancellation copy already promises "one click, no email".

Do not launch a trial CTA until step 1–3 exist; the current copy promises "no charge
for 7 days".

## Programmatic SEO — deliberately not built

You said no pSEO until there is content. The site is ready for it:

- `sitemap.ts` maps a route array — add generated routes there.
- Add `src/app/(seo)/use-cases/[slug]/page.tsx` with `generateStaticParams()` and
  `generateMetadata()`, and a content source (MDX in `content/use-cases/*.mdx` or a
  CMS/table).
- Reuse `Container`, `SectionHeading`, `Button` and `NotchDemo` so SEO pages look
  native to the brand, and link them from the footer only once they exist.

Suggested first axes when you have the real feature list: `use-case`, `role`
(developer/designer/student/founder), `comparison` (`vs macos notch`, `vs taskbar
widgets`), and `how-to` guides (clipboard, meetings, focus timer).

## What is in the page (and why)

- **Hero** — one promise, two CTAs, price/trial honesty, live mockup instead of a
  screenshot (nothing to fake, shows the product behaving).
- **Integrations strip** — "plays nicely with", reduces "will it work with my stuff".
- **Nine widgets** — the feature grid both references use; each card has a micro
  visual, not just an icon.
- **Tour / behaviours** — hover, scroll, pin, fullscreen-hide; answers "will it get in
  the way". Plus four "closed notch" resting states.
- **Themes** — interactive theme switcher proves customisation without new pages.
- **Segments** — six audiences, mirrors Pulse's "built for how you work".
- **Privacy** — on-device claims + 0 servers / 100% on-device / <1% idle.
- **Reviews** — social proof block (placeholders, see above).
- **Pricing** — single plan, price anchoring (₹33/day), day-by-day trial timeline,
  Cashfree trust line.
- **FAQ** — eight real objections, first answer open by default.
- **Final CTA + footer** with payment badges and legal links.

Conversion mechanics included: repeated primary CTA (nav, hero, pricing, final CTA,
sticky mobile bar), dismissible trial announcement bar, price anchoring, risk reversal
(cancel in one click, no charge during trial), and an honest "what happens on day 8".

## Checks

```bash
npm run typecheck
npm run build
```

Verified in Chrome at 1440px and 390px: no console errors, tab switching, theme
switching, `<details>` accordion, mobile menu, and all routes (`/`, `/download`,
`/privacy`, `/terms`, 404) respond correctly.
