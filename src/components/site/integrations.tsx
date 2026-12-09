import { site } from "@/config/site";
import { Container } from "@/components/ui/primitives";

export function Integrations() {
  const items = [...site.integrations, ...site.integrations];

  return (
    <section className="border-y border-line bg-[#08090c] py-7">
      <Container className="flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
        <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
          Plays nicely with
        </p>
        <div className="mask-fade-x relative w-full overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-8">
            {items.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="flex shrink-0 items-center gap-2 text-[13px] tracking-[-0.01em] text-white/55"
              >
                <span className="size-1 rounded-full bg-white/25" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
