# NotchBar Site — Alpha Release Design

Date: 2026-12-10 · Repo: `A:\ajaysonkar\notch` (Next.js 15, React 19, Tailwind v4, TS)

## Intent

Make the site match the product reality of today: a **free, installable alpha** for
Windows. Today the site is a pre-launch beta-waitlist page with paid-trial CTAs and
a feature list that drifts from the app. This change ships:

1. A real download link (MEGA) replacing the beta-waitlist gate.
2. "Alpha test release" framing instead of trial/price pressure.
3. Features that match the actual v1.1 app (9 cards + pill behaviours).
4. A hero demo that animates a use case for every card.

## Decisions already made (with Sunil)

- Download page: **free**, labelled **"Alpha test release"**, direct installer
  button → `https://mega.nz/file/QFEDXRqY#gSCs0FABe3OyUYpEc6BZ0khU9vZTXHWbUUVgwk3_Jcw`.
  No trial/price copy on `/download`.
- Auth / subscription / paywall: **roadmap only** (spec written, nothing built).
  The app and site stay "no account, no telemetry" for this release.
- Skills: `emil-design-eng` installed (used for the demo's motion). gstack skills
  reviewed — adopted as workflow patterns, not installed.

## Approaches considered

| Workstream | Considered | Chosen | Why |
|---|---|---|---|
| Download | GitHub Releases artifact upload; MEGA | MEGA link given by Sunil | Existing artifact host; no infra change |
| Download page | Keep waitlist + add link; replace with real download | Replace gate with real download + alpha strip | User asked for a proper download link |
| Trial CTAs | Keep "7-day trial" wording across site | Retitle all primary CTAs "Download for Windows / Download for free" | Trial doesn't exist yet; lying CTAs |
| Pricing section | Keep as-is; hide; soften | Soften: add "planned" note + free CTA, keep price block | "Free for now" must not sit next to an active ₹999 CTA |
| Features section | Keep 9 entries as-is; sync to app | Sync to real set: 9 cards (add Calendar), pill behaviours, corrected clipboard claims | Site rule: only claims true in the app |
| Hero demo | Static 5 tabs; full rebuilt animated demo | Rebuilt: 9 animated card scenes + pill moments + autoplay showcase; interactive tabs stay | User asked for animated use cases per card |

## Goals

- `/download` is a working one-click download for the alpha installer.
- Every "Download" CTA on the site reaches it; no CTA promises trials/billing.
- `site.widgets` = the app's real cards; every blurb is true of v1.1.
- Hero demo shows each card doing its signature moment, animated, and degrades
  gracefully (reduced motion, small screens, no JS timers left running).

## Non-goals / anti-goals

- No auth, sign-in, backend, or license check (roadmap only).
- No payment wiring; no subscription logic.
- No new npm dependencies (CSS/React only; no motion library).
- No changes to app code in `A:\ajaysonkar\NotchBar`.
- No Android/iOS/macOS work.

## Facts verified from the app (source of truth)

- Cards (`CardIds` in `Settings/AppSettings.cs`, default order):
  Media, Clipboard, Battery, Timer, SystemStats, Shelf, Notes, Weather, Calendar.
- Clipboard: last 100 items in memory; pinned items persist (DPAPI); default
  hotkey **Ctrl+Alt+V**; search/filter chips; pause; skips password managers.
- Pill behaviours (not cards): volume & brightness pop-up, Caps/Num Lock pop-up,
  earbud battery, power-cut alert, timer chime (opens island 5 s, orange glow).
- Timer: Pomodoro 25/5 editable, countdown, stopwatch; ring lives in the pill.
- Weather: Open-Meteo, cached, works offline; Network off switch in Settings.
- Calendar: phase 1 — month grid + agenda, ICS feeds, event dots, pill widens to
  "10:30 · Tue Oct 22 · Next: Design Sync (10m)".
- Version: site labels the release **"Alpha test release"** (app is v1.1).

## What changes

### 1. `src/config/site.ts`
- `downloadUrl` → MEGA URL (external).
- Add `releaseLabel: "Alpha test release"`; keep `version` for numeric needs.
- `assurances` → e.g. Windows 10 & 11 · Alpha test release · Works offline.
- `widgets`: rewrite to the 9 real cards (add Calendar; keep popup as a pill
  behaviour entry or fold into a "Pill" blurb), fix clipboard copy (100 items,
  pinned, Ctrl+Alt+V).
- `proof` line and `description` if they mention beta/waitlist/trial.

### 2. Download page `src/app/download/page.tsx`
- Replace "Join the beta list" (mailto) with **Download** button → MEGA.
- Eyebrow/h1/p: alpha framing; drop "7-day free/trial/₹999" copy; keep specs
  table (OS/runtime/size), SmartScreen note, and the honest "alpha" caveats.
- Metadata: title/description updated (no trial).

### 3. CTA retitle (hero, nav + TrialBar, final-cta, mobile-cta, pricing)
- "Start 7-day free trial" / "Start free trial" → "Download for Windows" /
  "Download for free" (still targeting `/download`).
- TrialBar announcement → alpha/free announcement, dismissible.
- Pricing: CTA → "Download for free"; add a small "Planned for the full release"
  note next to ₹999; no payment UI changes.

### 4. Hero demo `src/components/notch/`
- `widgets.tsx`: add widgets: Shelf, Notes, Weather, Calendar (+ keep Music,
  Battery, Clipboard, Focus, Stats). Each gets a **signature animated moment**
  (e.g. battery = power-cut alert rising; clipboard = item lands + "Copied";
  timer = ring ticks + end chime glow; stats = sparkline advances; shelf = file
  tile drops in; notes = typing caret pulse; weather = "Offline" badge swap;
  calendar = event dot appears + pill text).
- `notch-demo.tsx`: 9 tabs (icons + label, `widgetMeta`), autoplay showcase that
  cycles cards automatically (pause on interaction/hover), respects
  `prefers-reduced-motion`, animated per `emil-design-eng` rules (transitions on
  transform/opacity, ease-out curves, stagger, no scale(0), sub-300ms UI motion;
  marketing showcase may be longer).
- Keep the pill header, clock, taskbar and "Live mockup" note; add a small
  "Alpha · free" tag near the tabs.

### 5. Docs
- `docs/superpowers/specs/2026-12-10-auth-licensing-roadmap.md`: auth +
  subscription + paywall plan (shared website/app identity, token check in app,
  paywall on non-subscribed status, open decisions: provider, offline grace,
  data storage). Explicitly not built.
- `README.md`: update "Download page" and placeholder notes; document alpha/free
  status and the roadmap pointer.

## Verification

- `npm run typecheck`, `npm run build` clean; `npm run dev` manual pass at 320 /
  375 / 768 / 1440 px; routes `/`, `/download`, 404.
- Demo: all 9 tabs render, autoplay cycles, hover/tab interaction pauses it,
  reduced-motion disables position animation, no console errors, no perpetual
  timers when the tab is hidden.

## Stretch (not now)

- Real auth provider + app token verification; installer signing; auto-updater;
  actual pricing checkout.
