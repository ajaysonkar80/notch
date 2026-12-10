import type { ReactElement, SVGProps } from "react";
import {
  Activity,
  AlarmClock,
  BatteryHalf,
  Bell,
  CalendarClock,
  ClipboardList,
  CloudSun,
  EyeOff,
  Keyboard,
  Layers,
  MousePointer2,
  Music4,
  Pin,
  ScrollText,
  Sparkles,
  SquarePen,
  Timer,
} from "@/components/ui/icons";

type IconProps = SVGProps<SVGSVGElement> & { strokeWidth?: number | string };

const map: Record<string, (props: IconProps) => ReactElement> = {
  music: Music4,
  battery: BatteryHalf,
  calendar: CalendarClock,
  clipboard: ClipboardList,
  timer: Timer,
  activity: Activity,
  bell: Bell,
  layers: Layers,
  note: SquarePen,
  sparkles: Sparkles,
  weather: CloudSun,
  alarm: AlarmClock,
  mouse: MousePointer2,
  scroll: ScrollText,
  keyboard: Keyboard,
  pin: Pin,
  "eye-off": EyeOff,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = map[name] ?? Sparkles;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden />;
}
