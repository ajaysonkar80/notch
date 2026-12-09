import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Notch handles your data: on-device by default, no accounts, no telemetry, and payments handled by Cashfree.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="9 December 2026"
      intro="Notch is built so that there is almost nothing to disclose. The app runs on your PC, stores its data on your PC, and does not talk to us while you use it. This page explains the small amount of data that does exist, and what we do with it."
      sections={[
        {
          heading: "The short version",
          body: (
            <ul>
              <li>
                Your clipboard history, notes, shelf files, widget settings and
                usage statistics stay on your machine.
              </li>
              <li>
                There is no Notch account, no sync service and no telemetry in
                the desktop app.
              </li>
              <li>
                We collect an email address only when you buy a subscription or
                ask to join the beta.
              </li>
              <li>Payments are processed by Cashfree. We never see your card.</li>
            </ul>
          ),
        },
        {
          heading: "What the app stores on your device",
          body: (
            <>
              <p>
                Clipboard history, scratchpad notes, shelf items, widget
                settings, themes and local usage counters are written to your
                user profile on your PC. You can clear any of it from inside the
                app, and uninstalling removes it.
              </p>
              <p>
                Clipboard entries marked as concealed by the source application
                are skipped and never stored.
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
                <a href="mailto:hello@notch.app">hello@notch.app</a> and we will
                respond within 30 days.
              </p>
            </>
          ),
        },
        {
          heading: "Children",
          body: (
            <p>
              Notch is not directed at children under 13, and we do not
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
