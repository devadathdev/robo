import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublishedFaqs } from "@/services/faq.service";
import { FaqExplorer } from "@/components/faq/FaqExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about RoboBuddy editions, development status, demonstrations, and enquiries.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const faqs = await getPublishedFaqs();

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            subtitle="Everything you need to know about RoboBuddy editions, development stages, and how to connect with our team."
          />

          <FaqExplorer faqs={faqs} />

          <div className="mt-12 rounded-2xl border border-brand-border bg-white p-6">
            <h2 className="text-lg font-bold text-brand-ink">
              Still have a question?
            </h2>
            <p className="mt-1 text-sm text-brand-muted">
              Send your question through our enquiry form and our team will
              respond directly.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-teal-dark"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
