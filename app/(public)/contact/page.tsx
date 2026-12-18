import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { getPublicSiteContent } from "@/services/content.service";
import { getPublishedProducts } from "@/services/product.service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Enquiries",
  description:
    "Submit a product, business, educational institution, or partnership enquiry to the RoboBuddy team.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage(props: {
  searchParams: Promise<{ product?: string }>;
}) {
  const [{ product: initialProductSlug }, products, { contactInfo }] =
    await Promise.all([
      props.searchParams,
      getPublishedProducts(),
      getPublicSiteContent(),
    ]);

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Contact RoboBuddy"
          title="Send us an enquiry"
          subtitle="Whether you are exploring RoboBuddy for home, requesting a school demonstration, or discussing workplace pilots, our team is ready to help."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
            <EnquiryForm
              products={products}
              initialProductSlug={initialProductSlug ?? ""}
            />
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-brand-ink">
                Direct Contact Details
              </h2>
              <p className="mt-2 text-sm text-brand-muted">
                {contactInfo.responseNote}
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-brand-ink">Email</dt>
                    <dd className="text-brand-muted">{contactInfo.email}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-brand-ink">Phone</dt>
                    <dd className="text-brand-muted">{contactInfo.phone}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-brand-ink">Location</dt>
                    <dd className="text-brand-muted">{contactInfo.location}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-brand-ink">Hours</dt>
                    <dd className="text-brand-muted">{contactInfo.hours}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl bg-brand-navy-deep p-6 text-white">
              <h3 className="text-base font-bold">
                Institutional &amp; Business Enquiries
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Schools, colleges, and enterprise teams can request prototype
                demonstrations or discuss customisation scopes directly via the
                form.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
