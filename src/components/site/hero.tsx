import { ArrowRight, Play } from "@/components/ui/icons";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { NotchDemo } from "@/components/notch/notch-demo";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
      {/* ambient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-260px] size-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(110,91,255,0.16),transparent_62%)] blur-2xl" />
        <div className="absolute left-[12%] top-[80px] size-[380px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12),transparent_66%)] blur-2xl" />
        <div className="absolute inset-0 grid-lines opacity-[0.5] [mask-image:radial-gradient(60%_50%_at_50%_0%,#000,transparent)]" />
      </div>

      <Container>
        <div className="mx-auto flex max-w-[1000px] flex-col items-center text-center">
          <Eyebrow className="mb-7">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
            Early access · {site.releaseLabel}
          </Eyebrow>

          <h1 className="max-w-[980px] text-balance text-[clamp(2.5rem,5.6vw,4.4rem)] font-medium leading-[0.99] tracking-[-0.045em]">
            The top of your screen just became the{" "}
            <em className="font-display font-normal italic tracking-[-0.02em] text-fg">
              best part
            </em>{" "}
            of it.
          </h1>

          <p className="mt-6 max-w-[560px] text-pretty text-[15.5px] leading-[1.65] text-muted sm:text-[17px]">
            {site.name} turns the empty strip above your windows into a living
            island — now playing, clipboard, battery, timers, vitals, files,
            notes and weather. Native, offline-first, and never in the way.
          </p>

          <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
            <Button href="/download" size="lg" className="w-full sm:w-auto">
              Download for Windows
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
            <Button
              href="#tour"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Play className="size-3.5 fill-current" />
              See how it behaves
            </Button>
          </div>

          <div className="mt-5 hidden flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim sm:flex">
            {site.assurances.map((item, i) => (
              <span key={item} className="flex items-center gap-3">
                {i > 0 ? (
                  <span className="size-[3px] shrink-0 rounded-full bg-white/25" />
                ) : null}
                {item}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-dim sm:hidden">
            {site.assurances.map((item) => (
              <span
                key={item}
                className="rounded-full border border-line px-2.5 py-1"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto mt-12 max-w-[1000px] sm:mt-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[8%] top-10 -z-10 h-[60%] rounded-full bg-[radial-gradient(ellipse,rgba(110,91,255,0.18),transparent_70%)] blur-3xl"
          />
          <NotchDemo />
        </div>

        <p className="mt-7 text-center text-[13px] text-dim">
          {site.proof.headline} · {site.proof.sub}
        </p>
      </Container>
    </section>
  );
}
