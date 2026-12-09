import Link from "next/link";
import { site } from "@/config/site";
import { Wordmark } from "@/components/site/nav";

const columns = [
  { title: "Product", links: site.footer.product },
  { title: "Company", links: site.footer.company },
  { title: "Legal", links: site.footer.legal },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#050607]">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,0.6fr)]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-[260px] text-[12.5px] leading-relaxed text-dim">
              {site.tagline} A useful island for the strip of screen nothing else
              uses.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-dim">
                Windows 10 &amp; 11
              </span>
              <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-dim">
                v0.1 beta
              </span>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-dim">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith("mailto:") ? (
                      <a
                        href={l.href}
                        className="text-[13px] text-muted transition-colors hover:text-fg"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="text-[13px] text-muted transition-colors hover:text-fg"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11.5px] text-dim">
            © {new Date().getFullYear()} {site.name}. Made for people who keep
            too many windows open.
          </p>
          <div className="flex items-center gap-2">
            {["UPI", "Visa", "Mastercard", "RuPay"].map((p) => (
              <span
                key={p}
                className="rounded-[4px] border border-line bg-white/[0.03] px-1.5 py-0.5 font-mono text-[9px] text-dim"
              >
                {p}
              </span>
            ))}
            <span className="ml-1 text-[10.5px] text-dim">via Cashfree</span>
          </div>
        </div>

        <div className="h-[68px] sm:hidden" aria-hidden />
      </div>
    </footer>
  );
}
