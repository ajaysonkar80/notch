# NotchBar — Auth, Subscription & Paywall Roadmap

Status: **planning only — nothing built.** Recorded 2026-12-10 while the
site ships a free alpha. This document is the single source of truth for
the planned licensing direction; it is not a promise of a timeline.

## Why

Sunil wants users to be able to use NotchBar for free, but **sign in to
use it**, with shared identity between the website and the Windows app.
A later phase will add subscription checks: an unsubscribed user hits a
paywall instead of the app. Today there is **no payment gateway active**,
so the whole paid path is deferred — the alpha is completely free and
account-free.

## Current state (facts)

- The desktop app has **zero account code**: no login, no token, no
  network calls except weather (Open-Meteo). It is offline-first.
- The site's entire privacy story is "no account, no telemetry".
- No auth provider, no backend, no database exists for the product.

## Target behaviour (eventually)

1. **Shared identity.** One account works on the website and in the
   Windows app. Sign-in on the site (account page, downloads, later
   billing) and in the app (first-run screen, settings).
2. **License check.** The app verifies auth + subscription status on a
   schedule (e.g. at launch and periodically), and enforces access.
3. **Paywall.** If the status is not subscribed, the app blocks usage
   (with a clear upgrade path) instead of running.
4. **Free tier.** The product stays free to use for users who sign in;
   payment is for a premium/subscription tier, not for basic usage.

## Anti-goals

- No silent background telemetry added with the account system.
- No mandatory online-only behavior: the app must keep working offline
  for the agreed grace period (decision needed, below).
- No lock-in of local data: notes, shelf and settings stay on-device in
  `%AppData%\NotchBar` and must never require an account to read.

## Open decisions (need answers before building)

| # | Decision | Options / notes |
|---|---|---|
| 1 | Auth provider | Self-hosted (ASP.NET Core Identity + JWT), or managed (Auth0, Clerk, Supabase Auth, Firebase). Managed is fastest; self-hosted keeps the "no third-party" privacy story. India data-residency (DPDP Act) favours careful vendor choice. |
| 2 | Sign-in UX in the app | In-app window vs. device-code flow (sign in on the website, type a code in the app). Device-code keeps the WPF app thin and avoids embedding a browser control. |
| 3 | Token storage in the app | DPAPI-protected file (matches existing pinned-clipboard pattern) vs. Windows Credential Manager. |
| 4 | Offline grace | How long the app runs after sign-in without network (e.g. 7 days cached licence, then re-verify). |
| 5 | Free-tier limits (if any) | None for now; decide only if a premium tier is defined. |
| 6 | Billing | Cashfree (already mentioned on the site) — UPI, cards, netbanking. Wire only in the billing phase. |

## Phases (order of work)

1. **Phase A — identity:** pick provider; site sign-in (account page);
   app sign-in + token storage; shared session source.
2. **Phase B — licensing:** the app checks auth+subscription status;
   defines "subscribed" states; paywall UI when not subscribed; offline
   grace enforcement.
3. **Phase C — billing:** Cashfree checkout, subscription plans,
   webhook/licence issuance, account management (cancel in one click),
   day-one emails.

## Notes for the site

- The homepage privacy claims ("no account") and FAQ will change when
  Phase A lands — this is a deliberate pivot, timed with the release.
- The site should not advertise sign-in before Phase A exists.
