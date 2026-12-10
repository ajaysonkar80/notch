# Alpha Release Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the NotchBar marketing site into a free, honest alpha release: a real installer download, features matching the actual v1.1 app, and a hero demo with animated use cases for every card.

**Architecture:** Next.js 15 App Router + React 19 + Tailwind v4 + TypeScript. All copy lives in `src/config/site.ts` and flows down; the hero demo is client components (`src/components/notch/`). The download is a plain external anchor to MEGA; no backend, no payment code, no auth.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS v4, TypeScript, CSS transitions/keyframes (no new dependencies).

**Spec:** `docs/superpowers/specs/2026-12-10-alpha-release-design.md`

## Global Constraints

- `site.downloadUrl` = `https://mega.nz/file/QFEDXRqY#gSCs0FABe3OyUYpEc6BZ0khU9vZTXHWbUUVgwk3_Jcw` (external; must open in a new tab).
- Release label = **"Alpha test release"** everywhere the site said "beta" or "trial".
- No CTA may promise a trial, billing, or "day 8". No payment wording anywhere on `/download`.
- Feature claims must match the v1.1 app: 9 cards (Media, Clipboard, Battery, Timer, SystemStats, Shelf, Notes, Weather, Calendar) + pill behaviours. Clipboard: 100 items in memory, pinned items persist (DPAPI), default hotkey Ctrl+Alt+V, search/filter chips, pause, skips password managers.
- No new npm dependencies. Motion only via CSS transitions/keyframes on transform/opacity.
- `prefers-reduced-motion` disables position animation and the autoplay showcase.
- `npm run typecheck` and `npm run build` must stay clean.

## Review Focus

| # | Input / condition | Expected behaviour | Pinned by |
|---|---|---|---|
| 1 | MEGA download button | Opens MEGA in a new tab (external, `rel="noreferrer noopener"`); never navigates away from `/download` | Task 2 |
| 2 | `prefers-reduced-motion` on | Autoplay off; no translate/scale motion; content still visible | Task 6 |
| 3 | Tab hidden / off-screen demo | Autoplay and per-widget timers pause; no perpetual JS work | Task 6 |
| 4 | 320px viewport | Demo tabs wrap, island width never overflows (`90vw` cap), no horizontal scroll | Task 6 |
| 5 | Keyboard + screen reader on demo | Tabs are focusable buttons with `aria-selected`; widget buttons are real `<button>`s; demo never steals focus | Task 6 |
| 6 | Claims accuracy | `site.widgets` blurbs and demo visuals state nothing the app does not do (esp. clipboard count/hotkey, calendar) | Tasks 1, 5 |

---

### Task 1: Site config — download URL, release label, feature list

**Files:**
- Modify: `src/config/site.ts`

**Interfaces:**
- Produces: `site.downloadUrl` (string, external), `site.releaseLabel` (string), `site.assurances` (string[]), `site.widgets` (Widget[]), `site.proof.headline/sub`, `site.description`.

- [ ] **Step 1: Point `downloadUrl` at MEGA and add `releaseLabel`**

Replace the `downloadUrl: "/download"` TODO block:

```ts
downloadUrl: "https://mega.nz/file/QFEDXRqY#gSCs0FABe3OyUYpEc6BZ0khU9vZTXHWbUUVgwk3_Jcw",
releaseLabel: "Alpha test release",
```

- [ ] **Step 2: Update `description` and `assurances`**

`description`: drop "7 days free, then ₹999/month", end with "Free alpha for Windows 10 & 11." `assurances` → `["Windows 10 & 11", "Alpha test release", "Works offline"]`.

- [ ] **Step 3: Update `proof`**

`headline` → "Nine cards on one strip of screen"; keep `sub` ("Plus the pill alerts — native C#, no account, no Electron").

- [ ] **Step 4: Rewrite `widgets` to the real 9 cards + pill**

Keep ids/icon keys stable (`music, battery, clipboard, focus, stats, shelf, notes, weather, calendar, popup`). Exact copy:

