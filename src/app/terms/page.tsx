import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The terms of use for Notch for Windows, including the 7-day trial, ₹999 monthly subscription and refund policy.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="9 December 2026"
      intro="These terms cover the Notch desktop app for Windows, this website, and the subscription that unlocks the app after your trial. By installing or subscribing you agree to them. If you do not, do not install the app."
      sections={[
        {
          heading: "The licence you get",
          body: (
            <>
              <p>
                A paid subscription gives you a personal, non-exclusive,
                non-transferable licence to use Notch on up to two Windows PCs
                that you own or control. You may not resell, sublicense, rent or
                redistribute the app or your licence key.
              </p>
              <p>
                You may not reverse engineer the app except where that
                restriction is prohibited by law.
              </p>
            </>
          ),
        },
        {
          heading: "Free trial",
          body: (
            <p>
              New subscriptions start with a seven-day free trial with every
              feature unlocked. No payment is taken before the trial ends. If
              you cancel before day eight you are not charged. One trial per
              person and per payment method.
            </p>
          ),
        },
        {
          heading: "Subscription and billing",
          body: (
            <>
              <p>
                After the trial, the plan renews at{" "}
                <strong>₹999 per month</strong> until you cancel. Prices are in
                Indian rupees and include applicable taxes. Renewals are charged
                to the payment method you used at checkout, through Cashfree.
              </p>
              <p>
                If a renewal fails we retry for a short grace period and email
                you. If it still fails, the app returns to a limited state until
                payment is resolved — your local data is never deleted.
              </p>
            </>
          ),
        },
        {
          id: "refunds",
          heading: "Cancelling and refunds",
          body: (
            <>
              <p>
                You can cancel at any time from Settings, Account, or by writing
                to us. Access continues until the end of the period you have
                already paid for, and you are not charged again.
              </p>
              <p>
                Because the trial lets you evaluate the whole product for a
                week, payments are generally non-refundable. If something is
                genuinely broken and we cannot fix it, write to us within 14
                days of the charge and we will make it right.
              </p>
            </>
          ),
        },
        {
          heading: "Acceptable use",
          body: (
            <p>
              Do not use Notch to break the law, to interfere with another
              person&apos;s device or accounts, or to build a competing product
              from its code. Do not attempt to bypass licence validation or
              share keys publicly.
            </p>
          ),
        },
        {
          heading: "Updates and availability",
          body: (
            <p>
              We ship updates regularly and they are included in your
              subscription. We may add, change or retire individual widgets.
              Where a change materially reduces what you are paying for, we will
              tell you before it happens. The app works offline once activated.
            </p>
          ),
        },
        {
          heading: "Warranty and liability",
          body: (
            <p>
              The app is provided as is. To the extent permitted by law, our
              total liability for any claim relating to Notch is limited to the
              amount you paid in the twelve months before the claim. We are not
              liable for indirect or consequential losses, including lost data
              where you have not kept your own backups.
            </p>
          ),
        },
        {
          heading: "Privacy",
          body: (
            <p>
              Our{" "}
              <a href="/privacy">privacy policy</a> explains what little data we
              hold and what we do with it. It forms part of these terms.
            </p>
          ),
        },
        {
          heading: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of India, and the courts of
              Pune, Maharashtra have exclusive jurisdiction over any dispute.
            </p>
          ),
        },
        {
          heading: "Changes",
          body: (
            <p>
              We may update these terms as the product changes. Material changes
              are emailed to licence holders at least 14 days before they take
              effect. Continuing to use the app after that date means you accept
              the new terms.
            </p>
          ),
        },
      ]}
    />
  );
}
