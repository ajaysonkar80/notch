/**
 * ─────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR THE WHOLE SITE
 *  Everything the marketing copy depends on lives here:
 *  name, price, trial, widget list, FAQs, proof, footer.
 *  Replace these values when the real app ships — no component
 *  edits needed.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  /** TODO: swap for the real product name once the app is named. */
  name: "Notch",
  domain: "notch.app",
  url: "https://notch.app",
  tagline: "A living island for Windows.",
  description:
    "Notch turns the dead strip at the top of your screen into a live island for music, meetings, clipboard, focus timers and system vitals. 7 days free, then ₹999/month.",

  price: {
    amount: 999,
    currency: "INR",
    symbol: "₹",
    period: "month",
    trialDays: 7,
    /** Shown next to the price. Keep in sync with the plan. */
    note: "after your free week",
  },

  /** TODO: point at the real installer once it exists. */
  downloadUrl: "/download",

  nav: [
    { label: "Widgets", href: "#widgets" },
    { label: "Tour", href: "#tour" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],

  proof: {
    headline: "4,000+ people keep too many windows open",
    sub: "From indie developers to founders in back-to-back calls.",
  },

  integrations: [
    "Spotify",
    "YouTube",
    "Apple Music",
    "WhatsApp",
    "Slack",
    "Teams",
    "Gmail",
    "Outlook",
    "Discord",
    "Claude",
    "ChatGPT",
    "Steam",
  ],

  widgets: [
    {
      id: "music",
      icon: "music",
      title: "Now playing",
      blurb:
        "Artwork, scrub, volume and output for anything that makes sound. Spotify, YouTube, VLC — no window to hunt for.",
      meta: "Artwork-tinted",
    },
    {
      id: "meetings",
      icon: "calendar",
      title: "Meetings",
      blurb:
        "Your next call lands on the island with a Join button that already knows Teams, Zoom, Meet and Webex.",
      meta: "One-click join",
    },
    {
      id: "clipboard",
      icon: "clipboard",
      title: "Smart clipboard",
      blurb:
        "Copy a hex and see the swatch. A screenshot and see the thumbnail. A link and see the host, not the tracking.",
      meta: "Searchable history",
    },
    {
      id: "focus",
      icon: "timer",
      title: "Focus & breaks",
      blurb:
        "A pomodoro ring that breathes. Start, pause and skip without leaving the thing you are trying to focus on.",
      meta: "25/5 by default",
    },
    {
      id: "stats",
      icon: "activity",
      title: "System vitals",
      blurb:
        "CPU, GPU, memory, network and battery as live rings. The task manager you will actually glance at.",
      meta: "Under 1% idle",
    },
    {
      id: "notifications",
      icon: "bell",
      title: "Quiet notifications",
      blurb:
        "Toasts stack in the island, not over your work. Reply to a chat without opening the app that sent it.",
      meta: "Reply in place",
    },
    {
      id: "shelf",
      icon: "layers",
      title: "Shelf",
      blurb:
        "Drag a file onto the island and park it there. Drag it back out into any app when you need it again.",
      meta: "Drag & drop",
    },
    {
      id: "notes",
      icon: "note",
      title: "Scratchpad",
      blurb:
        "One text box that never closes. Pin it to the island and it stays visible while you work.",
      meta: "Always there",
    },
    {
      id: "ai",
      icon: "sparkles",
      title: "Ask anything",
      blurb:
        "Type a thought or hold the mic and it lands in Claude, ChatGPT or Copilot. No app switching, no new tab.",
      meta: "Voice or text",
    },
  ],

  /** Small print under the primary CTA. */
  assurances: ["Windows 10 & 11", "7 days free", "Cancel in one click"],

  behaviours: [
    {
      title: "Hover to peek",
      body: "Rest the pointer on the island and it opens. No click, no shortcut to remember.",
      icon: "mouse",
    },
    {
      title: "Scroll to flip",
      body: "Scroll sideways on the island to slide between music, meetings, clipboard and vitals.",
      icon: "scroll",
    },
    {
      title: "Click to pin",
      body: "Click once and the card stays open while you work. Click again to let it go.",
      icon: "pin",
    },
    {
      title: "Gone in fullscreen",
      body: "Games, films and presentations get the whole screen. It hides itself and comes back after.",
      icon: "eye-off",
    },
  ],

  themes: [
    {
      id: "minimal",
      name: "Minimal",
      body: "Black, white and nothing else. The quiet default.",
      accent: "#f4f5f7",
      glow: "#8a93a5",
    },
    {
      id: "aurora",
      name: "Aurora",
      body: "Glass, gradients and colour pulled from your album art.",
      accent: "#8ef3d3",
      glow: "#6d5bff",
    },
    {
      id: "terminal",
      name: "Terminal",
      body: "Monospaced, phosphor green, built for people who live in a shell.",
      accent: "#9dff6a",
      glow: "#2f8f4e",
    },
  ],

  segments: [
    {
      title: "Developers",
      body: "Build status, clipboard history and CPU while the tests run. Never lose a command again.",
    },
    {
      title: "Designers",
      body: "Music in your peripheral vision, screenshots one glance away, a shelf for the assets you are juggling.",
    },
    {
      title: "Founders",
      body: "The day's calls, your focus block and one number that matters — without opening a dashboard.",
    },
    {
      title: "Meeting-heavy roles",
      body: "A countdown before each call and a Join button that already knows the link.",
    },
    {
      title: "Students",
      body: "Pomodoro, a scratchpad and tomorrow's deadlines in the only strip of screen nothing covers.",
    },
    {
      title: "Everyone else",
      body: "Weather before you leave, battery before it bites, and your notifications out of the way.",
    },
  ],

  /** TODO: replace with real, permissioned quotes before launch. */
  testimonials: [
    {
      quote:
        "I have tried every clipboard manager on Windows. This is the first one I actually leave running.",
      name: "Aarav S.",
      role: "Backend developer",
    },
    {
      quote:
        "The meeting countdown alone paid for it. I stopped missing standups by four minutes.",
      name: "Meera K.",
      role: "Product manager",
    },
    {
      quote:
        "It looks like something Apple would ship, except it is on my thinkpad and it does more.",
      name: "Daniel R.",
      role: "Design lead",
    },
    {
      quote:
        "Pinned the pomodoro to the island and my screen stopped being a tab graveyard.",
      name: "Ishaan P.",
      role: "Founder",
    },
    {
      quote:
        "Drag a file to the top of the screen and it is just there in the next app. Small thing, huge thing.",
      name: "Sofia L.",
      role: "Video editor",
    },
    {
      quote:
        "Nine widgets, no new windows, no new account. It respects the machine it runs on.",
      name: "Tomas B.",
      role: "Systems engineer",
    },
  ],

  faqs: [
    {
      q: "Is the trial really free?",
      a: "Seven days, full product, every widget unlocked. We only start the subscription on day eight, and you can cancel from inside the app in one click before then.",
    },
    {
      q: "Which versions of Windows does it support?",
      a: "Windows 10 and Windows 11, 64-bit. It is a native app, not an Electron wrapper, so it starts with Windows and stays out of your way.",
    },
    {
      q: "My laptop does not have a notch. Does it still work?",
      a: "Yes. Notch draws a simulated island on any display and docks it to the top edge. On multi-monitor setups you choose which screen it lives on, or leave it automatic.",
    },
    {
      q: "Will it cover my tabs or get in the way while gaming?",
      a: "The island only occupies the empty strip at the top of the screen and hides itself in fullscreen apps, games and presentations. It comes back the moment you leave.",
    },
    {
      q: "Where does my data go?",
      a: "Nowhere. Clipboard history, notes, the shelf and your stats are read and stored on your PC. There is no account to create and no telemetry in the build.",
    },
    {
      q: "Can I use one subscription on more than one PC?",
      a: "One subscription covers two PCs signed in with the same email. You can move a seat to a new machine at any time from the app.",
    },
    {
      q: "How do I cancel?",
      a: "Settings, Account, Cancel. No email, no retention call. You keep access until the end of the period you already paid for.",
    },
    {
      q: "What happens to my setup if I cancel?",
      a: "Nothing is deleted. Your widgets, themes and saved snippets stay on your PC, and everything comes back exactly as it was if you resubscribe.",
    },
  ],

  footer: {
    product: [
      { label: "Widgets", href: "#widgets" },
      { label: "Tour", href: "#tour" },
      { label: "Themes", href: "#themes" },
      { label: "Pricing", href: "#pricing" },
      { label: "Download", href: "/download" },
    ],
    company: [
      { label: "About", href: "#" },
      { label: "Changelog", href: "#" },
      { label: "Support", href: "mailto:hello@notch.app" },
      { label: "Status", href: "#" },
    ],
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Refunds", href: "/terms#refunds" },
      { label: "Contact", href: "mailto:hello@notch.app" },
    ],
  },
} as const;

export type Widget = (typeof site.widgets)[number];
export type Segment = (typeof site.segments)[number];
export type Testimonial = (typeof site.testimonials)[number];
export type Faq = (typeof site.faqs)[number];
