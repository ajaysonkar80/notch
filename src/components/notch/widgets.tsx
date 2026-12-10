"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export type WidgetId =
  | "music"
  | "battery"
  | "clipboard"
  | "focus"
  | "stats"
  | "shelf"
  | "notes"
  | "weather"
  | "calendar";

const hair = "border-white/[0.07]";

const easeOut = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** True only while the tab is visible; used to pause per-widget timers. */
function useDocumentVisible() {
  const [visible, setVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  );
  useEffect(() => {
    const onChange = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);
  return visible;
}

/* ── music ─────────────────────────────────────────────────── */

export function MusicWidget() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex items-center gap-3 px-3.5 pb-3.5 pt-1 sm:gap-4">
      <div className="relative size-14 shrink-0 overflow-hidden rounded-[10px] bg-[linear-gradient(140deg,#f472b6,#8b5cf6_55%,#22d3ee)] shadow-[0_8px_20px_-8px_rgba(139,92,246,0.8)] sm:size-16">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_10%,rgba(255,255,255,0.5),transparent_60%)]" />
        <div className="absolute bottom-1.5 left-0 right-0 flex h-5 items-end justify-center gap-[3px] px-2">
          {[0.4, 0.9, 0.55, 1, 0.7, 0.45].map((h, i) => (
            <span
              key={i}
              className="w-[2px] origin-bottom rounded-full bg-white/85"
              style={{
                height: `${h * 100}%`,
                animationPlayState: playing ? "running" : "paused",
                animation: `eq 1.${4 + i}s ease-in-out ${i * 0.09}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
          Spotify · Now playing
        </p>
        <p className="mt-0.5 truncate text-[13px] font-medium tracking-[-0.01em] text-white">
          Midnight City
        </p>
        <p className="truncate text-[11px] text-white/62">
          M83 · Hurry Up, We&apos;re Dreaming
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-[9px] tabular-nums text-white/58">1:12</span>
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/12">
            <div
              className="h-full w-full origin-left rounded-full bg-white/85 animate-seek"
              style={{ animationPlayState: playing ? "running" : "paused" }}
            />
          </div>
          <span className="text-[9px] tabular-nums text-white/58">4:03</span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-0.5 pr-1">
        <button
          type="button"
          tabIndex={-1}
          aria-label="Previous track"
          className="grid size-7 place-items-center rounded-full text-white/55 hover:bg-white/10 hover:text-white"
        >
          <SkipBack className="size-3.5" strokeWidth={2} />
        </button>
        <button
          type="button"
          tabIndex={-1}
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlaying((p) => !p)}
          className="grid size-8 place-items-center rounded-full bg-white text-black"
        >
          {playing ? (
            <Pause className="size-3.5 fill-current" />
          ) : (
            <Play className="size-3.5 translate-x-[1px] fill-current" />
          )}
        </button>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Next track"
          className="grid size-7 place-items-center rounded-full text-white/55 hover:bg-white/10 hover:text-white"
        >
          <SkipForward className="size-3.5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

/* ── battery ───────────────────────────────────────────────── */

export function BatteryWidget() {
  const [alertShown, setAlertShown] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAlertShown(true), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="px-3.5 pb-3.5 pt-1">
      <div className="flex items-center gap-3">
        <div className="relative flex h-8 w-16 shrink-0 items-center rounded-[6px] border border-white/30 p-[3px]">
          <span className="h-full w-[86%] rounded-[3px] bg-[#30d158]" />
          <span className="absolute -right-[4px] h-3 w-[3px] rounded-r-sm bg-white/30" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-semibold leading-none tabular-nums text-white">
            86%
          </p>
          <p className="mt-1 text-[10.5px] text-[#30d158]">
            Charging · 2 h 14 m until full
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/45">
            Earbuds
          </p>
          <p className="mt-0.5 text-[11px] tabular-nums text-white/80">80%</p>
        </div>
      </div>

      <div
        className={cn(
          "mt-2 flex items-center gap-2 border-t pt-2 transition-all duration-300",
          easeOut,
          hair,
          alertShown ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        <svg
          viewBox="0 0 12 12"
          className="size-3 shrink-0 animate-blink fill-[#ffd60a]"
        >
          <path d="M6.8 0.6 2.6 6.6h2.5L4.9 11.4 9.4 5.2H6.7z" />
        </svg>
        <p className="truncate text-[10.5px] text-white/60">
          Charger unplugged · on battery · ~3 h 12 m left
        </p>
      </div>
    </div>
  );
}

/* ── clipboard ─────────────────────────────────────────────── */

export function ClipboardWidget() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="px-3.5 pb-3.5 pt-1">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
          100 items · in memory
        </p>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full border border-white/12 px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.1em] text-white/50">
            Ctrl+Alt+V
          </span>
          <button
            type="button"
            tabIndex={-1}
            className="flex h-5 items-center gap-1 rounded-full border border-white/12 px-2 text-[9px] text-white/65 hover:bg-white/10"
          >
            <Pause className="size-2 fill-current" /> Pause
          </button>
        </div>
      </div>

      <ul className="mt-1.5 divide-y divide-white/[0.05]">
        <li className="flex items-center gap-2.5 py-1.5">
          <span className="size-5 rounded-[5px] border border-white/15 bg-[#8ef3d3]" />
          <span className="font-mono text-[10.5px] text-white/85">#8EF3D3</span>
          <span className="text-[10px] text-white/55">Swatch · Figma</span>
          <span className="ml-auto text-[9px] text-white/45">2m</span>
        </li>
        <li className="flex items-center gap-2.5 py-1.5">
          <span className="grid size-5 place-items-center rounded-[5px] bg-sky-500/15 text-sky-300">
            <ArrowUp className="size-2.5 rotate-45" strokeWidth={2.4} />
          </span>
          <span className="truncate text-[10.5px] text-white/85">
            notion.so/roadmap-q1
          </span>
          <span className="ml-auto shrink-0 text-[9px] text-white/45">18m</span>
        </li>
        <li className="flex items-center gap-2.5 py-1.5">
          <span className="grid size-5 place-items-center rounded-[5px] bg-accent/15 text-accent">
            <svg viewBox="0 0 24 24" className="size-3 fill-current">
              <path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4" />
              <path d="M9 15l-4.5 4.5" />
              <path d="M14.5 4l5.5 5.5" />
            </svg>
          </span>
          <span className="truncate text-[10.5px] text-white/85">
            PR #214 · review
          </span>
          <span className="ml-auto shrink-0 text-[9px] text-accent/80">
            Pinned
          </span>
        </li>
      </ul>

      <div className="mt-1 flex items-center justify-center">
        <span
          className={cn(
            "rounded-full bg-white px-2.5 py-0.5 text-[9px] font-medium text-black transition-all duration-200",
            easeOut,
            copied ? "translate-y-0 opacity-100" : "translate-y-0.5 opacity-0",
          )}
        >
          Copied
        </span>
      </div>
    </div>
  );
}

/* ── focus ─────────────────────────────────────────────────── */

const FOCUS_TOTAL = 120; // 2:00 session

function fmt(remaining: number) {
  const m = Math.floor(remaining / 60);
  const s = remaining % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function FocusWidget() {
  const [remaining, setRemaining] = useState(FOCUS_TOTAL);
  const [done, setDone] = useState(false);
  const visible = useDocumentVisible();

  useEffect(() => {
    if (!visible) return;
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          window.clearInterval(id);
          setDone(true);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [visible]);

  const elapsed = FOCUS_TOTAL - remaining;
  const angle = Math.round((elapsed / FOCUS_TOTAL) * 360);

  return (
    <div className="flex items-center gap-4 px-4 pb-3.5 pt-1">
      <div
        className={cn(
          "relative grid size-[74px] shrink-0 place-items-center rounded-full transition-shadow duration-500",
          done && "shadow-[0_0_24px_rgba(255,159,10,0.55)]",
        )}
        style={{
          background: `conic-gradient(#ff9f0a 0deg ${angle}deg, rgba(255,255,255,0.09) ${angle}deg 360deg)`,
        }}
      >
        <div className="grid size-[62px] place-items-center rounded-full bg-[#080a0b]">
          <span className="text-[15px] font-medium tabular-nums tracking-tight text-white">
            {done ? "0:00" : fmt(remaining)}
          </span>
          <span className="mt-[-2px] text-[8px] uppercase tracking-[0.14em] text-white/55">
            {done ? "chime!" : "focus"}
          </span>
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-medium text-white">Deep work</p>
        <p className="text-[10.5px] text-white/58">
          Session 2 of 4 · then a 5 min break
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          {[1, 2, 3, 4].map((n) => (
            <span
              key={n}
              className={cn(
                "h-1 flex-1 rounded-full",
                n < 2 ? "bg-white/70" : n === 2 ? "bg-accent" : "bg-white/10",
              )}
            />
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-1.5">
          <button
            type="button"
            tabIndex={-1}
            className="flex h-6 items-center gap-1 rounded-full bg-white px-2.5 text-[10px] font-medium text-black"
          >
            <Pause className="size-2.5 fill-current" /> Pause
          </button>
          <button
            type="button"
            tabIndex={-1}
            className="flex h-6 items-center rounded-full border border-white/12 px-2.5 text-[10px] text-white/70"
          >
            Skip break
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── stats ─────────────────────────────────────────────────── */

function Ring({
  label,
  value,
  color,
  sub,
}: {
  label: string;
  value: number;
  color: string;
  sub: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="relative grid size-9 place-items-center rounded-full"
        style={{
          background: `conic-gradient(${color} ${value * 3.6}deg, rgba(255,255,255,0.07) 0deg)`,
        }}
      >
        <div className="grid size-[27px] place-items-center rounded-full bg-[#07090b]">
          <span className="text-[8.5px] font-medium tabular-nums text-white/80">
            {value}%
          </span>
        </div>
      </div>
      <div className="min-w-0">
        <p className="text-[9px] uppercase tracking-[0.12em] text-white/55">{label}</p>
        <p className="truncate text-[9.5px] text-white/55">{sub}</p>
      </div>
    </div>
  );
}

const SEED_BARS = [30, 42, 35, 55, 48, 62, 40, 34, 52, 44, 60, 38, 28, 45, 56, 41];

export function StatsWidget() {
  const [bars, setBars] = useState(SEED_BARS);
  const visible = useDocumentVisible();

  useEffect(() => {
    if (!visible) return;
    const id = window.setInterval(() => {
      setBars((b) => [...b.slice(1), 20 + Math.floor(Math.random() * 50)]);
    }, 1200);
    return () => window.clearInterval(id);
  }, [visible]);

  const cpu = bars[bars.length - 1];

  return (
    <div className="px-3.5 pb-3.5 pt-1">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
          This machine
        </p>
        <div className="flex items-center gap-3 text-[9px] text-white/58">
          <span className="flex items-center gap-1">
            <ArrowDown className="size-2.5 text-emerald-300" /> 1.2 MB/s
          </span>
          <span className="flex items-center gap-1">
            <ArrowUp className="size-2.5 text-sky-300" /> 240 KB/s
          </span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <Ring label="CPU" value={cpu} color="#8ef3d3" sub="16 threads" />
        <Ring label="RAM" value={62} color="#60a5fa" sub="9.9 / 16 GB" />
        <Ring label="Disk C" value={41} color="#c084fc" sub="126 GB free" />
      </div>

      <div className="mt-2 flex items-end gap-[3px] border-t border-white/[0.06] pt-2">
        {bars.map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-sm bg-[linear-gradient(180deg,#8ef3d3,rgba(142,243,211,0.15))] transition-[height] duration-300"
            style={{ height: `${h * 0.42}px` }}
          />
        ))}
        <span className="ml-2 shrink-0 self-center text-[8.5px] text-white/48">
          last 60s
        </span>
      </div>
    </div>
  );
}

/* ── shelf ─────────────────────────────────────────────────── */

const SHELF_ITEMS = [
  { n: "brief.pdf", t: "PDF" },
  { n: "hero.png", t: "IMG" },
  { n: "deck.key", t: "KEY" },
];

export function ShelfWidget() {
  return (
    <div className="px-3.5 pb-3.5 pt-1">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
          File shelf · {SHELF_ITEMS.length} items
        </p>
        <span className="rounded-full border border-dashed border-white/20 px-2 py-0.5 text-[9px] text-white/45">
          Drop files here
        </span>
      </div>
      <div className="mt-2.5 flex gap-2">
        {SHELF_ITEMS.map((f, i) => (
          <div
            key={f.n}
            className="animate-pop-in relative grid h-14 w-16 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] transition-all duration-150 hover:-translate-y-px hover:bg-white/[0.06]"
            style={{ animationDelay: `${i * 45}ms` }}
          >
            <span className="text-[8.5px] font-medium text-white/70">{f.t}</span>
            <span className="absolute inset-x-0 bottom-1 truncate px-1 text-center text-[7.5px] text-white/35">
              {f.n}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── notes ─────────────────────────────────────────────────── */

export function NotesWidget() {
  const [status, setStatus] = useState<"saving" | "saved">("saving");

  useEffect(() => {
    const t = window.setTimeout(() => setStatus("saved"), 600);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="px-3.5 pb-3.5 pt-1">
      <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/40">
            Thursday · 16:42
          </p>
          <span className="text-[8.5px] text-white/40">
            {status === "saving" ? "Saving…" : "Saved"}
          </span>
        </div>
        <p className="mt-2 text-[11.5px] leading-relaxed text-white/80">
          Planning notes for the release —{" "}
          <span className="ml-0.5 inline-block h-3 w-[1.5px] animate-blink bg-accent align-middle" />
        </p>
        <div className="mt-2 space-y-1.5">
          <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
          <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
        </div>
      </div>
      <div className="mt-2 flex justify-end">
        <button
          type="button"
          tabIndex={-1}
          className="flex h-6 items-center rounded-full border border-white/12 px-2.5 text-[9.5px] text-white/65 hover:bg-white/10"
        >
          Open in editor
        </button>
      </div>
    </div>
  );
}

/* ── weather ───────────────────────────────────────────────── */

export function WeatherWidget() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setOffline(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  const hours = ["10", "11", "12", "13", "14", "15"];

  return (
    <div className="px-3.5 pb-3.5 pt-1">
      <div className="flex items-center gap-3">
        <div className="shrink-0 text-white/85">
          <svg viewBox="0 0 24 24" className="size-7" fill="none">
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
        <div className="ml-auto text-right">
          <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
            Updated 2 min ago
          </p>
          <span
            className={cn(
              "mt-1 inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] transition-opacity duration-300",
              offline
                ? "border-amber-400/30 bg-amber-400/10 text-amber-300 opacity-100"
                : "opacity-0",
            )}
          >
            Offline
          </span>
        </div>
      </div>

      <div className="mt-2.5 flex items-end gap-1.5 border-t border-white/[0.06] pt-2">
        {hours.map((h, i) => (
          <div
            key={h}
            className="animate-pop-in flex flex-1 flex-col items-center gap-1"
            style={{ animationDelay: `${i * 60 + 100}ms` }}
          >
            <span className="font-mono text-[7.5px] text-white/30">{h}</span>
            <span
              className="w-[3px] rounded-full bg-[linear-gradient(180deg,#8ef3d3,rgba(142,243,211,0.25))]"
              style={{ height: `${14 + i * 3}px` }}
            />
            <span className="text-[8.5px] tabular-nums text-white/60">
              {26 + i}°
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── calendar ───────────────────────────────────────────────── */

export function CalendarWidget() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <div className="px-3.5 pb-3.5 pt-1">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
          December 2026
        </p>
        <span className="text-[9px] text-white/45">Today · 17</span>
      </div>

      <div className="mt-2 flex items-center gap-4">
        <div className="grid grid-cols-7 gap-[3px]">
          {days.map((d) => (
            <span
              key={d}
              className={cn(
                "size-[10px] rounded-[2.5px]",
                d === 17
                  ? "bg-accent"
                  : d === 22
                    ? "animate-pop-in bg-accent/70"
                    : d === 10
                      ? "animate-pop-in bg-blue-400/50"
                      : "bg-white/10",
              )}
              style={
                d === 22
                  ? { animationDelay: "500ms" }
                  : d === 10
                    ? { animationDelay: "900ms" }
                    : undefined
              }
            />
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] p-2">
            <span className="mt-0.5 h-4 w-1 shrink-0 rounded-full bg-accent" />
            <div className="min-w-0">
              <p className="truncate text-[10.5px] font-medium text-white/85">
                Design Sync
              </p>
              <p className="text-[9px] text-white/45">10:30 – 11:15</p>
            </div>
          </div>
          <div
            className="animate-pop-in mt-1.5 flex items-center gap-1.5 px-1"
            style={{ animationDelay: "900ms" }}
          >
            <span className="size-1.5 rounded-full bg-accent/70" />
            <p className="text-[9px] text-white/50">Next: Design Sync (10m)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── registry ──────────────────────────────────────────────── */

export const widgetMeta: Record<WidgetId, { label: string; hint: string }> = {
  music: { label: "Now playing", hint: "Artwork, seek, volume" },
  battery: { label: "Battery", hint: "Power-cut alert" },
  clipboard: { label: "Clipboard", hint: "100 items, memory only" },
  focus: { label: "Focus", hint: "25/5, countdown, stopwatch" },
  stats: { label: "System", hint: "CPU, RAM, disk, network" },
  shelf: { label: "Shelf", hint: "Drag in · drag out" },
  notes: { label: "Notes", hint: "Autosaves .txt" },
  weather: { label: "Weather", hint: "Offline-safe forecast" },
  calendar: { label: "Calendar", hint: "Next event widens the pill" },
};

export function NotchWidget({ id }: { id: WidgetId }) {
  switch (id) {
    case "music":
      return <MusicWidget />;
    case "battery":
      return <BatteryWidget />;
    case "clipboard":
      return <ClipboardWidget />;
    case "focus":
      return <FocusWidget />;
    case "stats":
      return <StatsWidget />;
    case "shelf":
      return <ShelfWidget />;
    case "notes":
      return <NotesWidget />;
    case "weather":
      return <WeatherWidget />;
    case "calendar":
      return <CalendarWidget />;
    default:
      return <MusicWidget />;
  }
}

export function ChevronHint() {
  return <ChevronRight className="size-3 text-white/45" />;
}
