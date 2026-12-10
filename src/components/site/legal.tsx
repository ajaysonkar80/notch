import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { site } from "@/config/site";

export type LegalSection = {
  id?: string;
  heading: string;
  body: ReactNode;
};

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="pb-24 pt-16 sm:pt-24">
      <Container className="max-w-[760px]">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-6 text-[clamp(2rem,4.6vw,3rem)] font-medium leading-[1.05] tracking-[-0.035em]">
          {title}
        </h1>
        <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">
          Last updated {updated}
        </p>

        <p className="mt-8 text-[15px] leading-relaxed text-muted">{intro}</p>

        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.heading} id={s.id} className="scroll-mt-28">
              <h2 className="text-[18px] font-medium tracking-[-0.02em]">
                {s.heading}
              </h2>
              <div className="mt-3 space-y-3 text-[13.5px] leading-relaxed text-muted [&_a]:text-white/75 [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-4 [&_li]:list-disc [&_strong]:font-medium [&_strong]:text-white/85">
                {s.body}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-14 border-t border-line pt-6 text-[12px] text-dim">
          Questions about this page? Write to{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-white/70 underline underline-offset-4"
          >
            {site.email}
          </a>
          .
        </p>
      </Container>
    </div>
  );
}
