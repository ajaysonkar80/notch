import { ArrowRight } from "@/components/ui/icons";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(110,91,255,0.18),transparent_62%)] blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[320px] w-[720px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(ellipse,rgba(142,243,211,0.10),transparent_65%)] blur-3xl" />
        <div className="absolute inset-0 grid-lines opacity-40 [mask-image:radial-gradient(55%_55%_at_50%_50%,#000,transparent)]" />
      </div>

      <Container className="flex flex-col items-center text-center">
        {/* island */}
        <div className="mb-10 animate-float">
          <div className="island flex items-center gap-3 rounded-full px-4 py-2">
            <span className="flex items-end gap-[2px]">
              {[0.4, 0.9, 0.6, 1, 0.7].map((h, i) => (
                <span
                  key={i}
                  className="w-[2px] origin-bottom rounded-full bg-accent/80"
                  style={{
                    height: `${h * 12}px`,
                    animation: `eq 1.${4 + i}s ease-in-out ${i * 0.1}s infinite`,
                  }}
                />
              ))}
            </span>
            <span className="text-[11px] text-white/75">Midnight City</span>
            <span className="h-3 w-px bg-white/15" />
            <span className="font-mono text-[9px] tabular-nums text-white/60">
              1:12 / 4:03
            </span>
          </div>
        </div>

        <h2 className="max-w-[720px] text-balance text-[clamp(2.2rem,5.4vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em]">
          Give the top of your screen{" "}
          <em className="font-display italic">a job</em>.
        </h2>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
          One download, about ten seconds, and the strip you have been ignoring
          starts earning its keep.
        </p>

        <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
          <Button href="/download" size="lg" className="w-full sm:w-auto">
            Start 7-day free trial
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          <Button
            href="#pricing"
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            See what is included
          </Button>
        </div>

        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
          {site.price.symbol}
          {site.price.amount}/{site.price.period} after the trial · Windows 10
          &amp; 11 · cancel in one click
        </p>
      </Container>
    </section>
  );
}
