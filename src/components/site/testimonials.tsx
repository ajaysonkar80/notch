import { Star } from "@/components/ui/icons";
import { site } from "@/config/site";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function Testimonials() {
  return (
    <section id="reviews" className="border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="From early testers"
          title="People noticed the details."
          sub="The small things get mentioned first — the swatch, the power-cut alert, the shelf."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.testimonials.map((t, i) => {
            const lead = i === 0;
            return (
              <Reveal key={t.name} delay={Math.min(i * 55, 220)} className="h-full">
                <figure
                  className={
                    lead
                      ? "flex h-full flex-col justify-between rounded-2xl border border-line-strong bg-[linear-gradient(160deg,rgba(142,243,211,0.10),rgba(255,255,255,0.015))] p-6"
                      : "flex h-full flex-col justify-between rounded-2xl border border-line bg-white/[0.015] p-5 transition-colors hover:border-line-strong hover:bg-white/[0.03]"
                  }
                >
                  <div>
                    {lead ? (
                      <div className="mb-4 flex gap-0.5 text-accent">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star key={s} className="size-3.5 fill-current" />
                        ))}
                      </div>
                    ) : null}
                    <blockquote
                      className={
                        lead
                          ? "text-[15.5px] leading-[1.55] tracking-[-0.01em] text-white/90"
                          : "text-[13.5px] leading-relaxed text-white/75"
                      }
                    >
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption
                    className={
                      lead
                        ? "mt-6 flex items-center gap-3 border-t border-line pt-5"
                        : "mt-5 flex items-center gap-2.5"
                    }
                  >
                    <span
                      className={
                        lead
                          ? "grid size-9 place-items-center rounded-full bg-white/10 text-[12px] font-medium"
                          : "grid size-7 place-items-center rounded-full bg-white/[0.07] text-[10.5px] text-white/60"
                      }
                    >
                      {t.name.charAt(0)}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={
                          lead
                            ? "block truncate text-[13px]"
                            : "block truncate text-[11.5px] text-white/80"
                        }
                      >
                        {t.name}
                      </span>
                      <span
                        className={
                          lead
                            ? "block truncate text-[11.5px] text-dim"
                            : "block truncate text-[10.5px] text-dim"
                        }
                      >
                        {t.role}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
