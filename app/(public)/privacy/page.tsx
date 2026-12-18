import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How RoboBuddy collects, stores, accesses, and protects enquiry information submitted on this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl space-y-8">
          <SectionHeading
            eyebrow="Privacy & Data Protection"
            title="Privacy Policy"
            subtitle="RoboBuddy collects only the minimum information required to respond accurately to your product, business, or educational enquiry."
          />

          <section className="space-y-3 rounded-2xl border border-brand-border bg-white p-6">
            <h2 className="text-xl font-bold text-brand-ink">
              1. What Information We Collect
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted">
              When you submit an enquiry through our Contact page, we collect
              your full name, email address, optional phone number, enquiry
              category, optional product edition of interest, message, and
              confirmation of your privacy consent. We do not collect payment
              information or unnecessary personal tracking profiles.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-brand-border bg-white p-6">
            <h2 className="text-xl font-bold text-brand-ink">
              2. Why We Collect It
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted">
              Your details are used solely to acknowledge your enquiry, route it
              to the relevant RoboBuddy team (personal, family/kids, workplace,
              education, or partnerships), and follow up regarding demonstrations
              or roadmap updates you requested.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-brand-border bg-white p-6">
            <h2 className="text-xl font-bold text-brand-ink">
              3. How Data Is Stored &amp; Protected
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted">
              Enquiry records are stored in an access-controlled PostgreSQL
              database. Public traffic is encrypted over HTTPS, public forms
              enforce server-side input validation and rate limiting, and
              administrative views are protected behind authenticated,
              role-restricted access.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-brand-border bg-white p-6">
            <h2 className="text-xl font-bold text-brand-ink">
              4. Who Can Access Your Information
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted">
              Only authorised RoboBuddy team members with verified
              administrative credentials can view and update enquiry records. We
              do not sell or rent contact details to third parties. Transactional
              notification emails are sent via configured email infrastructure
              strictly for enquiry confirmation and internal alerting.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-brand-border bg-white p-6">
            <h2 className="text-xl font-bold text-brand-ink">
              5. Requesting Deletion or Correction
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted">
              You may request access to, correction of, or deletion of your
              submitted enquiry data at any time by emailing{" "}
              <span className="font-semibold text-brand-ink">
                hello@robobuddy.in
              </span>{" "}
              and referencing your enquiry code or email address.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
