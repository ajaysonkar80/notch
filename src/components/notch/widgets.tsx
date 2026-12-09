"use client";

import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Video,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export type WidgetId = "music" | "meetings" | "clipboard" | "focus" | "stats";

const hair = "border-white/[0.07]";

/* ── music ─────────────────────────────────────────────────── */

export function MusicWidget() {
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
            <div className="absolute inset-y-0 left-0 w-[46%] rounded-full bg-white/85" />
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
          aria-label="Play"
          className="grid size-8 place-items-center rounded-full bg-white text-black"
        >
          <Play className="size-3.5 translate-x-[1px] fill-current" />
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

/* ── meetings ──────────────────────────────────────────────── */

export function MeetingsWidget() {
  return (
    <div className="px-3.5 pb-3.5 pt-1">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
          Next up · in 4 min
        </p>
        <span className="flex items-center gap-1 text-[9px] text-emerald-300/80">
          <span className="size-1.5 rounded-full bg-emerald-400 animate-blink" />
          Teams
        </span>
      </div>

      <div className="mt-1.5 flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium text-white">
            Design weekly · Q1 polish
          </p>
          <p className="text-[11px] text-white/62">10:30 – 11:00 · 6 people</p>
        </div>
        <div className="flex -space-x-1.5">
          {["#f97316", "#38bdf8", "#a78bfa", "#34d399"].map((c, i) => (
            <span
              key={i}
              className="grid size-5 place-items-center rounded-full border border-black text-[8px] font-semibold text-black"
              style={{ background: c }}
            >
              {["A", "M", "J", "R"][i]}
            </span>
          ))}
        </div>
        <button
          type="button"
          tabIndex={-1}
          className="flex h-7 items-center gap-1.5 rounded-full bg-white px-3 text-[11px] font-medium text-black"
        >
          <Video className="size-3" strokeWidth={2.2} />
          Join
        </button>
      </div>

      <div
        className={cn(
          "mt-2 flex items-center justify-between border-t pt-2",
          hair,
        )}
      >
        <span className="truncate text-[10.5px] text-white/58">
          12:00 · 1:1 with Priya
        </span>
        <span className="text-[10.5px] text-white/48">2 more today</span>
      </div>
    </div>
  );
}

/* ── clipboard ─────────────────────────────────────────────── */

export function ClipboardWidget() {
  return (
    <div className="px-3.5 pb-3.5 pt-1">
      <div className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-1.5">
        <Search className="size-3 text-white/55" strokeWidth={2} />
        <span className="text-[10.5px] text-white/55">Search the last 200 things you copied</span>
        <span className="ml-auto rounded border border-white/10 px-1 font-mono text-[8px] text-white/48">
          ctrl K
        </span>
      </div>

      <ul className="mt-1.5 divide-y divide-white/[0.05]">
        <li className="flex items-center gap-2.5 py-1.5">
          <span className="size-5 rounded-[5px] border border-white/15 bg-[#8ef3d3]" />
          <span className="font-mono text-[10.5px] text-white/85">#8EF3D3</span>
          <span className="text-[10px] text-white/55">Copied from Figma</span>
          <span className="ml-auto text-[9px] text-white/45">2m</span>
        </li>
        <li className="flex items-center gap-2.5 py-1.5">
          <span className="grid size-5 place-items-center rounded-[5px] bg-sky-500/15 text-sky-300">
            <ArrowUp className="size-2.5 rotate-45" strokeWidth={2.4} />
          </span>
          <span className="truncate text-[10.5px] text-white/85">
            notion.so/roadmap-q1
          </span>
          <span className="ml-auto text-[9px] text-white/45">18m</span>
        </li>
        <li className="flex items-center gap-2.5 py-1.5">
          <span className="size-5 rounded-[5px] bg-[linear-gradient(135deg,#f59e0b,#ef4444)]" />
          <span className="text-[10.5px] text-white/85">Screenshot 14:02</span>
          <span className="text-[10px] text-white/55">1280 × 800 · PNG</span>
          <span className="ml-auto text-[9px] text-white/45">1h</span>
        </li>
      </ul>
    </div>
  );
}

/* ── focus ─────────────────────────────────────────────────── */

export function FocusWidget() {
  return (
    <div className="flex items-center gap-4 px-4 pb-3.5 pt-1">
      <div
        className="relative grid size-[74px] shrink-0 place-items-center rounded-full"
        style={{
          background:
            "conic-gradient(#8ef3d3 0deg 252deg, rgba(255,255,255,0.09) 252deg 360deg)",
        }}
      >
        <div className="grid size-[62px] place-items-center rounded-full bg-[#080a0b]">
          <span className="text-[15px] font-medium tabular-nums tracking-tight text-white">
            17:12
          </span>
          <span className="mt-[-2px] text-[8px] uppercase tracking-[0.14em] text-white/55">
            focus
          </span>
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-medium text-white">Deep work</p>
        <p className="text-[10.5px] text-white/58">Session 2 of 4 · then a 5 min break</p>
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
}: {
  label: string;
  value: number;
  color: string;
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
        <p className="text-[10px] text-white/60">nominal</p>
      </div>
    </div>
  );
}

export function StatsWidget() {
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

      <div className="mt-2 flex items-center justify-between gap-3">
        <Ring label="CPU" value={34} color="#8ef3d3" />
        <Ring label="RAM" value={62} color="#60a5fa" />
        <Ring label="GPU" value={18} color="#c084fc" />
      </div>

      <div className="mt-2 flex items-end gap-[3px] border-t border-white/[0.06] pt-2">
        {[30, 42, 35, 55, 48, 62, 40, 34, 52, 44, 60, 38, 28, 45, 56, 41].map(
          (h, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm bg-[linear-gradient(180deg,#8ef3d3,rgba(142,243,211,0.15))]"
              style={{ height: `${h * 0.42}px` }}
            />
          ),
        )}
        <span className="ml-2 shrink-0 self-center text-[8.5px] text-white/48">
          last 60s
        </span>
      </div>
    </div>
  );
}

/* ── registry ──────────────────────────────────────────────── */

export const widgetMeta: Record<
  WidgetId,
  { label: string; hint: string }
> = {
  music: { label: "Now playing", hint: "Artwork, scrub, output" },
  meetings: { label: "Meetings", hint: "Join in one click" },
  clipboard: { label: "Clipboard", hint: "Typed and searchable" },
  focus: { label: "Focus", hint: "A ring that breathes" },
  stats: { label: "System", hint: "CPU, RAM, GPU, net" },
};

export function NotchWidget({ id }: { id: WidgetId }) {
  switch (id) {
    case "music":
      return <MusicWidget />;
    case "meetings":
      return <MeetingsWidget />;
    case "clipboard":
      return <ClipboardWidget />;
    case "focus":
      return <FocusWidget />;
    case "stats":
      return <StatsWidget />;
    default:
      return <MusicWidget />;
  }
}

export function ChevronHint() {
  return <ChevronRight className="size-3 text-white/45" />;
}
