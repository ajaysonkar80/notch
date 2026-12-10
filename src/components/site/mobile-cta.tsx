"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight } from "@/components/ui/icons";
import { site } from "@/config/site";

export function MobileCta() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >
        document.body.scrollHeight - 620;
      setShow(window.scrollY > 640 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 px-4 py-3 backdrop-blur-xl transition-transform duration-300 sm:hidden ${
        show && pathname !== "/download" ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show || pathname === "/download"}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="leading-tight">
          <p className="text-[12px] text-white/85">Free alpha</p>
          <p className="text-[10.5px] text-dim">
            Windows 10 &amp; 11 · no account
          </p>
        </div>
        <a
          href="/download"
          className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-fg text-[13.5px] font-medium text-ink"
          tabIndex={show ? 0 : -1}
        >
          Download
          <ArrowRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
