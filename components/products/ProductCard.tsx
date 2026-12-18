import Link from "next/link";
import { ArrowRight, CheckCircle2, Users, Lightbulb } from "lucide-react";
import { ConceptImage } from "@/components/ui/ConceptImage";
import { ProductStatusBadge } from "@/components/ui/StatusBadge";
import type { ProductDTO } from "@/types";

const SLUG_SVG_FALLBACKS: Record<string, string> = {
  personal: "/images/robobuddy-personal-concept.svg",
  kids: "/images/robobuddy-kids-concept.svg",
  work: "/images/robobuddy-work-concept.svg",
  edu: "/images/robobuddy-edu-concept.svg",
};

export function ProductCard({ product }: { product: ProductDTO }) {
  const topFeatures = product.features.slice(0, 3);
  const fallbackSrc =
    SLUG_SVG_FALLBACKS[product.slug] ?? "/images/robobuddy-personal-concept.svg";
  const imageSrc = product.imageUrl || fallbackSrc;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-teal/40 hover:shadow-soft">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-navy-deep">
        <ConceptImage
          src={imageSrc}
          fallbackSrc={fallbackSrc}
          alt={`${product.name} concept visual`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute bottom-2.5 left-2.5 rounded-full bg-brand-navy-deep/80 px-2.5 py-0.5 text-[11px] font-medium text-brand-mint backdrop-blur-sm">
          Concept Render
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-teal">
            {product.category}
          </span>
          <ProductStatusBadge status={product.status} />
        </div>

        <h3 className="mt-3 text-2xl font-bold text-brand-ink">
          {product.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-brand-muted">
          {product.shortDescription}
        </p>

        {(product.intendedUsers?.length || product.useCases?.length) ? (
          <dl className="mt-4 grid gap-3 rounded-xl bg-brand-bg p-4 text-xs sm:grid-cols-2">
            {product.intendedUsers?.length ? (
              <div>
                <dt className="flex items-center gap-1.5 font-semibold text-brand-teal">
                  <Users className="h-4 w-4" aria-hidden="true" /> Designed for
                </dt>
                <dd className="mt-1 leading-relaxed text-brand-muted">
                  {product.intendedUsers.slice(0, 3).join(" · ")}
                </dd>
              </div>
            ) : null}
            {product.useCases?.length ? (
              <div>
                <dt className="flex items-center gap-1.5 font-semibold text-brand-teal">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" /> Use cases
                </dt>
                <dd className="mt-1 leading-relaxed text-brand-muted">
                  {product.useCases.slice(0, 2).join(" · ")}
                </dd>
              </div>
            ) : null}
          </dl>
        ) : null}

        {topFeatures.length > 0 ? (
          <ul className="mt-5 space-y-2 border-t border-brand-border pt-4">
            {topFeatures.map((feature, idx) => (
              <li
                key={feature.id ?? `${product.slug}-feat-${idx}`}
                className="flex items-start gap-2 text-xs text-brand-ink"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal"
                  aria-hidden="true"
                />
                <span>
                  {feature.title}
                  {feature.isProposed ? (
                    <span className="ml-1 text-brand-muted">(Proposed)</span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3 pt-2">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-teal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-teal-dark"
          >
            Learn More
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={`/contact?product=${encodeURIComponent(product.slug)}`}
            className="inline-flex items-center justify-center rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-ink transition hover:border-brand-teal hover:text-brand-teal"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
}
