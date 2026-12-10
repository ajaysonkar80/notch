"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container, SectionHeading } from "@/components/ui/primitives";

const extras = [
  ["Size", "Small, Medium or Large — pill, panel and cards scale together"],
  ["Monitor", "Pick the screen it lives on; falls back to primary"],
  ["Light", "Optional soft highlight that follows the mouse"],
];

export function Looks() {
  const [active, setActive] = useState<string>(site.looks[1].id);
  const look = site.looks.find((l) => l.id === active) ?? site.looks[1];

  return (
    <section id="looks" className="border-t border-line py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Three expanded looks"
              title="Black, Smoked or Graphite."
              sub="One dropdown changes the panel, not the cards. The glass is see-through, never frosted — it takes a tint from the screen behind it as it opens."
            />

            <div className="mt-8 flex flex-col gap-2">
              {site.looks.map((l) => {
                const selected = l.id === active;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setActive(l.id)}
                    aria-pressed={selected}
                    className={cn(
                      "group flex items-center gap-4 rounded-xl border p-3 text-left transition-colors",
                      selected
                        ? "border-line-strong bg-white/[0.05]"
                        : "border-line bg-transparent hover:bg-white/[0.025]",
                    )}
                  >
                    <span
                      className="size-9 shrink-0 rounded-full ring-1 ring-inset ring-white/20"
                      style={{
                        background: `linear-gradient(140deg, ${l.accent}, ${l.glow})`,
                      }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-medium">
                        {l.name}
                      </span>
                      <span className="block text-[12.5px] text-muted">
                        {l.body}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "grid size-5 place-items-center rounded-full border transition-colors",
                        selected
                          ? "border-accent bg-accent text-accent-ink"
                          : "border-line-strong text-transparent",
                      )}
                    >
                      <svg viewBox="0 0 12 12" className="size-3" fill="none">
                        <path
                          d="M2.5 6.2 4.8 8.5 9.5 3.8"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                );
              })}
            </div>

            <dl className="mt-6 space-y-2 border-t border-line pt-5 text-[12px]">
              {extras.map(([k, v]) => (
                <div key={k} className="flex gap-3">
                  <dt className="w-16 shrink-0 text-dim">{k}</dt>
                  <dd className="text-white/70">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative overflow-hidden rounded-[22px] border border-line bg-[#07080b] p-1.5">
            <div
              className="relative aspect-[5/4] overflow-hidden rounded-[16px] transition-colors duration-500"
              style={{
                background: `radial-gradient(120% 110% at 20% 0%, ${look.glow}40 0%, #0a0c12 46%, #07080b 100%)`,
              }}
            >
              <div className="absolute inset-0 dot-grid opacity-25" />
              <div
                className="absolute -right-10 -top-10 size-56 rounded-full blur-[80px] transition-colors duration-500"
                style={{ background: `${look.glow}66` }}
              />

              {/* faux window */}
              <div className="absolute bottom-[11%] left-[7%] w-[52%] rounded-lg border border-white/[0.08] bg-white/[0.05] p-4 opacity-90 backdrop-blur">
                <div className="h-2 w-2/3 rounded-full bg-white/20" />
                <div className="mt-2.5 h-2 w-1/2 rounded-full bg-white/12" />
                <div className="mt-2.5 h-2 w-3/5 rounded-full bg-white/12" />
                <div className="mt-4 flex gap-2">
                  <div className="h-8 flex-1 rounded-md bg-white/[0.07]" />
                  <div className="h-8 flex-1 rounded-md bg-white/[0.04]" />
                  <div className="h-8 flex-1 rounded-md bg-white/[0.07]" />
                </div>
              </div>

              {/* island */}
              <div className="absolute left-1/2 top-0 w-[92%] -translate-x-1/2">
                <div
                  className="island rounded-b-[18px] px-4 pb-4 pt-2 transition-colors duration-500"
                  style={{ background: look.skin }}
                >
                  <div className="flex items-center gap-2 pb-2">
                    <span className="text-[9px] tabular-nums text-white/50">10:24</span>
                    <span className="flex flex-1 justify-center">
                      <span
                        className="size-1.5 rounded-full transition-colors duration-500"
                        style={{ background: look.accent }}
                      />
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/60">
                      {look.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 border-t border-white/[0.07] pt-3">
                    <div
                      className="relative size-12 shrink-0 overflow-hidden rounded-lg transition-colors duration-500"
                      style={{
                        background: `linear-gradient(140deg, ${look.accent}, ${look.glow})`,
                      }}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_10%,rgba(255,255,255,0.45),transparent_65%)]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] text-white/85">
                        Midnight City
                      </p>
                      <p className="text-[10px] text-white/55">M83 · Spotify</p>
                      <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full w-[46%] rounded-full transition-colors duration-500"
                          style={{ background: look.accent }}
                        />
                      </div>
                    </div>
                    <span
                      className="grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-500"
                      style={{ background: look.accent, color: "#08090b" }}
                    >
                      <svg viewBox="0 0 12 12" className="size-3 fill-current">
                        <path d="M3 1.6 10 6l-7 4.4z" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>

              <p className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/60">
                live look preview
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
