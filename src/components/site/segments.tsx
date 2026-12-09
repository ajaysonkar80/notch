import { site } from "@/config/site";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function Segments() {
  return (
    <section className="border-t border-line bg-[#08090c] py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Who it is for"
          title="Built for how you actually work."
          sub="Everyone keeps too many windows open. The island is where the handful of things you check all day can live without adding to the pile."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {site.segments.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i * 50, 200)} className="h-full">
              <div className="group relative h-full bg-[#08090c] p-6 transition-colors hover:bg-[#0c0e13]">
                <span className="font-mono text-[10px] tracking-[0.18em] text-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[16px] font-medium tracking-[-0.01em]">
                  {s.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {s.body}
                </p>
                <span className="absolute bottom-0 left-0 h-px w-0 bg-accent/60 transition-all duration-500 group-hover:w-full" />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
