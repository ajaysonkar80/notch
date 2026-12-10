import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How NotchBar handles your data: on-device by default, clipboard in memory only, no accounts, no telemetry, and payments handled by Cashfree.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="9 December 2026"
      intro="NotchBar is built so that there is almost nothing to disclose. The app runs on your PC, stores its files on your PC, and does not talk to us while you use it. This page explains the small amount of data that does exist, and what we do with it."
      sections={[
        {
          heading: "The short version",
          body: (
            <ul>
              <li>
                Your clipboard history lives in memory only and is gone when the
                app closes. Notes, shelf paths and settings stay in a folder on
                your machine.
              </li>
              <li>
                There is no NotchBar account, no sync service and no telemetry in
                the desktop app.
              </li>
              <li>
                Weather is the only feature that uses the internet, and Settings →
                Privacy → Network off blocks every request.
              </li>
              <li>
                We do not collect an email address today. If a beta list or a
                paid plan ever launches, that page will say exactly what we
                collect before you share anything.
              </li>
            </ul>
          ),
        },
        {
          heading: "What the app stores on your device",
          body: (
            <>
              <p>
                Clipboard history is held in memory only and is never written to
                disk; closing NotchBar clears it. Quick notes, the file shelf, the
                saved weather forecast, logs and settings are plain files in{" "}
                <strong>%AppData%\NotchBar</strong>. You can clear or delete any
                of them from the app or from Explorer.
              </p>
              <p>
                Clipboard entries marked as concealed by the source application —
                password managers do this — are skipped and never stored. You can
                pause clipboard history at any time.
              </p>
            </>
          ),
        },
        {
          heading: "Weather requests",
          body: (
            <>
              <p>
                The weather card asks Open-Meteo for a forecast for the city you
                typed in Settings. The request contains the coordinates of that
                city and nothing about you; we do not proxy it and we do not log
                it. No API key, no account, no tracking identifier.
              </p>
              <p>
                The last forecast is cached on your PC, so the card keeps working
                offline. Network off stops all requests from the app.
              </p>
            </>
          ),
        },
        {
          heading: "What we collect when you buy",
          body: (
            <>
              <p>
                To issue and validate a licence we store your email address, an
                order identifier, the plan you bought and its renewal date. That
                is the whole record.
              </p>
              <p>
                Cashfree processes the payment as our merchant of record for
                collection. Your card, UPI or netbanking details are entered on
                Cashfree&apos;s systems and are never transmitted to or stored
                by us.
              </p>
            </>
          ),
        },
        {
          heading: "This website",
          body: (
            <>
              <p>
                The marketing site is served by our hosting provider, which
                keeps standard request logs — IP address, user agent, requested
                URL and timestamp — for security and abuse prevention.
              </p>
              <p>
                We do not run advertising pixels or third-party analytics that
                profile you across sites. If we add product analytics later, it
                will be disclosed here before it ships.
              </p>
            </>
          ),
        },
        {
          heading: "Cookies",
          body: (
            <p>
              The site uses only what it needs to work. We do not set
              advertising cookies and we do not sell or share data with data
              brokers.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <>
              <p>
                You can ask us for a copy of the data we hold about you, ask us
                to correct it, or ask us to delete it. Deleting your licence
                record ends your subscription and removes your email from our
                systems, apart from invoices we are required to keep for tax
                purposes.
              </p>
              <p>
                Write to{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a> and we will
                respond within 30 days.
              </p>
            </>
          ),
        },
        {
          heading: "Children",
          body: (
            <p>
              NotchBar is not directed at children under 13, and we do not
              knowingly collect personal data from them.
            </p>
          ),
        },
        {
          heading: "Changes",
          body: (
            <p>
              If this policy changes in a way that affects you, we will email
              licence holders before the change takes effect and update the date
              at the top of this page.
            </p>
          ),
        },
      ]}
    />
  );
}
