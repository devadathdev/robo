import Link from "next/link";
import { CheckCircle2, Info, Users, Sparkles, ArrowRight } from "lucide-react";
import { PRODUCT_STATUS_META } from "@/lib/permissions";
import { ProductStatusBadge } from "@/components/ui/StatusBadge";
import type { FAQDTO, ProductDTO } from "@/types";

export function DevelopmentStatus({ product }: { product: ProductDTO }) {
  const meta = PRODUCT_STATUS_META[product.status];

  return (
    <section className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-brand-ink">
          <Info className="h-4 w-4 text-brand-teal" aria-hidden="true" />
          Current Development Status
        </div>
        <ProductStatusBadge status={product.status} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-brand-muted">
        {meta.description} Features marked as proposed represent planned or
        in-progress product direction rather than final commercial hardware
        guarantees.
      </p>
    </section>
  );
}

export function ProductFeatures({ product }: { product: ProductDTO }) {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold text-brand-ink sm:text-3xl">
        Capabilities &amp; Roadmap Focus
      </h2>
      <p className="mt-2 text-sm text-brand-muted">
        Core capabilities designed for {product.name}.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {product.features.map((feat, idx) => (
          <div
            key={feat.id ?? `feat-${idx}`}
            className="rounded-2xl border border-brand-border bg-white p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal"
                aria-hidden="true"
              />
              <span className="rounded-full bg-brand-bg px-2.5 py-0.5 text-[11px] font-semibold text-brand-muted">
                {feat.isProposed ? "Proposed / Roadmap" : "Prototype Verified"}
              </span>
            </div>
            <h3 className="mt-3 text-base font-bold text-brand-ink">
              {feat.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
              {feat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductSpecifications({ product }: { product: ProductDTO }) {
  const specs = product.specifications ?? [];
  if (specs.length === 0) return null;

  return (
    <section className="py-8">
      <h2 className="text-2xl font-bold text-brand-ink">
        Specifications &amp; Stage Details
      </h2>
      <div className="mt-5 overflow-hidden rounded-2xl border border-brand-border bg-white">
        <dl className="divide-y divide-brand-border">
          {specs.map((spec, idx) => (
            <div
              key={`${spec.label}-${idx}`}
              className="grid gap-2 px-6 py-4 sm:grid-cols-3 sm:items-center"
            >
              <dt className="text-sm font-semibold text-brand-ink">
                {spec.label}
              </dt>
              <dd className="text-sm text-brand-muted sm:col-span-2 flex flex-wrap items-center justify-between gap-2">
                <span>{spec.value}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    spec.verified
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {spec.verified ? "Current Status" : "Preliminary Target"}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ProductUseCases({ product }: { product: ProductDTO }) {
  const intended = product.intendedUsers ?? [];
  const useCases = product.useCases ?? [];
  if (intended.length === 0 && useCases.length === 0) return null;

  return (
    <section className="py-10">
      <div className="grid gap-6 md:grid-cols-2">
        {intended.length > 0 ? (
          <div className="rounded-2xl border border-brand-border bg-white p-6">
            <div className="flex items-center gap-2 text-brand-teal">
              <Users className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl font-bold text-brand-ink">
                Intended Users
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-muted">
              {intended.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {useCases.length > 0 ? (
          <div className="rounded-2xl border border-brand-border bg-white p-6">
            <div className="flex items-center gap-2 text-brand-teal">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl font-bold text-brand-ink">
                Example Use Cases
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-muted">
              {useCases.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-mint" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function ProductFAQ({ faqs }: { faqs: FAQDTO[] }) {
  if (faqs.length === 0) return null;

  return (
    <section className="py-10">
      <h2 className="text-2xl font-bold text-brand-ink">
        Frequently Asked Questions
      </h2>
      <div className="mt-5 space-y-3">
        {faqs.slice(0, 4).map((faq) => (
          <details
            key={faq.id}
            className="group rounded-2xl border border-brand-border bg-white p-5"
          >
            <summary className="cursor-pointer list-none font-semibold text-brand-ink flex items-center justify-between gap-4">
              <span>{faq.question}</span>
              <span className="text-brand-teal transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ProductEnquiryCTA({ product }: { product: ProductDTO }) {
  return (
    <section className="mt-6 rounded-3xl bg-brand-navy-deep p-8 text-white sm:p-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold">
            Interested in {product.name}?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Pricing and commercial release schedules are shared directly upon
            enquiry. Reach out for prototype briefings, institutional demos, or
            customisation discussions.
          </p>
        </div>
        <Link
          href={`/contact?product=${encodeURIComponent(product.slug)}`}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-mint px-6 py-3.5 text-sm font-bold text-brand-navy-deep transition hover:brightness-95"
        >
          Enquire About {product.name}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
