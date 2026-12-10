/**
 * ─────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR THE WHOLE SITE
 *  Everything the marketing copy depends on lives here:
 *  name, price, release status, card list, FAQs, proof, footer.
 *
 *  Card list, behaviours, looks, alerts and privacy claims are
 *  written from the actual NotchBar build (A:\ajaysonkar\NotchBar,
 *  v1.1). If a feature is not in that codebase, it is not on this
 *  site.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "NotchBar",
  /** TODO: confirm the domain before launch; every URL and email follows it. */
  domain: "notchbar.app",
  url: "https://notchbar.app",
  tagline: "A living island for Windows.",
  description:
    "NotchBar turns the dead strip at the top of your Windows screen into a live island: now playing, clipboard, battery and power alerts, timers, system vitals, a file shelf, quick notes, weather and calendar. Native, offline-first, no account. Free alpha for Windows 10 & 11.",

  price: {
    amount: 999,
    currency: "INR",
    symbol: "₹",
    period: "month",
    trialDays: 7,
    /** Shown next to the price. Keep in sync with the plan. */
    note: "after your free week",
  },

  /** Shown in the footer and on the download page. */
  version: "v1.1",

  /** Site-wide release status label. */
  releaseLabel: "Alpha test release",

  /** Real installer for the free alpha (MEGA). */
  downloadUrl: "https://mega.nz/file/QFEDXRqY#gSCs0FABe3OyUYpEc6BZ0khU9vZTXHWbUUVgwk3_Jcw",

  email: "hello@notchbar.app",

  nav: [
    { label: "Features", href: "/#widgets" },
    { label: "Tour", href: "/#tour" },
    { label: "Looks", href: "/#looks" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],

  proof: {
    headline: "Nine cards on one strip of screen",
    sub: "Plus the pill alerts — native C#, no account, no Electron",
  },

  /** Everything the media card can show. It reads Windows' media session,
   *  so browser tabs count too. */
  integrations: [
    "Spotify",
    "YouTube",
    "YouTube Music",
    "Apple Music",
    "VLC",
    "Media Player",
    "TIDAL",
    "SoundCloud",
    "Twitch",
    "Chrome",
    "Edge",
    "Brave",
    "Firefox",
    "Bluetooth earbuds",
  ],

  widgets: [
    {
      id: "music",
      icon: "music",
      title: "Now playing",
      blurb:
        "Artwork, title, seek bar and volume for whatever Windows is playing. Prev/next when the app has them, ±10 s when it does not. The pill keeps a small equaliser going.",
      meta: "Spotify · YouTube · VLC · browser tabs",
    },
    {
      id: "battery",
      icon: "battery",
      title: "Battery & power",
      blurb:
        "Percentage, charging state and time left — plus your earbuds' battery. Pull the charger and the island opens itself: power cut, about 3 h 12 m left.",
      meta: "Power-cut alert",
    },
    {
      id: "clipboard",
      icon: "clipboard",
      title: "Smart clipboard",
      blurb:
        "Your last 100 copies — text, links, colours, code, images and files — kept in memory and gone when the app closes. Pinned items survive restarts, encrypted on disk.",
      meta: "Ctrl+Alt+V opens search",
    },
    {
      id: "focus",
      icon: "timer",
      title: "Pomodoro, countdown, stopwatch",
      blurb:
        "A 25/5 ring you can change, a plain countdown or a stopwatch. The running timer shrinks into the pill, and a soft two-note chime ends the session.",
      meta: "Ring lives in the pill",
    },
    {
      id: "stats",
      icon: "activity",
      title: "System vitals",
      blurb:
        "CPU with a live sparkline, memory used, network up/down and free disk — and GPU on machines that expose it. Sampled only while the card is open.",
      meta: "Idle when closed",
    },
    {
      id: "shelf",
      icon: "layers",
      title: "File shelf",
      blurb:
        "Drag up to 20 files or folders onto the island and keep them there. Drop them back into any app, open them, or jump to the folder.",
      meta: "Drag in · drag out · max 20",
    },
    {
      id: "notes",
      icon: "note",
      title: "Quick notes",
      blurb:
        "One plain-text note that saves itself 600 ms after you stop typing. Open it in your editor with one button; it survives restarts, unlike the clipboard.",
      meta: "Autosaves to a .txt",
    },
    {
      id: "weather",
      icon: "weather",
      title: "Weather",
      blurb:
        "Now and the next six hours for a city you pick. Cached in a file, so when the internet drops the forecast is still there — or switch the network off entirely.",
      meta: "Open-Meteo · works offline",
    },
    {
      id: "calendar",
      icon: "calendar",
      title: "Calendar",
      blurb:
        "Your month and today's timeline, with dots for events. Feeds are private ICS subscriptions; within an hour of an event the pill widens to tell you what is next.",
      meta: "ICS feeds · pill alert",
    },
    {
      id: "popup",
      icon: "bell",
      title: "Pill alerts",
      blurb:
        "Volume and brightness show as a level bar. Caps Lock and Num Lock say on or off. Earbuds announce themselves with their battery. No keyboard hooks, no polling.",
      meta: "No keyboard hooks",
    },
  ],

  /** Small print under the primary CTA. */
  assurances: ["Windows 10 & 11", "Alpha test release", "Works offline"],

  behaviours: [
    {
      title: "Hover or click",
      body: "Rest the pointer on the pill for 150 ms and it opens. Prefer a click? That is one switch in Settings, with a delay you can set.",
      icon: "mouse",
    },
    {
      title: "Scroll to flip",
      body: "Scroll sideways on the open island to move between cards. The wheel only switches once the card itself has nothing left to scroll.",
      icon: "scroll",
    },
    {
      title: "Ctrl+Alt+N, anywhere",
      body: "Open or close the island from any app. Arrow keys change cards, Esc closes it, and typing hands the keyboard straight back.",
      icon: "keyboard",
    },
    {
      title: "Gone in fullscreen",
      body: "Games, films, slideshows and presentations get the whole screen. The island hides itself and comes back when the app does not.",
      icon: "eye-off",
    },
  ],

  /** The three expanded styles that actually ship in Settings → Appearance. */
  looks: [
    {
      id: "black",
      name: "Black",
      body: "Nearly solid black at 96%. The quiet default.",
      accent: "#e9edf3",
      glow: "#4b5563",
      skin: "rgba(0,0,0,0.96)",
    },
    {
      id: "smoked",
      name: "Smoked",
      body: "See-through black over the glass, tinted from the screen behind it.",
      accent: "#8ef3d3",
      glow: "#6d5bff",
      skin: "rgba(10,10,14,0.82)",
    },
    {
      id: "graphite",
      name: "Graphite",
      body: "A vertical graphite gradient with a fine grain.",
      accent: "#c9cfda",
      glow: "#2b2f3a",
      skin: "linear-gradient(180deg,#1a1a1e,#050506)",
    },
  ],

  segments: [
    {
      title: "Developers",
      body: "Clipboard history while the build runs, CPU and memory in one glance, and a stopwatch for the thing that was supposed to take ten minutes.",
    },
    {
      title: "Designers",
      body: "Copy a hex, see the swatch. Park screenshots on the shelf instead of the desktop, and pull them back into Figma when you need them.",
    },
    {
      title: "Students",
      body: "Pomodoro in the pill, a note that saves itself, and the next six hours of weather without opening a tab.",
    },
    {
      title: "Founders",
      body: "Battery, a focus timer and the last thing you copied — in the strip of screen nothing else uses.",
    },
    {
      title: "Editors & creators",
      body: "Drop footage, stills and audio onto the shelf, keep working, drag them into the timeline when the render is done.",
    },
    {
      title: "Laptops on bad power",
      body: "The island opens the moment the charger is pulled, so a power cut is something you know about — not something you discover at 4%.",
    },
  ],

  /** TODO: replace with real, permissioned quotes before launch. */
  testimonials: [
    {
      quote:
        "The clipboard is the one I use every hour. Colour swatches for hex codes is such a small thing and I notice it every single time.",
      name: "Aarav S.",
      role: "Backend developer",
    },
    {
      quote:
        "The power-cut alert has saved my work twice. I did not know the cable had come loose until the island told me.",
      name: "Meera K.",
      role: "Product manager",
    },
    {
      quote:
        "It looks like something Apple would ship, except it is on my thinkpad and it stays out of the way.",
      name: "Daniel R.",
      role: "Design lead",
    },
    {
      quote:
        "Pomodoro in the pill means I stop opening a timer app, which means I stop opening twelve other things with it.",
      name: "Ishaan P.",
      role: "Founder",
    },
    {
      quote:
        "I drag rushes onto the shelf, work on the next scene, then pull them into the timeline. No desktop, no folder hunting.",
      name: "Sofia L.",
      role: "Video editor",
    },
    {
      quote:
        "Eight cards, no new windows, no account, no telemetry in the build. It respects the machine it runs on.",
      name: "Tomas B.",
      role: "Systems engineer",
    },
  ],

  faqs: [
    {
      q: "Is NotchBar really free right now?",
      a: "Yes. The alpha is completely free: no account, no trial clock, no billing. When subscriptions arrive with the full release, alpha users get first access.",
    },
    {
      q: "Which versions of Windows does it support?",
      a: "Windows 10 (2004 or newer) and Windows 11, 64-bit. It is a native WPF app, not an Electron or web wrapper, so it starts with Windows, sips power and stays out of the way.",
    },
    {
      q: "My laptop does not have a notch. Does it still work?",
      a: "Yes. NotchBar draws the island itself and docks it to the top edge of any screen. On a multi-monitor setup you choose which display it lives on; if that screen is unplugged it falls back to the primary one.",
    },
    {
      q: "Will it cover my tabs or get in the way while gaming?",
      a: "The island only occupies the empty strip at the top of the screen. In a fullscreen game, film or presentation it hides itself entirely and comes back when the fullscreen app is closed.",
    },
    {
      q: "Does it need an internet connection?",
      a: "No. Weather is the only part that ever goes online — Open-Meteo, no key and no account — and it keeps showing the last saved forecast offline. Settings → Privacy → Network off blocks every request the app can make.",
    },
    {
      q: "Where does my data go?",
      a: "Nowhere. Clipboard history lives in memory only and is gone when the app closes. Notes, shelf paths and settings are plain files in %AppData%\\NotchBar on your PC. There is no account to create and no telemetry in the build.",
    },
    {
      q: "Does the alpha work on more than one PC?",
      a: "Yes. Install it on any Windows 10 (2004+) or 11 machines you own — there are no limits in the alpha.",
    },
    {
      q: "What happens when you start charging?",
      a: "Nothing today — there is no payment system wired yet. When billing launches with the full release, every alpha user gets an email before anything would charge, and a one-click way to opt out.",
    },
    {
      q: "Will my setup ever be deleted?",
      a: "No. Your cards, notes, shelf items and settings stay in %AppData%\\NotchBar on your PC, and are never tied to an account.",
    },
  ],

  footer: {
    product: [
      { label: "Features", href: "/#widgets" },
      { label: "Tour", href: "/#tour" },
      { label: "Looks", href: "/#looks" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Download", href: "/download" },
    ],
    company: [
      {
        label: "Feedback",
        href: "mailto:hello@notchbar.app",
      },
      { label: "Requirements", href: "/download#specs" },
      { label: "Support", href: "mailto:hello@notchbar.app" },
    ],
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Refunds", href: "/terms#refunds" },
      { label: "Contact", href: "mailto:hello@notchbar.app" },
    ],
  },
} as const;

export type Widget = (typeof site.widgets)[number];
export type Segment = (typeof site.segments)[number];
export type Testimonial = (typeof site.testimonials)[number];
export type Faq = (typeof site.faqs)[number];
export type Look = (typeof site.looks)[number];
