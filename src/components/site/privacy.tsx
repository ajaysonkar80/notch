import { Check, Lock } from "@/components/ui/icons";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

const claims = [
  "Clipboard history lives in memory only — it is never written to disk and is gone when the app closes.",
  "Notes, shelf paths and settings are plain files in %AppData%\\NotchBar on your PC.",
  "Weather is the only feature that goes online. Open-Meteo, no key and no account.",
  "Settings → Privacy → Network off blocks every request the app can make.",
  "No account, no sync service, no telemetry, no crash pings in the build.",
];

const stats = [
  { k: "0", v: "accounts", s: "Nothing to sign up for" },
  { k: "1", v: "online feature", s: "Weather — and it can be switched off" },
  { k: "<1%", v: "idle CPU", s: "Nothing samples while it is closed" },
];

export function Privacy() {
  return (
    <section id="privacy" className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[26px] border border-line bg-[#08090c]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -left-20 bottom-[-160px] h-[360px] w-[560px] rounded-full bg-[radial-gradient(ellipse,rgba(142,243,211,0.10),transparent_65%)] blur-2xl" />
            <div className="absolute inset-0 grid-lines opacity-30 [mask-image:radial-gradient(70%_70%_at_20%_0%,#000,transparent)]" />
          </div>

          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:p-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <Lock className="size-3 text-accent" />
                Local by default
              </span>

              <h2 className="mt-6 text-balance text-[clamp(1.9rem,3.8vw,3rem)] font-medium leading-[1.04] tracking-[-0.035em]">
                Your data stays on{" "}
                <em className="font-display italic">your PC</em>.
              </h2>

              <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-muted">
                The clipboard never touches the disk. Notes and shelf paths stay
                in a folder in your user profile. The only thing that leaves the
                machine is the weather request you can turn off.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-7">
                {stats.map((s) => (
                  <div key={s.k}>
                    <p className="text-[clamp(1.4rem,3vw,1.9rem)] font-medium tracking-[-0.03em]">
                      {s.k}
                    </p>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent/90">
                      {s.v}
                    </p>
                    <p className="mt-1.5 text-[11px] leading-snug text-dim">
                      {s.s}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Reveal className="flex flex-col justify-center gap-3">
              {claims.map((c) => (
                <div
                  key={c}
                  className="flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] p-3.5"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/12 text-accent">
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                  <p className="text-[13px] leading-relaxed text-white/70">{c}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
