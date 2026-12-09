import Link from "next/link";
import { ArrowLeft } from "@/components/ui/icons";
import { Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
        404
      </p>
      <h1 className="mt-4 text-[clamp(2rem,5vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.04em]">
        This strip of screen is empty.
      </h1>
      <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-muted">
        The page you were after does not exist. The island, however, is exactly
        where you left it.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-[14px] font-medium text-ink"
      >
        <ArrowLeft className="size-4" />
        Back to the island
      </Link>
    </Container>
  );
}
