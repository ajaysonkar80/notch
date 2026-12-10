import { site, type Widget } from "@/config/site";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { ArrowDown, ArrowUp, Pin } from "@/components/ui/icons";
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
            <p className="text-[10px] text-white/45">M83 · Spotify</p>
            <div className="mt-2 h-[3px] w-28 rounded-full bg-white/10">
              <div className="h-full w-2/5 rounded-full bg-white/70" />
            </div>
          </div>
        </div>
      );
    case "battery":
      return (
        <div className="flex h-full flex-col justify-center gap-2.5 px-5">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-4 w-9 items-center rounded-[3px] border border-white/30 p-[2px]">
              <span className="h-full w-[76%] rounded-[1px] bg-[#30d158]" />
              <span className="absolute -right-[3px] h-1.5 w-[2px] rounded-r-sm bg-white/30" />
            </div>
            <p className="text-[13px] font-medium tabular-nums text-white/90">86%</p>
            <span className="text-[10px] text-[#30d158]">charging</span>
            <span className="ml-auto font-mono text-[9px] text-white/40">
              2h 14m left
            </span>
          </div>
          <div className="flex items-center gap-2 border-t border-white/[0.06] pt-2">
            <span className="size-1.5 rounded-full bg-[#ffd60a]" />
            <p className="text-[10px] text-white/55">
              Power cut · on battery · 3 h 12 m left
            </p>
          </div>
        </div>
      );
    case "clipboard":
      return (
        <div className="flex h-full flex-col justify-center gap-1 px-5">
          {[
            { c: "#8EF3D3", t: "#8EF3D3", meta: "Figma" },
            { c: "#60a5fa", t: "notion.so/roadmap", meta: "Chrome" },
          ].map((row) => (
            <div key={row.t} className="flex items-center gap-2">
              <span
                className="size-3.5 rounded-[4px]"
                style={{ background: row.c }}
              />
              <span className="font-mono text-[10px] text-white/60">
                {row.t}
              </span>
              <span className="ml-auto text-[9px] text-white/30">{row.meta}</span>
            </div>
          ))}
          <div className="flex items-center gap-2">
            <span className="grid size-3.5 place-items-center rounded-[4px] bg-accent/15 text-accent">
              <Pin className="size-2.5" strokeWidth={2} />
            </span>
            <span className="truncate text-[10px] text-white/70">
              PR #214 · review
            </span>
            <span className="ml-auto text-[9px] text-accent/80">Pinned</span>
          </div>
          <div className="mt-0.5 flex items-center gap-1.5">
            <span className="rounded border border-white/12 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.1em] text-white/50">
              Ctrl+Alt+V
            </span>
            <span className="text-[8px] text-white/30">opens search</span>
          </div>
        </div>
      );
    case "focus":
      return (
        <div className="flex h-full items-center gap-3 px-5">
          <div
            className="grid size-12 place-items-center rounded-full"
            style={{
              background:
                "conic-gradient(#ff9f0a 0deg 250deg, rgba(255,255,255,0.08) 250deg 360deg)",
            }}
          >
            <div className="grid size-10 place-items-center rounded-full bg-[#0b0d10] text-[9px] tabular-nums text-white/80">
              17:12
            </div>
          </div>
          <div>
            <p className="text-[12px] text-white/80">Focus · 25/5</p>
            <p className="text-[10px] text-white/45">Session 2 of 4 · chime at 0</p>
          </div>
        </div>
      );
    case "stats":
      return (
        <div className="flex h-full items-center gap-2 px-4 sm:gap-3 sm:px-5">
          {[
            { v: 34, c: "#8ef3d3", l: "CPU" },
            { v: 62, c: "#60a5fa", l: "RAM" },
            { v: 41, c: "#c084fc", l: "DISK" },
          ].map((r, i) => (
            <div
              key={r.l}
              className={cn(
                "flex items-center gap-1.5",
                i === 2 && "hidden min-[380px]:flex",
              )}
            >
              <div
                className="grid size-8 shrink-0 place-items-center rounded-full"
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
          <div className="ml-auto flex flex-col gap-1 text-[8.5px] text-white/40">
            <span className="flex items-center gap-1 whitespace-nowrap">
              <ArrowDown className="size-2 shrink-0 text-emerald-300" /> 1.2 MB/s
            </span>
            <span className="flex items-center gap-1 whitespace-nowrap">
              <ArrowUp className="size-2 shrink-0 text-sky-300" /> 240 KB/s
            </span>
          </div>
        </div>
      );
    case "shelf":
      return (
        <div className="flex h-full items-center justify-center gap-2 px-5">
          {["brief.pdf", "hero.png", "deck.key"].map((f, i) => (
            <div
              key={f}
              className={cn(
                "grid h-12 w-14 place-items-center rounded-lg border text-[8px] text-white/40",
                i === 1
                  ? "border-white/40 bg-white/[0.07]"
                  : "border-white/[0.08] bg-white/[0.03]",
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
          <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/25">
            saved
          </p>
        </div>
      );
    case "weather":
      return (
        <div className="flex h-full items-center gap-2.5 px-4 sm:gap-3 sm:px-5">
          <div className="shrink-0 text-white/85">
            <svg viewBox="0 0 24 24" className="size-7 sm:size-8" fill="none">
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <line
                  key={a}
                  x1="12"
                  y1="3"
                  x2="12"
                  y2="5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  transform={`rotate(${a} 12 12)`}
                />
              ))}
            </svg>
          </div>
          <div className="shrink-0">
            <p className="text-[16px] font-medium leading-none text-white/90">28°</p>
            <p className="mt-1 whitespace-nowrap text-[10px] text-white/45">
              Clear · Pune
            </p>
          </div>
          <div className="ml-auto flex items-end gap-1.5 sm:gap-2">
            {["10", "11", "12", "13", "14"].map((h, i) => (
              <div
                key={h}
                className={cn(
                  "flex-col items-center gap-1",
                  i < 3 ? "flex" : "hidden min-[360px]:flex",
                )}
              >
                <span className="font-mono text-[8px] text-white/30">{h}</span>
                <span
                  className="w-[2px] rounded-full bg-white/30"
                  style={{ height: 10 + i * 3 }}
                />
                <span className="text-[8.5px] text-white/60">{27 + i}°</span>
              </div>
            ))}
          </div>
        </div>
      );
    case "calendar":
      return (
        <div className="flex h-full items-center justify-center gap-4 px-5">
          <div className="grid grid-cols-7 gap-[3px]">
            {Array.from({ length: 28 }).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "size-[9px] rounded-[2px]",
                  i + 1 === 17
                    ? "bg-accent"
                    : i + 1 === 22
                      ? "bg-accent/70"
                      : "bg-white/10",
                )}
              />
            ))}
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-white/80">December</p>
            <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/35">
              Next · Design Sync (10m)
            </p>
          </div>
        </div>
      );
    case "popup":
      return (
        <div className="flex h-full flex-col justify-center gap-1.5 px-5">
          {[
            { l: "Volume", extra: "72" },
            { l: "Caps Lock", extra: "on" },
            { l: "Earbuds", extra: "80%" },
          ].map((row, i) => (
            <div
              key={row.l}
              className="flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.04] px-2.5 py-1"
            >
              <span className="text-[9.5px] text-white/60">{row.l}</span>
              {i === 0 ? (
                <span className="ml-auto flex items-center gap-1">
                  <span className="h-1 w-12 rounded-full bg-white/15">
                    <span className="block h-full w-[72%] rounded-full bg-white/80" />
                  </span>
                  <span className="font-mono text-[8px] text-white/45">72</span>
                </span>
              ) : (
                <span className="ml-auto font-mono text-[8.5px] text-white/70">
                  {row.extra}
                </span>
              )}
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
}

function WidgetCard({ widget, index }: { widget: Widget; index: number }) {
  return (
    <Reveal delay={Math.min(index * 55, 260)} className="h-full min-w-0">
      <article className="group relative h-full min-w-0 overflow-hidden rounded-2xl border border-line bg-panel/70 p-4 transition-colors duration-300 hover:border-line-strong hover:bg-raised/80">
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
          eyebrow="Nine cards, plus the pill"
          title="Everything useful, one glance away."
          sub="Music, battery, clipboard, timers, vitals, files, notes, weather, calendar — plus the alerts the pill handles on its own. Each one is a switch in settings."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.widgets.map((w, i) => (
            <WidgetCard key={w.id} widget={w} index={i} />
          ))}
        </div>

        <p className="mt-8 text-center text-[13px] text-dim">
          Turn off what you do not need. The island only holds the cards you
          actually use.
        </p>
      </Container>
    </section>
  );
}
