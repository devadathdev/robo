import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TECHNOLOGY_PILLARS } from "@/content/static-content";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Explore RoboBuddy's AI, voice interaction, robotics hardware, edge sensors, connectivity, and modular software architecture.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyPage() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Technology & Engineering"
            title="A modular robotics and AI stack built for real environments"
            subtitle="RoboBuddy combines conversational AI, voice interaction, compact robotics hardware, and privacy-conscious sensing inside one unified software foundation."
          />
          <p className="mt-4 rounded-2xl border border-brand-border bg-white p-4 text-xs leading-relaxed text-brand-muted">
            <strong className="font-semibold text-brand-ink">
              Engineering Note:
            </strong>{" "}
            Sections below describe RoboBuddy&apos;s architecture direction and
            active prototyping modules. Final hardware specifications are
            published only after verification.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {TECHNOLOGY_PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-brand-border bg-white p-7 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-brand-teal/10 px-3 py-1 text-xs font-semibold text-brand-teal">
                  {pillar.status}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-brand-ink">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                {pillar.summary}
              </p>
              <ul className="mt-5 space-y-2 border-t border-brand-border pt-4">
                {pillar.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-brand-ink"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-brand-navy-deep p-8 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold">
                Collaborating on robotics research or institutional labs?
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Connect with our engineering team to discuss educational pilots,
                technology demonstrations, or partner integrations.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-mint px-6 py-3 text-sm font-bold text-brand-navy-deep transition hover:brightness-95"
            >
              Contact Engineering Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
