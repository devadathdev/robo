import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublicSiteContent } from "@/services/content.service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about RoboBuddy's mission, vision, product philosophy, and human-centred robotics approach in India.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const { about } = await getPublicSiteContent();

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="About RoboBuddy"
            title={about.headline}
            subtitle={about.summary}
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-teal">
              Our Vision
            </p>
            <h2 className="mt-2 text-2xl font-bold text-brand-ink">
              &ldquo;{about.vision}&rdquo;
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted">
              We build one cohesive intelligence platform that adapts gracefully
              across homes, children&apos;s learning spaces, modern offices, and
              STEM institutions.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-teal">
              Our Mission
            </p>
            <p className="mt-2 text-lg font-semibold leading-relaxed text-brand-ink">
              {about.mission}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-teal">
              Product Philosophy
            </p>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              {about.philosophy}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-teal">
              Development Approach
            </p>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              {about.approach}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-border bg-white p-7">
          <div>
            <h2 className="text-xl font-bold text-brand-ink">
              Want to follow our journey or explore partnerships?
            </h2>
            <p className="mt-1 text-sm text-brand-muted">
              Reach out to our team in India to discuss demonstrations,
              educational labs, or collaborations.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-teal-dark"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
