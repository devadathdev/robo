import { Mic, Shield, Cpu, Layers } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomepageHighlightsData } from "@/types";

const PLATFORM_FEATURES = [
  {
    icon: Mic,
    title: "Voice-First Companion UX",
    description:
      "Designed for natural spoken conversations, quick reminders, and hands-free daily interaction.",
  },
  {
    icon: Shield,
    title: "Privacy & Safety by Design",
    description:
      "Built around minimal data collection, parent-managed boundaries for Kids, and transparent controls.",
  },
  {
    icon: Cpu,
    title: "Modular AI & Sensor Stack",
    description:
      "Combines conversational intelligence with local perception so responses feel timely and context-aware.",
  },
  {
    icon: Layers,
    title: "Built to Scale Across Contexts",
    description:
      "One shared software platform adaptable across home, family learning, workplace, and classroom labs.",
  },
];

export function FeatureSection({
  highlights,
}: {
  highlights: HomepageHighlightsData;
}) {
  return (
    <section className="border-y border-brand-border bg-white py-20">
      <Container>
        <SectionHeading
          eyebrow="Platform Capabilities"
          title={highlights.featuresHeadline}
          subtitle={highlights.featuresSubtitle}
          align="center"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORM_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-brand-border bg-brand-bg p-6 transition hover:-translate-y-0.5 hover:border-brand-teal/40 hover:shadow-soft"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
