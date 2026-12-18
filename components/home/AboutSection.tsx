import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { AboutContentData } from "@/types";

export function AboutSection({ about }: { about: AboutContentData }) {
  return (
    <section className="py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About RoboBuddy"
              title={about.headline}
              subtitle={about.summary}
            />
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal hover:underline"
              >
                Read our mission &amp; product philosophy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-teal">
                Mission
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink">
                {about.mission}
              </p>
            </div>
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-teal">
                Product Philosophy
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink">
                {about.philosophy}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
