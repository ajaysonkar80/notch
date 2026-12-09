import { Plus } from "@/components/ui/icons";
import { site } from "@/config/site";
import { Container, SectionHeading } from "@/components/ui/primitives";

export function Faq() {
  return (
    <section id="faq" className="border-t border-line py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Before you install"
              title="The questions people ask first."
              sub="Still unsure? Write to hello@notch.app and a human answers, usually the same day."
            />
          </div>

          <div className="divide-y divide-line border-y border-line">
            {site.faqs.map((f, i) => (
              <details key={f.q} className="group" open={i === 0}>
                <summary className="flex items-start justify-between gap-6 py-5 text-[14.5px] font-medium tracking-[-0.01em] transition-colors hover:text-white">
                  {f.q}
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-open:rotate-45 group-open:border-accent/40 group-open:text-accent">
                    <Plus className="size-3" strokeWidth={2} />
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-5 pr-8 text-[13.5px] leading-relaxed text-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