- `music`: unchanged title/blurb; meta "Spotify · YouTube · VLC · browser tabs".
- `battery` blurb: "Percentage, charging state, time left — plus your earbuds' battery. Pull the charger and the island opens itself: power cut, about 3 h 12 m left." meta "Power-cut alert".
- `clipboard` blurb: "Your last 100 copies — text, links, colours, code, images, files — kept in memory and gone when the app closes. Pinned items survive restarts, encrypted on disk." meta "Ctrl+Alt+V opens search".
- `focus`: unchanged; meta "Ring lives in the pill".
- `stats`: unchanged; meta "Idle when closed".
- `shelf`: unchanged; meta "Drag in · drag out · max 20".
- `notes`: unchanged; meta "Autosaves to a .txt".
- `weather`: unchanged; meta "Open-Meteo · works offline".
- `calendar` (new): icon `calendar`, title "Calendar", blurb "Your month and today's timeline, with dots for events. Feeds are private ICS subscriptions; within an hour of an event the pill widens to tell you what is next." meta "ICS feeds · pill alert".
- `popup` title → "Pill alerts"; blurb: "Volume and brightness show as a level bar. Caps Lock and Num Lock say on or off. Earbuds announce their battery. No keyboard hooks, no polling."

- [ ] **Step 5: Verify**

Run: `npm run typecheck` — expect clean. `npm run dev` → `/` renders no "trial"/"beta"/"7 days" strings on the homepage (grep node_modules-free source: `grep -rn "trial\|Trial\|7 days\|beta" src/` should return nothing after later tasks; at this step only site.ts strings are gone).

- [ ] **Step 6: Commit**

```bash
git add src/config/site.ts
git commit -m "feat(site): free alpha download URL, release label, real 9-card feature list"
```

---

### Task 2: Download page — real download, alpha framing

**Files:**
- Modify: `src/app/download/page.tsx`

**Interfaces:**
- Consumes: `site.downloadUrl`, `site.releaseLabel`, `site.name`, `site.email`.
- Produces: `/download` with a single primary Download action.

- [ ] **Step 1: Update metadata**

`title` → "Download NotchBar for Windows — free alpha". `description` → `Download ${site.name} for Windows 10 and 11. Free alpha test release. Native WPF app, no account, no telemetry.`

- [ ] **Step 2: Rewrite the header block**

Eyebrow → `<span className="size-1.5 rounded-full bg-accent" /> Windows 10 & 11 · free alpha`. H1 → "Put a living island on your Windows screen." Body paragraph → "NotchBar is a free alpha test release: a native WPF app that docks to the top of your screen. No account, no trial, no billing. If it breaks, you tell us and we fix it."

- [ ] **Step 3: Replace the beta-list CTA with the real Download button**

```tsx
<Button href={site.downloadUrl} external size="lg">
  <Download className="size-4" />
  Download installer
  <span className="text-[11px] text-ink/60">~50 MB</span>
</Button>
```

Secondary button stays `See what it can do` → `/#widgets`. Replace the "No charge for 7 days" mono line with `Free alpha · Windows 10 & 11 · no account needed`.

- [ ] **Step 4: Update the three steps**

1. "Download the installer (~50 MB)" — "One EXE from MEGA. Windows may show a SmartScreen 'Windows protected your PC' prompt — choose More info → Run anyway (the installer is unsigned)." 2. "Run setup and launch" — "Installs per-user, no admin, no .NET runtime needed. NotchBar starts in the tray and docks to the top of your screen." 3. "Turn on the cards you want" — "Media, clipboard, battery, timers, vitals, shelf, notes, weather and calendar. Weather asks for a city; everything else works straight away."

- [ ] **Step 5: Update the sidebar**

Remove the "₹999 · starts on day eight" block; keep the "What you are installing" specs table (OS / runtime / footprint / account: "None — alpha is free and account-free"), and swap the feature checklist to `All nine cards`, `Pill alerts`, `Every update while alpha lasts`.

- [ ] **Step 6: Add an honest alpha strip**

Below the CTA, a bordered note: "Alpha test release — expect rough edges. Your clipboard history stays in memory and is never uploaded; weather is the only network call." Keep the terms/privacy line at the bottom.

- [ ] **Step 7: Verify**

Run `npm run build`. In `npm run dev`: `/download` shows no "trial", "beta", "₹", "7 days", or "mailto" strings (grep check); the Download button opens MEGA in a new tab; `#specs` anchor still works from footer.

- [ ] **Step 8: Commit**

```bash
git add src/app/download/page.tsx
git commit -m "feat(download): real installer download, free alpha framing"
```

---

### Task 3: Retitle every trial CTA

**Files:**
- Modify: `src/components/site/hero.tsx`, `src/components/site/nav.tsx`, `src/components/site/final-cta.tsx`, `src/components/site/mobile-cta.tsx`, `src/components/site/pricing.tsx`

**Interfaces:**
- Consumes: `site.downloadUrl`, `site.releaseLabel`, `site.price` (unchanged object, used only for the "planned" note in pricing).
- Produces: a site with zero trial/billing CTAs.

