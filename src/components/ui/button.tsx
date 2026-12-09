import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-all duration-200 select-none whitespace-nowrap disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-ink hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.9),0_10px_30px_-10px_rgba(255,255,255,0.45)] hover:shadow-[0_0_0_1px_rgba(255,255,255,1),0_14px_34px_-12px_rgba(255,255,255,0.55)]",
  secondary:
    "border border-line-strong bg-white/[0.03] text-fg hover:bg-white/[0.07] hover:border-white/30",
  ghost: "text-muted hover:text-fg",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-7 text-[15px]",
};

type Props = {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href"> &
  Omit<ComponentProps<"button">, "href">;

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  className,
  children,
  ...props
}: Props) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link href={href} className={classes} {...(props as object)}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        {...(props as object)}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as object)}>
      {children}
    </button>
  );
}
