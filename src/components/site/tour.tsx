import { site } from "@/config/site";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

const resting = [
  {
    kind: "music",
    label: "Music",
    main: "Midnight City",
    sub: "Artwork + equaliser",
  },
  {
    kind: "timer",
    label: "Timer",
    main: "17:12",
    sub: "Focus · running",
  },
  {
    kind: "charging",
    label: "Charging",
    main: "86%",
    sub: "Charging · 2h 14m left",
  },
  {
    kind: "level",
    label: "Volume",
    main: "72",
    sub: "Trackpad or media key",
  },
] as const;

export function Tour() {
  return (
    <section id="tour" className="relative border-y border-line bg-[#08090c] py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(142,243,211,0.06),transparent_65%)] blur-2xl" />
      </div>

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="No windows, no shortcuts to learn"
              title={
                <>
                  It answers to the trackpad you{" "}
                  <em className="font-display italic">already know</em>.
                </>
              }
              sub="The island is a gesture, not an app you have to manage. Hover it, scroll it, click it once, or forget it and press Ctrl+Alt+N. It behaves the way the top of your screen should have behaved all along."
            />
            <div className="mt-8 hidden gap-6 border-t border-line pt-6 sm:flex">
              {[
                ["1", "Hover", "peek at it"],
                ["2", "Scroll", "flip cards"],
                ["3", "Ctrl+Alt+N", "from any app"],
              ].map(([n, title, body]) => (
                <div key={n}>
                  <p className="font-mono text-[10px] text-accent">{n}</p>
                  <p className="mt-1 text-[13px] font-medium">{title}</p>
                  <p className="text-[12px] text-dim">{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {site.behaviours.map((b, i) => (
              <Reveal key={b.title} delay={i * 70} className="h-full">
                <div className="group h-full rounded-2xl border border-line bg-white/[0.015] p-5 transition-colors hover:border-line-strong hover:bg-white/[0.03]">
                  <span className="grid size-9 place-items-center rounded-lg border border-line bg-ink text-muted transition-colors group-hover:text-accent">
                    <Icon name={b.icon} className="size-4" />
                  </span>
                  <h3 className="mt-4 text-[15px] font-medium tracking-[-0.01em]">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                    {b.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* resting states */}
        <div className="mt-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
            Closed, it still holds one thing
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {resting.map((r, i) => (
              <Reveal key={r.label} delay={i * 60}>
                <div className="relative flex h-[132px] flex-col items-center justify-start overflow-hidden rounded-xl border border-line bg-[linear-gradient(180deg,#10141c,#07080b)] pt-5">
                  <div className="absolute inset-0 dot-grid opacity-30" />
                  <div className="relative w-[78%] rounded-b-[14px] bg-black px-3 pb-2.5 pt-1.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
                    <div className="flex items-center gap-2">
                      {r.kind === "music" ? (
                        <>
                          <span className="size-4 shrink-0 rounded-[3px] bg-[linear-gradient(140deg,#f472b6,#8b5cf6_60%,#22d3ee)]" />
                          <span className="flex items-end gap-[1.5px]">
                            {[0.5, 1, 0.7, 0.85].map((h, k) => (
                              <span
                                key={k}
                                className="w-[1.5px] origin-bottom rounded-full bg-white/60"
                                style={{
                                  height: `${h * 8}px`,
                                  animation: `eq 1.${3 + k}s ease-in-out ${k * 0.1}s infinite`,
                                }}
                              />
                            ))}
                          </span>
                        </>
                      ) : null}

                      {r.kind === "timer" ? (
                        <span
                          className="grid size-4 shrink-0 place-items-center rounded-full"
                          style={{
                            background:
                              "conic-gradient(#ff9f0a 0deg 240deg, rgba(255,255,255,0.10) 240deg)",
                          }}
                        >
                          <span className="size-[9px] rounded-full bg-black" />
                        </span>
                      ) : null}

                      {r.kind === "charging" ? (
                        <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[#30d158]/15 text-[#30d158]">
                          <svg viewBox="0 0 12 12" className="size-2.5 fill-current">
                            <path d="M6.8 0.6 2.6 6.6h2.5L4.9 11.4 9.4 5.2H6.7z" />
                          </svg>
                        </span>
                      ) : null}

                      {r.kind === "level" ? (
                        <span className="h-[3px] w-10 shrink-0 overflow-hidden rounded-full bg-white/15">
                          <span className="block h-full w-[72%] rounded-full bg-white/90" />
                        </span>
                      ) : null}

                      <span className="truncate text-[10.5px] font-medium tabular-nums text-white/85">
                        {r.main}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[8.5px] text-white/40">
                      {r.sub}
                    </p>
                  </div>
                  <span className="relative mt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
                    {r.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
