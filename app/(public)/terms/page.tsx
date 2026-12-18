import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Website usage terms, product development disclosures, and enquiry terms for RoboBuddy.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl space-y-8">
          <SectionHeading
            eyebrow="Legal Terms"
            title="Terms & Conditions"
            subtitle="Please read these terms governing your use of the RoboBuddy website and enquiry services."
          />

          <section className="space-y-3 rounded-2xl border border-brand-border bg-white p-6">
            <h2 className="text-xl font-bold text-brand-ink">
              1. Informational Purpose &amp; Product Status
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted">
              Information on this website introduces the RoboBuddy companion
              platform and its four editions (Personal, Kids, Work, and Edu).
              Visuals labelled as concept renders and capabilities marked as
              proposed, in development, or prototype represent ongoing product
              engineering and do not constitute binding commercial specifications
              or delivery commitments.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-brand-border bg-white p-6">
            <h2 className="text-xl font-bold text-brand-ink">
              2. Enquiries &amp; Non-Binding Communications
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted">
              Submitting an enquiry or requesting a demonstration does not
              create a purchase contract or commercial obligation. Any pilot,
              institutional collaboration, or commercial agreement will be
              governed by separate written terms.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-brand-border bg-white p-6">
            <h2 className="text-xl font-bold text-brand-ink">
              3. Acceptable Use &amp; Intellectual Property
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted">
              All RoboBuddy branding, copy, concept artwork, and software
              materials displayed on this website remain the property of
              RoboBuddy. You agree not to submit automated spam, probe protected
              administrative endpoints, or misuse website forms.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