- [ ] **Step 1: Hero**

`hero.tsx:45-48`: label "Start 7-day free trial" → "Download for Windows"; keep `href="/download"`. Eyebrow "Early access · v1.1" → `Early access · {site.releaseLabel}`.

- [ ] **Step 2: Nav (desktop + mobile + TrialBar)**

- `TrialBar` (nav.tsx:23-59): text "7 days free. Then ₹999/month. No charge until day eight." → "Free alpha for Windows. No account, no trial, no billing."; link "Start trial" → "Download"; keep dismissible X.
- Desktop CTA (nav.tsx:107-109): "Start free trial" → "Download".
- Mobile menu CTA (nav.tsx:156-158): "Start 7-day free trial" → "Download for Windows"; remove the `₹999 after the trial · cancel anytime` line under it (replace with `Free alpha · no account`).

- [ ] **Step 3: Final CTA**

`final-cta.tsx:52-55` → "Download for Windows" (keep ArrowRight). Mono line at 66-70 → `{site.releaseLabel} · Windows 10 & 11 · free`.

- [ ] **Step 4: Mobile sticky CTA**

`mobile-cta.tsx`: price block (37-43) → "Free alpha" + "Windows 10 & 11 · no account"; button "Start free trial" → "Download".

- [ ] **Step 5: Pricing section**

- Heading: title "One price. Seven days to decide." → "Planned: one subscription."; sub → "When billing launches, NotchBar will be one simple plan. For now the alpha is completely free."
- Badge "7 days free" → "Planned". "₹0 today. We only charge from day eight…" box → "Nothing is charged today. There is no payment system wired yet."
- `dl` day rows (Days 1–7 / Day 8 onward) → single row: "Now" → "Free alpha · everything unlocked".
- "Secure checkout by Cashfree · UPI, cards and netbanking" → "Billing (Cashfree) arrives with the full release."
- CTA → "Download for free" (`href="/download"`); the "Then ₹999/month · cancel anytime" microcopy → "Free alpha · Windows 10 & 11".
- `included` list: "All eight cards, each one switchable" → "All nine cards, each one switchable"; "Two PCs on one subscription" → "One Windows PC today (more later)"; keep the rest.

- [ ] **Step 6: Verify**

Grep `src/` for `trial|Trial|7 days|day eight|beta` → only intentional "planned" wording in pricing may mention "seven days"? No — remove all: assert zero matches. `npm run typecheck`.

- [ ] **Step 7: Commit**

```bash
git add src/components/site
git commit -m "feat(cta): retitle all CTAs to free alpha download"
```

---

### Task 4: Features section sync

**Files:**
- Modify: `src/components/site/widgets.tsx`

**Interfaces:**
- Consumes: `site.widgets` (Task 1).
- Produces: feature grid with 10 cards (9 + pill) and correct eyebrow.

- [ ] **Step 1: Update `SectionHeading`**

eyebrow "Eight cards, plus the pill" → "Nine cards, plus the pill"; sub list adds calendar ("…files, notes, weather, calendar — plus the alerts the pill handles on its own.").

- [ ] **Step 2: Add calendar `Art` case**

Add `case "calendar":` to `Art` — a compact month grid: 7 columns × 4 rows of 2px cells (white/12), today's cell accent-filled, one dot on day 22 (accent), and a footer line "10:30 · Next: Design Sync (10m)" in white/55. Match the existing "battery"-style two-row height (~86px).

- [ ] **Step 3: Update clipboard `Art`**

"30 items · in memory" → "100 items · memory only" vibe: change `Screenshot 14:02` row to a pinned row (star glyph via `Pin` icon, accent) and add a "Ctrl+Alt+V" chip in the meta line.

- [ ] **Step 4: Verify**

`npm run typecheck`; `npm run dev` → `/#widgets` shows 10 cards, no grid breakage at 320px (grid is `sm:grid-cols-2 lg:grid-cols-3`, auto rows).

- [ ] **Step 5: Commit**

```bash
git add src/components/site/widgets.tsx
git commit -m "feat(features): sync feature grid to 9 real cards plus pill"
```

---

### Task 5: Demo widgets — new cards with animated use cases

**Files:**
- Modify: `src/components/notch/widgets.tsx`

**Interfaces:**
- Consumes: nothing new (self-contained client components).
- Produces: `ShelfWidget`, `NotesWidget`, `WeatherWidget`, `CalendarWidget`; extended `WidgetId` union, `widgetMeta`, `NotchWidget` switch.

