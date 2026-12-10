import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Download } from "@/components/ui/icons";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { NotchDemo } from "@/components/notch/notch-demo";

export const metadata: Metadata = {
  title: "Download NotchBar for Windows — free alpha",
  description: `Download ${site.name} for Windows 10 and 11. Free alpha test release — a native WPF app, no account, no telemetry.`,
  alternates: { canonical: "/download" },
};

const steps = [
  {
    n: "01",
    t: "Download the installer (~50 MB)",
    b: "One EXE from MEGA. Windows may show a SmartScreen \u201CWindows protected your PC\u201D prompt — choose More info then Run anyway. The installer is unsigned.",
  },
  {
    n: "02",
    t: "Run setup, launch from the tray",
    b: "Installs per-user — no admin, no .NET runtime needed. NotchBar starts in the tray and docks to the top edge of your screen.",
  },
  {
    n: "03",
    t: "Turn on the cards you want",
    b: "Media, clipboard, battery, timers, vitals, shelf, notes, weather and calendar. Weather asks for a city; everything else works straight away.",
  },
];

const specs = [
  ["OS", "Windows 10 (2004+) or 11, 64-bit"],
  ["Runtime", "Self-contained — no .NET install needed"],
  ["Display", "Any — the island docks to the top edge"],
  ["Footprint", "About 50 MB installer · under 1% idle CPU"],
  ["Account", "None — the alpha is free and account-free"],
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
            Windows 10 &amp; 11 · free alpha
          </Eyebrow>
          <h1 className="mt-6 text-balance text-[clamp(2.2rem,5.4vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.04em]">
            Put a living island on your{" "}
            <em className="font-display italic">Windows screen</em>.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-[15px] leading-relaxed text-muted">
            NotchBar is a free alpha test release: a native WPF app that docks
            to the top of your screen. No account, no trial, no billing. If
            something breaks, you tell us and we fix it.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={site.downloadUrl} external size="lg">
              <Download className="size-4" />
              Download installer
              <span className="text-[11px] font-normal text-ink/60">
                ~50 MB
              </span>
            </Button>
            <Button href="/#widgets" variant="secondary" size="lg">
              See what it can do
              <ArrowRight className="size-4" />
            </Button>
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
            Free alpha · Windows 10 &amp; 11 · no account needed
          </p>

          <div className="mx-auto mt-5 max-w-[560px] rounded-xl border border-line bg-white/[0.02] p-4 text-left">
            <p className="text-[12.5px] leading-relaxed text-white/75">
              <span className="font-medium text-white">Alpha test release</span>{" "}
              — expect rough edges. Your clipboard history stays in memory and is
              never uploaded; weather is the only network call.
            </p>
          </div>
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
            <p className="mt-7 max-w-[46ch] border-t border-line pt-4 text-[12.5px] leading-relaxed text-dim">
              If Windows shows a SmartScreen prompt on first launch, choose{" "}
              <span className="text-white/70">More info</span> then{" "}
              <span className="text-white/70">Run anyway</span>. You only see
              it once.
            </p>
          </div>

          <div
            id="specs"
            className="scroll-mt-28 rounded-2xl border border-line bg-panel/70 p-6"
          >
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
                <span className="text-white">Alpha test release.</span> No
                billing, no trial clock, no account. When the full release
                arrives with pricing, alpha users hear first.
              </p>
            </div>

            <ul className="mt-5 space-y-2">
              {[
                "All nine cards",
                "Pill alerts",
                "Every update while alpha lasts",
              ].map((f) => (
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
          .
        </p>
      </Container>
    </div>
  );
}
