import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The terms of use for the NotchBar free alpha for Windows — no account, no trial, no billing.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="9 December 2026"
      intro="These terms cover the NotchBar desktop app for Windows and this website. NotchBar is currently a free alpha test release: no account, no trial and no payment are needed. By installing it you agree to these terms. If you do not, do not install the app."
      sections={[
        {
          heading: "The licence you get",
          body: (
            <>
              <p>
                The alpha gives you a personal, non-exclusive,
                non-transferable licence to use NotchBar on Windows PCs that you
                own or control. You may not resell, sublicense, rent or
                redistribute the app.
              </p>
              <p>
                You may not reverse engineer the app except where that
                restriction is prohibited by law.
              </p>
            </>
          ),
        },
        {
          heading: "Alpha test release",
          body: (
            <p>
              NotchBar is currently a free alpha test release. No account, no
              trial and no payment are required to install or use it. Alpha
              builds may change, break or disappear without notice.
            </p>
          ),
        },
        {
          heading: "Future billing",
          body: (
            <p>
              No billing exists today. When a paid plan launches, these terms
              will be updated and every alpha user will be told before anything
              is ever charged. Your local data is never tied to payment.
            </p>
          ),
        },
        {
          id: "refunds",
          heading: "Feedback and fixes",
          body: (
            <p>
              As an alpha release this software is provided as-is. If something
              is broken, write to us and we will do our best to fix it. There
              are no charges to refund today.
            </p>
          ),
        },
        {
          heading: "Acceptable use",
          body: (
            <p>
              Do not use NotchBar to break the law, to interfere with another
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
              We ship updates regularly during the alpha. We may add, change or
              retire individual cards at any time. The app works offline.
            </p>
          ),
        },
        {
          heading: "Warranty and liability",
          body: (
            <p>
              The app is provided as is. To the extent permitted by law, our
              total liability for any claim relating to NotchBar is limited to the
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