Motion rules (from emil-design-eng): transitions on transform/opacity only; ease-out custom curve `cubic-bezier(0.22,1,0.36,1)`; no `scale(0)`; stagger 45–80ms; under-300ms UI motion except deliberate showcase loops.

- [ ] **Step 1: Extend `WidgetId` and `widgetMeta`**

`type WidgetId = "music" | "battery" | "clipboard" | "focus" | "stats" | "shelf" | "notes" | "weather" | "calendar"`. Add meta rows: shelf "Drag in · drag out", notes "Autosaves .txt", weather "Offline-safe forecast", calendar "Next event widens the pill".

- [ ] **Step 2: `ShelfWidget`**

Three 72px tiles (brief.pdf / hero.png / deck.key) with Explorer-ish icon blocks. On mount, tiles drop in with stagger (translateY 8px + opacity → 0, 160ms each, ease-out, 45ms apart). Tile hover: lift 1px + white 4% fill. Header row: "File shelf · 3 items" + a dashed drop-zone chip "Drop files here".

- [ ] **Step 3: `NotesWidget`**

Single glass text area showing "Thursday — 16:42" with blinking caret (`animate-blink` exists), two skeleton lines, and a status row that cycles "Saving…" → "Saved" (setTimeout 600ms after mount, then swap; cleanup on unmount). Footer button "Open in editor".

- [ ] **Step 4: `WeatherWidget`**

