import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TECHNOLOGY_PILLARS } from "@/content/static-content";
import type { HomepageHighlightsData } from "@/types";

export function TechnologySection({
  highlights,
}: {
  highlights: HomepageHighlightsData;
}) {
  const previewPillars = TECHNOLOGY_PILLARS.slice(0, 3);

  return (
    <section className="bg-brand-navy-deep py-20 text-white">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Engineering Foundation"
            title={highlights.technologyHeadline}
            subtitle={highlights.technologySubtitle}
            dark
          />
          <Link
            href="/technology"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-brand-mint/40 bg-brand-mint/10 px-5 py-2.5 text-sm font-semibold text-brand-mint transition hover:bg-brand-mint/20"
          >
            Explore Technology Stack
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {previewPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-white/10 bg-brand-navy p-6"
            >
              <span className="inline-block rounded-full bg-brand-cyan/15 px-3 py-1 text-xs font-semibold text-brand-cyan">
                {pillar.status}
              </span>
              <h3 className="mt-4 text-xl font-bold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {pillar.summary}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
