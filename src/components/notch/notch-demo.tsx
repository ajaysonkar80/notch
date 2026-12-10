"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  Activity,
  BatteryFull,
  BatteryHalf,
  CalendarClock,
  ClipboardList,
  CloudSun,
  Folder,
  Layers,
  Monitor,
  Music4,
  Search,
  SquarePen,
  Timer,
  Volume2,
  Wifi,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { site } from "@/config/site";
import { NotchWidget, widgetMeta, type WidgetId } from "./widgets";

const tabs: WidgetId[] = [
  "music",
  "battery",
  "clipboard",
  "focus",
  "stats",
  "shelf",
  "notes",
  "weather",
  "calendar",
];

const tabIcons: Record<WidgetId, (props: { className?: string }) => ReactNode> = {
  music: (p) => <Music4 {...p} />,
  battery: (p) => <BatteryHalf {...p} />,
  clipboard: (p) => <ClipboardList {...p} />,
  focus: (p) => <Timer {...p} />,
  stats: (p) => <Activity {...p} />,
  shelf: (p) => <Layers {...p} />,
  notes: (p) => <SquarePen {...p} />,
  weather: (p) => <CloudSun {...p} />,
  calendar: (p) => <CalendarClock {...p} />,
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

const SHOWREEL_MS = 4500;

export function NotchDemo({ className }: { className?: string }) {
  const [widget, setWidget] = useState<WidgetId>("music");
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(true);
  const [auto, setAuto] = useState(() => !prefersReducedMotion());
  const reduced = useRef(prefersReducedMotion());

  // keep autoplay in sync with reduced-motion preference changes
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      reduced.current = mq.matches;
      setAuto(!mq.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // autoplay showcase: cycle cards; pause while hidden, hovered or interacted
  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setWidget((w) => tabs[(tabs.indexOf(w) + 1) % tabs.length]);
      setPinned(true);
    }, SHOWREEL_MS);
    return () => window.clearInterval(id);
  }, [auto]);

  const expanded = hover || pinned;

  const pauseAuto = () => setAuto(false);
  const resumeAuto = () => {
    if (!reduced.current) setAuto(true);
  };

  return (
    <div
      className={cn("w-full", className)}
      onMouseEnter={pauseAuto}
      onMouseLeave={resumeAuto}
      onPointerDown={pauseAuto}
      onClickCapture={pauseAuto}
    >
      <div className="relative rounded-[26px] border border-line-strong bg-[#0a0c10] p-1.5 shadow-[0_50px_140px_-40px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.04)]">
        {/* desktop */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#07080b] sm:aspect-[16/9]">
          {/* wallpaper */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_15%_0%,#1c2a4a_0%,#0d1220_42%,#08090d_100%)]" />
          <div className="absolute -left-24 top-1/3 size-[420px] rounded-full bg-[#3b2fd4]/25 blur-[110px]" />
          <div className="absolute -right-16 -top-20 size-[380px] rounded-full bg-[#0e7490]/25 blur-[100px]" />
          <div className="absolute inset-0 dot-grid opacity-[0.35]" />

          {/* wallpaper clock */}
          <div className="pointer-events-none absolute left-[7%] top-[30%] hidden select-none flex-col text-left sm:flex">
            <p className="text-[62px] font-light leading-none tracking-[-0.05em] text-white/[0.09]">
              10:24
            </p>
            <p className="mt-2 text-[11.5px] tracking-[0.02em] text-white/[0.10]">
              Tuesday, 9 December
            </p>
          </div>

          {/* faux windows */}
          <div className="absolute bottom-[13%] left-[5%] hidden w-[32%] rounded-xl border border-white/[0.07] bg-white/[0.035] p-3 backdrop-blur-md sm:block">
            <div className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-white/25" />
              <span className="size-1.5 rounded-full bg-white/15" />
              <span className="size-1.5 rounded-full bg-white/10" />
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
              <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              <div className="h-8 rounded-md bg-white/[0.06]" />
              <div className="h-8 rounded-md bg-white/[0.04]" />
              <div className="h-8 rounded-md bg-white/[0.06]" />
            </div>
          </div>

          <div className="absolute bottom-[22%] right-[5%] hidden w-[28%] rounded-xl border border-white/[0.08] bg-white/[0.05] p-3 backdrop-blur-md md:block">
            <div className="h-1.5 w-1/2 rounded-full bg-white/20" />
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/10" />
              <div className="h-1.5 w-5/6 rounded-full bg-white/10" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
            </div>
          </div>

          {/* island */}
          <div
            className="absolute left-1/2 top-0 z-30 -translate-x-1/2"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <div
              className={cn(
                "island relative overflow-hidden rounded-b-[20px] rounded-t-none transition-[width] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                expanded
                  ? "w-[min(540px,90vw)]"
                  : "w-[min(230px,60vw)] rounded-b-[16px]",
              )}
            >
              {/* header */}
              <div className="relative flex h-[30px] items-center gap-2 px-3.5 select-none">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls="notch-panel"
                  aria-label={
                    expanded
                      ? "Collapse the notch preview"
                      : "Expand the notch preview"
                  }
                  onClick={() => setPinned((p) => !p)}
                  className="absolute inset-0 z-10 cursor-pointer"
                />
                <span className="text-[10px] font-medium tabular-nums text-white/75">
                  10:24
                </span>

                <div className="flex flex-1 items-center justify-center gap-1.5">
                  {expanded ? (
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-white/48">
                      {widgetMeta[widget].label}
                    </span>
                  ) : (
                    <span className="flex items-end gap-[2px]">
                      {[0.5, 0.9, 0.65, 1, 0.75].map((h, i) => (
                        <span
                          key={i}
                          className="w-[2px] origin-bottom rounded-full bg-white/50"
                          style={{
                            height: `${h * 9}px`,
                            animation: `eq 1.${3 + i}s ease-in-out ${i * 0.1}s infinite`,
                          }}
                        />
                      ))}
                    </span>
                  )}
                </div>

                <span className="flex items-center gap-1.5 text-white/55">
                  {widget === "battery" ? (
                    <svg viewBox="0 0 12 12" className="size-2.5 fill-[#30d158]">
                      <path d="M6.8 0.6 2.6 6.6h2.5L4.9 11.4 9.4 5.2H6.7z" />
                    </svg>
                  ) : null}
                  {widget === "calendar" ? (
                    <span className="grid grid-cols-3 gap-[1.5px]">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <span key={i} className="size-[2.5px] rounded-[0.5px] bg-white/70" />
                      ))}
                    </span>
                  ) : null}
                  <BatteryFull className="size-3" strokeWidth={1.8} />
                </span>
              </div>

              {/* expanding body */}
              <div
                id="notch-panel"
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                  expanded
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-white/[0.06]">
                    <NotchWidget id={widget} />
                  </div>
                </div>
              </div>
            </div>

            {/* hint */}
            <p className="pointer-events-none absolute left-1/2 top-[calc(100%+8px)] hidden -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.2em] text-white/45 min-[380px]:block">
              {pinned ? "click to close" : "hover to open"}
            </p>
          </div>

          {/* taskbar */}
          <div className="absolute inset-x-0 bottom-0 z-20 flex h-9 items-center justify-between border-t border-white/[0.06] bg-black/45 px-3 backdrop-blur-xl">
            <div className="flex items-center gap-3 text-white/62">
              <span className="grid size-4 place-items-center">
                <span className="grid grid-cols-2 gap-[1.5px]">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <span key={i} className="size-[3px] bg-white/60" />
                  ))}
                </span>
              </span>
              <Search className="size-3.5" strokeWidth={1.8} />
              <Folder className="size-3.5" strokeWidth={1.8} />
              <Monitor className="size-3.5" strokeWidth={1.8} />
            </div>
            <div className="flex items-center gap-2.5 text-white/58">
              <Volume2 className="size-3" strokeWidth={1.8} />
              <Wifi className="size-3" strokeWidth={1.8} />
              <span className="text-[9px] tabular-nums text-white/50">10:24</span>
            </div>
          </div>
        </div>
      </div>

      {/* tabs */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-1 rounded-full border border-line bg-white/[0.02] p-1"
          role="tablist"
          aria-label="Choose a card"
        >
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={widget === t}
              onClick={() => {
                setWidget(t);
                setPinned(true);
              }}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] transition-colors",
                widget === t
                  ? "bg-white text-black"
                  : "text-muted hover:text-fg",
              )}
            >
              {tabIcons[t]({ className: "size-3.5" })}
              {widgetMeta[t].label}
            </button>
          ))}
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
          Live mockup · not a screenshot · {site.releaseLabel}
        </p>
      </div>
    </div>
  );
}