Row: sun icon (reuse site Art's SVG style), "28° · Clear · Pune", then 6 hourly bars staggering in (translateY 6px → 0, 120ms apart when the card mounts). After 1.2s, the "Updated just now" label flips to "· Offline" (bg chip fades in) to demo the offline promise. Coin the state with a small `useEffect` + cleanup.

- [ ] **Step 5: `CalendarWidget`**

Compact month grid (7×4, 2px cells) with today accent box and a dot on day 22; right side: agenda row "10:30 Design Sync" with an accent bar that glows once on mount; footer "Next: Design Sync (10m)". A second event row fades in at 900ms to show multi-event dots.

- [ ] **Step 6: Animate existing widgets' signature moments**

- `MusicWidget`: replace static 46% seek fill with one that animates 20%→80% over 6s linear then loops (CSS `@keyframes seek-fill`, width only — width is layout-heavy; use `transform: scaleX` on an inner fill with `transform-origin:left` instead), keep eq bars; play button toggles pause/play icon state, seek animation pauses (CSS `animation-play-state`).
- `BatteryWidget`: alert row mounts hidden (opacity 0, translateY 6px), slides in at 700ms and pulses a yellow warning dot (`animate-blink`); charge % text transitions 86→87 once at 1.5s.
- `ClipboardWidget`: rows stagger in on mount; first row click → "Copied" chip appears for 1.2s (state + timeout, cleanup); header count "100 items · in memory"; add a Ctrl+Alt+V mini chip.
- `FocusWidget`: start at 17:12, tick down 1s per displayed second (interval only while mounted; cleanup), ring angle = elapsed/total via inline conic-gradient; at 17:00 a chime badge "Chime!" + orange glow pulse (CSS class toggled) appears for 2s.
- `StatsWidget`: sparkline array in state; every 1.2s push a new randomish 20–70 bar (keep 16), bars transition height 300ms ease-out; CPU ring value jitters ±1 on the same tick.

- [ ] **Step 7: Verify**

`npm run typecheck`. In `npm run dev` all 9 tabs show real content; each widget's animation runs once per mount and does not error after switching tabs (check console).

- [ ] **Step 8: Commit**

```bash
git add src/components/notch/widgets.tsx
git commit -m "feat(demo): shelf/notes/weather/calendar widgets + animated use cases"
```

---

### Task 6: Demo shell — 9 tabs, autoplay showcase, motion guards

**Files:**
- Modify: `src/components/notch/notch-demo.tsx`, `src/app/globals.css`

**Interfaces:**
- Consumes: `widgetMeta`, `NotchWidget` (Task 5), `widgetMeta[t].label`.
- Produces: full demo experience.

- [ ] **Step 1: 9 tabs**

`tabs` → `["music","battery","clipboard","focus","stats","shelf","notes","weather","calendar"]`. Tab buttons render an icon (small, 14px) + label; keep `role="tablist"/tab` + `aria-selected`. Keep tab click → `setWidget(t); setPinned(true)`.

- [ ] **Step 2: Autoplay showcase**

- State: `auto` (bool). `useEffect` + interval 4500ms: `setWidget(w => next(w))` cycling `tabs`; only when `auto` is true.
- `setAuto(false)` on: user pointerenter over the demo frame, any tab click, or a widget-button interaction (capture via one `onPointerDown` on the frame). `setAuto(true)` on pointerleave (only if user hasn't disabled it — keep simple: any interaction pauses; leaving resumes).
- Pause when `document.visibilityState !== "visible"` (visibilitychange listener; cleanup).
- Respect `prefers-reduced-motion`: `useReducedMotion`-equivalent via `window.matchMedia("(prefers-reduced-motion: reduce)")`; if reduced → `auto` stays false.
- On tab change from autoplay, keep the expanded panel open (`pinned=true`).

- [ ] **Step 3: Header pill reflects the active card**

Keep the existing center label (`widgetMeta[widget].label`); for `battery`, keep the green bolt; for `calendar`, show a slim calendar glyph in the pill (static).

- [ ] **Step 4: New keyframes in `globals.css`**

Add:

```css
@keyframes seek-fill { from { transform: scaleX(0.2); } to { transform: scaleX(0.8); } }
@keyframes pop-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } to { opacity: 1; transform: none; } }
```

`.animate-seek` (3.6s linear infinite alternate), `.animate-pop-in` (220ms ease-out both), and add both to the `prefers-reduced-motion` kill list in `globals.css`.

- [ ] **Step 5: Alpha tag**

Under the tabs row, swap "Live mockup · not a screenshot" → `Live mockup · not a screenshot · {site.releaseLabel}`.

- [ ] **Step 6: Verify**

`npm run typecheck` + `npm run build`. In `npm run dev` at 1440/768/375/320px: no horizontal overflow; auto-cycling runs, pauses on hover/click, resumes on leave; reduced-motion emulation (DevTools) stops autoplay and position animation; tab switching never duplicates timers (switch rapidly for 10s, console clean).

- [ ] **Step 7: Commit**

```bash
git add src/components/notch/notch-demo.tsx src/app/globals.css
git commit -m "feat(demo): nine-tab autoplay showcase with motion guards"
```

---

### Task 7: Docs — auth/licensing roadmap spec + README

**Files:**
- Create: `docs/superpowers/specs/2026-12-10-auth-licensing-roadmap.md`
- Modify: `README.md`

**Interfaces:**
- Produces: the roadmap (nothing built) and a truthful README.

- [ ] **Step 1: Write the roadmap spec**

Cover: goal (shared identity between website and Windows app; app checks auth + subscription; paywall when not subscribed), current state (none built, alpha free), deferred-by-decision note (no payment gateway yet), open decisions (auth provider, backend/DB, token verification inside WPF, offline grace period, data handling under DPDP/India, "no account" copy change), and a rough phase order (1 auth provider + site sign-in; 2 app sign-in + token; 3 subscription status + paywall; 4 billing via Cashfree).

- [ ] **Step 2: Update `README.md`**

- Replace placeholder #5 ("Download page … beta-waitlist") with: download page is live and points at the MEGA installer; the release is a free alpha; no trial/billing yet.
- Add "Auth / licensing" line under **Do not claim**: none built; see the roadmap spec.
- Update the "Verified against the app" card list to nine cards and the clipboard paragraph (100 items, pinned, Ctrl+Alt+V).
- Change "Cashfree (not wired yet)" section heading note: keep money-path stub text, add "alpha is free; no checkout until the roadmap's billing phase".

- [ ] **Step 3: Commit**

```bash
git add docs/superpowers/specs/2026-12-10-auth-licensing-roadmap.md README.md
git commit -m "docs: auth/licensing roadmap; update README to alpha status"
```

---

### Task 8: Full verification pass

**Files:**
- None (verification only).

- [ ] **Step 1: Static checks**

`npm run typecheck` and `npm run build` clean; `grep -rin "trial\|day eight\|7 days\|beta" src/` → zero matches.

- [ ] **Step 2: Route + link check (dev server)**

Visit `/`, `/download`, `/privacy`, `/terms`, 404. From `/`: nav Download, hero Download, mobile sticky Download, final CTA, pricing CTA all land on `/download`; the download page's primary button opens MEGA in a new tab. Footer links `#specs`, `#widgets`, `#tour`, `#looks`, `#pricing`, `#faq` anchors work.

- [ ] **Step 3: Demo check**

All 9 tabs render; autoplay cycles and pauses on interaction; reduced-motion on → no autoplay, no position motion; console free of errors; at 320px no horizontal scroll.

- [ ] **Step 4: Commit corrections if any**

If a step found a defect, fix it in its owning task's file and amend/extend with a follow-up commit: `git commit -m "fix: [describe]"`.
