# NotchBar — marketing site

Landing page, trial flow and legal pages for **NotchBar**, the Windows "notch / dynamic
island" app. Built to convert first, look premium second.

Every feature claim here is taken from the actual app in
`A:\ajaysonkar\NotchBar\src\NotchBar` (v1.1). If it is not in that codebase, it is not
on this site. The name, domain and email are still placeholders — see
[Before this goes live](#before-this-goes-live--replace-these-placeholders).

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

1. **Domain + email** — `site.domain`, `site.url` and `site.email` are
   `notchbar.app` / `hello@notchbar.app`. Swap in the real domain before launch; it
   drives metadata, canonical URLs, JSON-LD, OG image, sitemap and every email link.
   The product name itself (`site.name`) is "NotchBar" and matches the app.
2. **Testimonials** — `site.testimonials` are written placeholders with fictional
   names. Swap in real, permissioned quotes before launch. Do not ship fabricated
   reviews. The section eyebrow says "From early testers" — change it if that is not
   true yet.
3. **Screenshots** — the hero uses a **live CSS mockup** of the island, not captures.
   When you have real screenshots, drop them in `public/shots/` and replace
   `<NotchDemo />` in `src/components/site/hero.tsx` (or keep the mockup — it demos
   the card switching).
4. **Legal review** — privacy/terms are a sensible draft, not legal advice. They
   assume India governing law (Pune) and a Cashfree merchant account.
5. **Download page** — `/download` is live and points at the real installer
   (MEGA) for the free alpha release. There is no trial or checkout yet; see
   the auth/licensing roadmap below.

### Verified against the app (keep in sync if the app changes)

- **Card list** — `site.widgets` is the real set: now playing, battery & power,
  clipboard, timers, system vitals, file shelf, notes, weather, calendar, plus
  the pill pop-ups. Settings in `Settings/AppSettings.cs` is the source of truth.
- **Behaviours** — hover (150 ms), click mode, scroll-to-switch, `Ctrl+Alt+N`,
  arrow keys, `Esc`, fullscreen auto-hide.
- **Looks** — Black, Smoked, Graphite; three sizes; monitor choice; mouse-follow
  highlight. There is no theme system beyond these.
- **Privacy** — clipboard history is memory-only (last 100, never on disk; pinned
  items are DPAPI-encrypted), notes and shelf paths live in
  `%AppData%\NotchBar`, weather is the only network call (Open-Meteo, cached,
  can be switched off), no account and no telemetry in the desktop build.
- **Requirements** — Windows 10 2004+ / 11 64-bit, .NET 10 Desktop Runtime,
  ~32 MB on disk.
- **Do not claim** — notification mirroring, an Android companion, AI features,
  meeting/calendar joins, extra themes, a gaming overlay, MSIX or an auto-updater.
  None of these exist in the app today.
- **Auth / licensing** — nothing built. Sign-in, subscription checks and a
  paywall are planned only; see
  `docs/superpowers/specs/2026-12-10-auth-licensing-roadmap.md`. The release is a
  free, account-free alpha.
- **Version** - `site.version` is "v1.1" and `site.releaseLabel` is "Alpha test release"; update both with each release.

## Cashfree (not wired yet)

The money path is deliberately stubbed. `/download` is a free alpha download —
no trial, no billing. To connect subscriptions later (Phase C of the
auth/licensing roadmap):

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
widgets`), and `how-to` guides (clipboard history, pomodoro timer, file shelf).

## What is in the page (and why)

- **Hero** — one promise, two CTAs, price/trial honesty, live mockup instead of a
  screenshot (nothing to fake, shows the product behaving).
- **Integrations strip** — "plays nicely with", reduces "will it work with my stuff".
- **The cards** — eight real features plus the pill pop-ups; each card has a micro
  visual, not just an icon.
- **Tour / behaviours** — hover, scroll, `Ctrl+Alt+N`, fullscreen-hide; answers "will
  it get in the way". Plus four "closed island" resting states.
- **Looks** — interactive Black / Smoked / Graphite switcher proves customisation
  without new pages.
- **Segments** — six audiences, mirrors Pulse's "built for how you work".
- **Privacy** — the real storage story (memory-only clipboard, `%AppData%`, one
  switchable network call) plus 0 accounts / 1 online feature / <1% idle.
- **Reviews** — social proof block (placeholders, see above).
- **Pricing** — single plan, price anchoring (₹33/day), day-by-day trial timeline,
  Cashfree trust line.
- **FAQ** — nine real objections, first answer open by default.
- **Final CTA + footer** with payment badges and legal links.

Conversion mechanics included: repeated primary CTA (nav, hero, pricing, final CTA,
sticky mobile bar), dismissible trial announcement bar, price anchoring, risk reversal
(cancel in one click, no charge during trial), and an honest "what happens on day 8".

## Checks

```bash
npm run typecheck
npm run build
```

Verified in Chrome at 320, 375, 390, 768 and 1440px: no console errors, no
horizontal overflow, tab switching, look switching, `<details>` accordion, mobile
menu, in-page anchors from `/download`, and all routes (`/`, `/download`, `/privacy`,
`/terms`, 404) respond correctly.
