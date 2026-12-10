/**
 * Local inline icon set - no icon library dependency.
 * Glyphs: Tabler Icons (MIT). Re-generate from the iconserve MCP once its
 * hosted-SVG storage is fixed; the export names below are the swap contract.
 */
import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

function base(props: IconProps, children: ReactNode, filled = false) {
  const { className, strokeWidth = 1.6, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={filled ? undefined : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {children}
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return base(
    props,
    <>
      <path d="M5 12l14 0" />
      <path d="M13 18l6 -6" />
      <path d="M13 6l6 6" />
    </>,
    false,
  );
}

export function ArrowLeft(props: IconProps) {
  return base(
    props,
    <>
      <path d="M5 12l14 0" />
      <path d="M5 12l6 6" />
      <path d="M5 12l6 -6" />
    </>,
    false,
  );
}

export function Play(props: IconProps) {
  return base(
    props,
    <>
      <path d="M7 4v16l13 -8z" />
    </>,
    false,
  );
}

export function Pause(props: IconProps) {
  return base(
    props,
    <>
      <path d="M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z" />
      <path d="M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z" />
    </>,
    false,
  );
}

export function SkipBack(props: IconProps) {
  return base(
    props,
    <>
      <path d="M20 5v14l-12 -7z" />
      <path d="M4 5l0 14" />
    </>,
    false,
  );
}

export function SkipForward(props: IconProps) {
  return base(
    props,
    <>
      <path d="M4 5v14l12 -7z" />
      <path d="M20 5l0 14" />
    </>,
    false,
  );
}

export function ArrowUp(props: IconProps) {
  return base(
    props,
    <>
      <path d="M12 5l0 14" />
      <path d="M18 11l-6 -6" />
      <path d="M6 11l6 -6" />
    </>,
    false,
  );
}

export function ArrowDown(props: IconProps) {
  return base(
    props,
    <>
      <path d="M12 5l0 14" />
      <path d="M18 13l-6 6" />
      <path d="M6 13l6 6" />
    </>,
    false,
  );
}

export function ChevronRight(props: IconProps) {
  return base(
    props,
    <>
      <path d="M9 6l6 6l-6 6" />
    </>,
    false,
  );
}

export function Check(props: IconProps) {
  return base(
    props,
    <>
      <path d="M5 12l5 5l10 -10" />
    </>,
    false,
  );
}

export function X(props: IconProps) {
  return base(
    props,
    <>
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </>,
    false,
  );
}

export function Menu(props: IconProps) {
  return base(
    props,
    <>
      <path d="M4 6l16 0" />
      <path d="M4 12l16 0" />
      <path d="M4 18l16 0" />
    </>,
    false,
  );
}

export function Plus(props: IconProps) {
  return base(
    props,
    <>
      <path d="M12 5l0 14" />
      <path d="M5 12l14 0" />
    </>,
    false,
  );
}

export function Search(props: IconProps) {
  return base(
    props,
    <>
      <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
      <path d="M21 21l-6 -6" />
    </>,
    false,
  );
}

export function Bell(props: IconProps) {
  return base(
    props,
    <>
      <path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" />
      <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
    </>,
    false,
  );
}

export function Lock(props: IconProps) {
  return base(
    props,
    <>
      <path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6z" />
      <path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" />
      <path d="M8 11v-4a4 4 0 1 1 8 0v4" />
    </>,
    false,
  );
}

export function ShieldCheck(props: IconProps) {
  return base(
    props,
    <>
      <path d="M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06" />
      <path d="M15 19l2 2l4 -4" />
    </>,
    false,
  );
}

export function Download(props: IconProps) {
  return base(
    props,
    <>
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
      <path d="M7 11l5 5l5 -5" />
      <path d="M12 4l0 12" />
    </>,
    false,
  );
}

export function Star(props: IconProps) {
  return base(
    props,
    <>
      <path d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" />
    </>,
    true,
  );
}

export function Video(props: IconProps) {
  return base(
    props,
    <>
      <path d="M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4z" />
      <path d="M3 6m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z" />
    </>,
    false,
  );
}

export function Wifi(props: IconProps) {
  return base(
    props,
    <>
      <path d="M12 18l.01 0" />
      <path d="M9.172 15.172a4 4 0 0 1 5.656 0" />
      <path d="M6.343 12.343a8 8 0 0 1 11.314 0" />
      <path d="M3.515 9.515c4.686 -4.687 12.284 -4.687 17 0" />
    </>,
    false,
  );
}

export function Volume2(props: IconProps) {
  return base(
    props,
    <>
      <path d="M15 8a5 5 0 0 1 0 8" />
      <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
    </>,
    false,
  );
}

export function BatteryFull(props: IconProps) {
  return base(
    props,
    <>
      <path d="M6 7h11a2 2 0 0 1 2 2v.5a.5 .5 0 0 0 .5 .5a.5 .5 0 0 1 .5 .5v3a.5 .5 0 0 1 -.5 .5a.5 .5 0 0 0 -.5 .5v.5a2 2 0 0 1 -2 2h-11a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2" />
      <path d="M7 10l0 4" />
      <path d="M10 10l0 4" />
      <path d="M13 10l0 4" />
      <path d="M16 10l0 4" />
    </>,
    false,
  );
}

export function Folder(props: IconProps) {
  return base(
    props,
    <>
      <path d="M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2" />
    </>,
    false,
  );
}

export function Monitor(props: IconProps) {
  return base(
    props,
    <>
      <path d="M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-10z" />
      <path d="M7 20h10" />
      <path d="M9 16v4" />
      <path d="M15 16v4" />
    </>,
    false,
  );
}

export function Music4(props: IconProps) {
  return base(
    props,
    <>
      <path d="M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
      <path d="M13 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
      <path d="M9 17v-13h10v13" />
      <path d="M9 8h10" />
    </>,
    false,
  );
}

export function CalendarClock(props: IconProps) {
  return base(
    props,
    <>
      <path d="M4 5m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
      <path d="M16 3l0 4" />
      <path d="M8 3l0 4" />
      <path d="M4 11l16 0" />
      <path d="M8 15h2v2h-2z" />
    </>,
    false,
  );
}

export function ClipboardList(props: IconProps) {
  return base(
    props,
    <>
      <path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" />
      <path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z" />
      <path d="M9 12l.01 0" />
      <path d="M13 12l2 0" />
      <path d="M9 16l.01 0" />
      <path d="M13 16l2 0" />
    </>,
    false,
  );
}

export function Timer(props: IconProps) {
  return base(
    props,
    <>
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
      <path d="M12 7v5l3 3" />
    </>,
    false,
  );
}

export function Activity(props: IconProps) {
  return base(
    props,
    <>
      <path d="M3 12h4l3 8l4 -16l3 8h4" />
    </>,
    false,
  );
}

export function Layers(props: IconProps) {
  return base(
    props,
    <>
      <path d="M12 4l-8 4l8 4l8 -4l-8 -4" />
      <path d="M4 12l8 4l8 -4" />
      <path d="M4 16l8 4l8 -4" />
    </>,
    false,
  );
}

export function SquarePen(props: IconProps) {
  return base(
    props,
    <>
      <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
      <path d="M13.5 6.5l4 4" />
    </>,
    false,
  );
}

export function Sparkles(props: IconProps) {
  return base(
    props,
    <>
      <path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z" />
    </>,
    false,
  );
}

export function CloudSun(props: IconProps) {
  return base(
    props,
    <>
      <path d="M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878" />
    </>,
    false,
  );
}

export function BatteryHalf(props: IconProps) {
  return base(
    props,
    <>
      <path d="M6 7h11a2 2 0 0 1 2 2v.5a.5 .5 0 0 0 .5 .5a.5 .5 0 0 1 .5 .5v3a.5 .5 0 0 1 -.5 .5a.5 .5 0 0 0 -.5 .5v.5a2 2 0 0 1 -2 2h-11a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2" />
      <path d="M7 10l0 4" />
      <path d="M10 10l0 4" />
      <path d="M13 10l0 4" />
    </>,
    false,
  );
}

export function Keyboard(props: IconProps) {
  return base(
    props,
    <>
      <path d="M2 6m0 2a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2z" />
      <path d="M6 10l0 .01" />
      <path d="M10 10l0 .01" />
      <path d="M14 10l0 .01" />
      <path d="M18 10l0 .01" />
      <path d="M6 14l0 .01" />
      <path d="M18 14l0 .01" />
      <path d="M10 14l4 .01" />
    </>,
    false,
  );
}

export function AlarmClock(props: IconProps) {
  return base(
    props,
    <>
      <path d="M12 13m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
      <path d="M12 10l0 3l2 0" />
      <path d="M7 4l-2.75 2" />
      <path d="M17 4l2.75 2" />
    </>,
    false,
  );
}

export function MousePointer2(props: IconProps) {
  return base(
    props,
    <>
      <path d="M7.904 17.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l4.907 4.907a1.067 1.067 0 0 0 1.509 0l1.047 -1.047a1.067 1.067 0 0 0 0 -1.509l-4.907 -4.907l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563z" />
    </>,
    false,
  );
}

export function ScrollText(props: IconProps) {
  return base(
    props,
    <>
      <path d="M7 8l-4 4l4 4" />
      <path d="M17 8l4 4l-4 4" />
      <path d="M3 12l18 0" />
    </>,
    false,
  );
}

export function Pin(props: IconProps) {
  return base(
    props,
    <>
      <path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4" />
      <path d="M9 15l-4.5 4.5" />
      <path d="M14.5 4l5.5 5.5" />
    </>,
    false,
  );
}

export function EyeOff(props: IconProps) {
  return base(
    props,
    <>
      <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" />
      <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" />
      <path d="M3 3l18 18" />
    </>,
    false,
  );
}
