import { site, type Widget } from "@/config/site";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

function Art({ id }: { id: string }) {
  switch (id) {
    case "music":
      return (
        <div className="flex h-full items-center gap-3 px-5">
          <div className="relative size-12 overflow-hidden rounded-lg bg-[linear-gradient(140deg,#f472b6,#8b5cf6_55%,#22d3ee)]">
            <div className="absolute bottom-1 left-0 right-0 flex h-4 items-end justify-center gap-[3px]">
              {[0.4, 0.8, 0.5, 1, 0.6].map((h, i) => (
                <span
                  key={i}
                  className="w-[2px] rounded-full bg-white/80"
                  style={{
                    height: `${h * 100}%`,
                    animation: `eq 1.${4 + i}s ease-in-out ${i * 0.1}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <p className="truncate text-[12px] text-white/80">Midnight City</p>
            <p className="text-[10px] text-white/35">M83 · Spotify</p>
            <div className="mt-2 h-[3px] w-28 rounded-full bg-white/10">
              <div className="h-full w-2/5 rounded-full bg-white/70" />
            </div>
          </div>
        </div>
      );
    case "meetings":
      return (
        <div className="flex h-full items-center justify-between gap-3 px-5">
          <div>
            <p className="text-[12px] text-white/80">Design weekly</p>
            <p className="text-[10px] text-white/35">in 4 min · Teams</p>
          </div>
          <span className="flex h-7 items-center gap-1.5 rounded-full bg-white px-3 text-[10.5px] font-medium text-black">
            <span className="size-1.5 rounded-full bg-red-500" />
            Join
          </span>
        </div>
      );
    case "clipboard":
      return (
        <div className="flex h-full flex-col justify-center gap-1.5 px-5">
          {[
            { c: "#8EF3D3", t: "#8EF3D3", meta: "Figma" },
            { c: "#60a5fa", t: "notion.so/roadmap", meta: "Chrome" },
            { c: "#f59e0b", t: "Screenshot 14:02", meta: "Snipping" },
          ].map((row) => (
            <div key={row.t} className="flex items-center gap-2">
              <span
                className="size-3.5 rounded-[4px]"
                style={{ background: row.c }}
              />
              <span className="font-mono text-[10px] text-white/60">
                {row.t}
              </span>
              <span className="ml-auto text-[9px] text-white/25">{row.meta}</span>
            </div>
          ))}
        </div>
      );
    case "focus":
      return (
        <div className="flex h-full items-center gap-3 px-5">
          <div
            className="grid size-12 place-items-center rounded-full"
            style={{
              background:
                "conic-gradient(#8ef3d3 0deg 250deg, rgba(255,255,255,0.08) 250deg 360deg)",
            }}
          >
            <div className="grid size-10 place-items-center rounded-full bg-[#0b0d10] text-[9px] tabular-nums text-white/80">
              17:12
            </div>
          </div>
          <div>
            <p className="text-[12px] text-white/80">Deep work</p>
            <p className="text-[10px] text-white/35">2 of 4 · 5 min break next</p>
          </div>
        </div>
      );
    case "stats":
      return (
        <div className="flex h-full items-center gap-3 px-5">
          {[
            { v: 34, c: "#8ef3d3", l: "CPU" },
            { v: 62, c: "#60a5fa", l: "RAM" },
            { v: 18, c: "#c084fc", l: "GPU" },
          ].map((r) => (
            <div key={r.l} className="flex items-center gap-1.5">
              <div
                className="grid size-8 place-items-center rounded-full"
                style={{
                  background: `conic-gradient(${r.c} ${r.v * 3.6}deg, rgba(255,255,255,0.07) 0deg)`,
                }}
              >
                <div className="grid size-6 place-items-center rounded-full bg-[#0b0d10] text-[7px] text-white/60">
                  {r.v}
                </div>
              </div>
              <span className="text-[9px] uppercase tracking-wide text-white/30">
                {r.l}
              </span>
            </div>
          ))}
        </div>
      );
    case "notifications":
      return (
        <div className="flex h-full flex-col justify-center gap-2 px-5">
          {[
            { t: "Maya · Slack", b: "Can you look at the build?" },
            { t: "Calendar", b: "Standup in 10 minutes" },
          ].map((n) => (
            <div
              key={n.t}
              className="rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-1.5"
            >
              <p className="text-[9px] text-white/35">{n.t}</p>
              <p className="truncate text-[10.5px] text-white/70">{n.b}</p>
            </div>
          ))}
        </div>
      );
    case "shelf":
      return (
        <div className="flex h-full items-center justify-center gap-2 px-5">
          {["brief.pdf", "hero.png", "deck.key"].map((f, i) => (
            <div
              key={f}
              className={cn(
                "grid h-12 w-14 place-items-center rounded-lg border border-white/[0.08] text-[8px] text-white/40",
                i === 1 ? "bg-white/[0.07]" : "bg-white/[0.03]",
              )}
            >
              {f}
            </div>
          ))}
        </div>
      );
    case "notes":
      return (
        <div className="flex h-full flex-col justify-center gap-1.5 px-5">
          <p className="text-[11px] text-white/70">
            Thursday
            <span className="ml-0.5 inline-block h-3 w-[1px] animate-blink bg-accent align-middle" />
          </p>
          <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
          <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
          <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
        </div>
      );
    default:
      return (
        <div className="flex h-full items-center justify-center gap-2 px-5">
          <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[10.5px] text-white/60">
            Ask Claude to summarise this page
          </span>
          <span className="grid size-7 place-items-center rounded-full bg-white text-black">
            <Icon name="sparkles" className="size-3.5" />
          </span>
        </div>
      );
  }
}

function WidgetCard({ widget, index }: { widget: Widget; index: number }) {
  return (
    <Reveal delay={Math.min(index * 55, 260)}>
      <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-panel/70 p-4 transition-colors duration-300 hover:border-line-strong hover:bg-raised/80">
        <div className="relative flex h-[86px] items-center overflow-hidden rounded-xl border border-white/[0.05] bg-[#07080a]">
          <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_30%_0%,rgba(255,255,255,0.05),transparent)]" />
          <div className="relative w-full">
            <Art id={widget.id} />
          </div>
        </div>

        <div className="mt-4 flex items-start gap-3">
          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.03] text-muted transition-colors group-hover:text-fg">
            <Icon name={widget.icon} className="size-4" />
          </span>
          <div>
            <h3 className="text-[14.5px] font-medium tracking-[-0.01em]">
              {widget.title}
            </h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
              {widget.blurb}
            </p>
          </div>
        </div>

        <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-dim">
          {widget.meta}
        </p>
      </article>
    </Reveal>
  );
}

export function Widgets() {
  return (
    <section id="widgets" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Nine widgets"
          title="Everything useful, one glance away."
          sub="Music, meetings, clipboard, focus, vitals and the small jobs that never deserved their own window. Each one is a switch in settings."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.widgets.map((w, i) => (
            <WidgetCard key={w.id} widget={w} index={i} />
          ))}
        </div>

        <p className="mt-8 text-center text-[13px] text-dim">
          Turn off what you do not need. The island only holds what you actually
          open.
        </p>
      </Container>
    </section>
  );
}
