"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "@/components/ui/icons";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="relative grid size-[26px] shrink-0 place-items-center rounded-[8px] bg-fg">
        <span className="absolute left-1/2 top-0 h-[6px] w-[16px] -translate-x-1/2 rounded-b-full bg-ink" />
      </span>
      <span className="text-[17px] font-medium tracking-[-0.03em] text-fg">
        {site.name}
      </span>
    </span>
  );
}

export function TrialBar() {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;

  return (
    <div className="relative z-[60] border-b border-white/[0.06] bg-[#070809]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-3 px-12 py-2 text-center">
        <span className="hidden rounded-full bg-accent px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-accent-ink sm:inline">
          New
        </span>
        <p className="text-[12px] text-white/70">
          <span className="text-white">7 days free.</span> Then{" "}
          {site.price.symbol}
          {site.price.amount}/{site.price.period}.{" "}
          <span className="hidden sm:inline">
            No charge until day eight.
          </span>
        </p>
        <Link
          href="/download"
          className="group hidden items-center gap-1 text-[12px] font-medium text-white underline decoration-white/25 underline-offset-4 hover:decoration-white sm:inline-flex"
        >
          Start trial
          <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setHidden(true)}
        className="absolute right-3 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-white/35 hover:bg-white/10 hover:text-white"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 transition-colors duration-300",
        open ? "z-[80]" : "z-50",
        scrolled
          ? "border-b border-line bg-ink/75 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-[62px] w-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-[13.5px] text-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/download"
            className="px-3 text-[13.5px] text-muted transition-colors hover:text-fg"
          >
            Log in
          </Link>
          <Button href="/download" size="sm">
            Start free trial
          </Button>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="grid size-9 place-items-center rounded-full border border-line text-fg md:hidden"
        >
          <Menu className="size-4" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[70] bg-ink/95 backdrop-blur-xl md:hidden">
          <div className="flex h-[62px] items-center justify-between px-5">
            <Wordmark />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="grid size-9 place-items-center rounded-full border border-line"
            >
              <X className="size-4" />
            </button>
          </div>
          <nav className="mt-6 flex flex-col px-5">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 text-2xl tracking-[-0.02em]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/download"
              onClick={() => setOpen(false)}
              className="border-b border-line py-4 text-2xl tracking-[-0.02em] text-muted"
            >
              Download
            </Link>
          </nav>
          <div className="mt-8 px-5">
            <Button href="/download" size="lg" className="w-full">
              Start 7-day free trial
            </Button>
            <p className="mt-3 text-center text-[12px] text-dim">
              {site.price.symbol}
              {site.price.amount}/{site.price.period} after the trial · cancel
              anytime
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
