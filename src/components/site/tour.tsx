import { site } from "@/config/site";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

const resting = [
  {
    label: "Focus",
    main: "17:12",
    sub: "Deep work · session 2",
    accent: "conic-gradient(#8ef3d3 0deg 250deg, rgba(255,255,255,0.08) 250deg)",
  },
  {
    label: "Meetings",
    main: "in 4 min",
    sub: "Design weekly · Teams",
    accent: null,
  },
  {
    label: "System",
    main: "34 / 62",
    sub: "CPU 34% · RAM 62%",
    accent: null,
  },
  {
    label: "Message",
    main: "Ship the release ✦",
    sub: "Your text, scrolling",
    accent: null,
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
              eyebrow="No windows, no shortcuts"
              title={
                <>
                  It answers to the trackpad you{" "}
                  <em className="font-display italic">already know</em>.
                </>
              }
              sub="The island is a gesture, not an app you have to manage. Hover it, scroll it, click it once. It behaves the way you would expect the top of your screen to behave."
            />
            <div className="mt-8 hidden gap-6 border-t border-line pt-6 sm:flex">
              {[
                ["1", "Hover", "peek at it"],
                ["2", "Scroll", "flip widgets"],
                ["3", "Click", "pin it open"],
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
                  <div className="relative w-[74%] rounded-b-[14px] bg-black px-3 pb-2.5 pt-1.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
                    <div className="flex items-center gap-2">
                      {r.accent ? (
                        <span
                          className="grid size-5 shrink-0 place-items-center rounded-full"
                          style={{ background: r.accent }}
                        >
                          <span className="grid size-3.5 place-items-center rounded-full bg-black text-[5px] text-white/60">
                            2
                          </span>
                        </span>
                      ) : (
                        <span className="size-1.5 rounded-full bg-accent/80" />
                      )}
                      <span className="truncate text-[10.5px] font-medium text-white/85">
                        {r.main}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[8.5px] text-white/35">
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
