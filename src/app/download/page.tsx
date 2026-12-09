import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Download, ShieldCheck } from "@/components/ui/icons";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { NotchDemo } from "@/components/notch/notch-demo";

export const metadata: Metadata = {
  title: "Start your 7-day free trial",
  description:
    "Download Notch for Windows 10 and 11. Seven days free, then ₹999/month. Cancel in one click.",
  alternates: { canonical: "/download" },
};

const steps = [
  {
    n: "01",
    t: "Download and run the installer",
    b: "A native Windows app. It starts with Windows, sits in the tray and never asks for an account.",
  },
  {
    n: "02",
    t: "Pick your widgets",
    b: "Turn on what you use, switch off what you do not. The island only holds what you open.",
  },
  {
    n: "03",
    t: "Use it free for seven days",
    b: "Everything unlocked. On day eight the subscription starts, unless you cancel first.",
  },
];

const specs = [
  ["OS", "Windows 10 or 11, 64-bit"],
  ["Display", "Any — the island docks to the top edge"],
  ["Footprint", "Under 60 MB, under 1% idle CPU"],
  ["Account", "None required for the app"],
  ["Billing", "Cashfree · UPI, cards, netbanking"],
  ["Seats", "Two PCs per subscription"],
];

export default function DownloadPage() {
  return (
    <div className="relative overflow-hidden pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-220px] size-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(110,91,255,0.16),transparent_62%)] blur-2xl" />
        <div className="absolute inset-0 grid-lines opacity-40 [mask-image:radial-gradient(55%_50%_at_50%_0%,#000,transparent)]" />
      </div>

      <Container className="pt-16 sm:pt-24">
        <div className="mx-auto max-w-[720px] text-center">
          <Eyebrow>
            <span className="size-1.5 rounded-full bg-accent" />
            Windows 10 &amp; 11 · beta
          </Eyebrow>
          <h1 className="mt-6 text-balance text-[clamp(2.2rem,5.4vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.04em]">
            Start your week with{" "}
            <em className="font-display italic">the island</em>.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-[15px] leading-relaxed text-muted">
            The Windows build is in private beta. Join the list and we send the
            installer plus your trial details as soon as the next build is
            signed.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href="mailto:hello@notch.app?subject=Notch%20beta%20access"
              size="lg"
            >
              <Download className="size-4" />
              Join the beta list
            </Button>
            <Button href="/#pricing" variant="secondary" size="lg">
              See pricing
              <ArrowRight className="size-4" />
            </Button>
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
            <ShieldCheck className="size-3.5" />
            No charge for 7 days · cancel in one click
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-[880px]">
          <NotchDemo />
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="text-[22px] font-medium tracking-[-0.02em]">
              Three steps, about a minute.
            </h2>
            <ol className="mt-7 space-y-6">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-4">
                  <span className="mt-0.5 font-mono text-[11px] text-accent">
                    {s.n}
                  </span>
                  <div>
                    <p className="text-[14px] font-medium">{s.t}</p>
                    <p className="mt-1 max-w-[46ch] text-[13px] leading-relaxed text-muted">
                      {s.b}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-line bg-panel/70 p-6">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-dim">
              What you are installing
            </p>
            <ul className="mt-4 divide-y divide-line">
              {specs.map(([k, v]) => (
                <li key={k} className="flex items-start justify-between gap-6 py-2.5">
                  <span className="text-[12px] text-dim">{k}</span>
                  <span className="text-right text-[12.5px] text-white/80">{v}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-line bg-white/[0.02] p-4">
              <p className="text-[12.5px] text-white/80">
                <span className="text-white">
                  {site.price.symbol}
                  {site.price.amount}/{site.price.period}
                </span>{" "}
                starts on day eight.
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-dim">
                Cancel from Settings, Account. No email, no phone call, no
                retention flow.
              </p>
            </div>

            <ul className="mt-5 space-y-2">
              {["All nine widgets", "Three themes", "Every update"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-[12px] text-muted">
                  <Check className="size-3 text-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mx-auto mt-14 max-w-lg text-center text-[12px] leading-relaxed text-dim">
          By installing you agree to the{" "}
          <Link href="/terms" className="text-white/70 underline underline-offset-4">
            terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-white/70 underline underline-offset-4">
            privacy policy
          </Link>
          . Payments are processed by Cashfree; card details never touch our
          servers.
        </p>
      </Container>
    </div>
  );
}
