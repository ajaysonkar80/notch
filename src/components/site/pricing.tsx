import { Check, ShieldCheck, Sparkles } from "@/components/ui/icons";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/primitives";

const included = [
  "All nine widgets, unlocked",
  "Two PCs on one subscription",
  "Every future update",
  "All three themes",
  "Native app for Windows 10 & 11",
  "Cancel in one click, keep access to the end",
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative border-t border-line bg-[#08090c] py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-10 h-[380px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(142,243,211,0.07),transparent_65%)] blur-2xl" />
      </div>

      <Container className="relative">
        <SectionHeading
          eyebrow="Pricing"
          title="One price. Seven days to decide."
          sub="Start today, pay nothing for a week. If the island has not earned its place by day eight, cancel and walk away."
        />

        <div className="mx-auto mt-12 max-w-[920px] overflow-hidden rounded-[24px] border border-line-strong bg-[#0a0c10] shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)]">
          <div className="flex flex-col sm:flex-row">
            {/* price side */}
            <div className="relative flex-1 border-b border-line p-7 sm:border-b-0 sm:border-r sm:p-9">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-md bg-accent/12 text-accent">
                  <Sparkles className="size-3.5" />
                </span>
                <span className="text-[13px] font-medium">Notch Pro</span>
                <span className="ml-auto rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
                  7 days free
                </span>
              </div>

              <div className="mt-7 flex items-baseline gap-1">
                <span className="text-[22px] font-medium text-white/90">
                  {site.price.symbol}
                </span>
                <span className="text-[clamp(3rem,7vw,4rem)] font-medium leading-none tracking-[-0.05em]">
                  {site.price.amount}
                </span>
                <span className="text-[14px] text-muted">
                  /{site.price.period}
                </span>
              </div>

              <p className="mt-2 text-[12.5px] text-muted">
                {site.price.note} · about{" "}
                {site.price.symbol}
                {Math.round(site.price.amount / 30)} a day
              </p>

              <div className="mt-6 rounded-xl border border-line bg-white/[0.02] p-3.5">
                <p className="text-[12.5px] text-white/80">
                  <span className="text-white">₹0 today.</span> We only charge
                  from day eight, and you can cancel before then.
                </p>
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-[12px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-dim">Days 1–7</dt>
                  <dd className="text-white/75">Everything unlocked · ₹0</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-dim">Day 8 onward</dt>
                  <dd className="text-white/75">
                    Subscription · ₹{site.price.amount}/{site.price.period}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 flex items-center gap-1.5 text-[11px] text-dim">
                <ShieldCheck className="size-3.5" />
                Secure checkout by Cashfree · UPI, cards and netbanking
              </p>
            </div>

            {/* what's included */}
            <div className="flex-1 p-7 sm:p-9">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-dim">
                Every plan includes
              </p>
              <ul className="mt-4 space-y-2.5">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-white/[0.06] text-accent">
                      <Check className="size-2.5" strokeWidth={3} />
                    </span>
                    <span className="text-[13px] text-white/75">{item}</span>
                  </li>
                ))}
              </ul>

              <Button href="/download" size="lg" className="mt-7 w-full">
                Start 7-day free trial
              </Button>
              <p className="mt-3 text-center text-[11px] text-dim">
                Then {site.price.symbol}
                {site.price.amount}/{site.price.period} · cancel anytime
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 border-t border-line bg-white/[0.015] px-6 py-3 text-[11px] text-dim">
            <span>Prices in INR, inclusive of applicable taxes</span>
            <span className="hidden size-1 rounded-full bg-white/15 sm:block" />
            <span>No setup fee</span>
            <span className="hidden size-1 rounded-full bg-white/15 sm:block" />
            <span>Works offline after activation</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
