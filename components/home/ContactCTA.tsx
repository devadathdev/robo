import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { HomepageHighlightsData } from "@/types";

export function ContactCTA({
  highlights,
}: {
  highlights: HomepageHighlightsData;
}) {
  return (
    <section className="pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-teal to-brand-navy-deep px-6 py-12 text-white shadow-soft sm:px-12 sm:py-16">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {highlights.ctaHeadline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              {highlights.ctaSubtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-mint px-6 py-3 text-sm font-bold text-brand-navy-deep transition hover:brightness-95"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Read FAQs
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
