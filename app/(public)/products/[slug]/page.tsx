import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProductStatusBadge } from "@/components/ui/StatusBadge";
import { ProductGallery } from "@/components/products/ProductGallery";
import {
  DevelopmentStatus,
  ProductEnquiryCTA,
  ProductFAQ,
  ProductFeatures,
  ProductSpecifications,
  ProductUseCases,
} from "@/components/products/ProductDetailSections";
import { getPublishedFaqs } from "@/services/faq.service";
import { getPublishedProductBySlug } from "@/services/product.service";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const product = await getPublishedProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | RoboBuddy`,
      description: product.shortDescription,
    },
  };
}

export default async function ProductDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const [product, faqs] = await Promise.all([
    getPublishedProductBySlug(slug),
    getPublishedFaqs(),
  ]);

  if (!product) {
    notFound();
  }

  // Structured data strictly without fabricated price, availability, or ratings (TDD 12.3)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: "RoboBuddy",
    },
  };

  return (
    <div className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Container>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted transition hover:text-brand-teal"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Editions
        </Link>

        {/* ProductHero */}
        <div className="mt-6 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProductGallery
              productName={product.name}
              primaryImage={product.imageUrl}
              gallery={product.gallery}
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-teal">
                {product.category}
              </span>
              <ProductStatusBadge status={product.status} />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <p className="text-lg leading-relaxed text-brand-ink/90">
              {product.shortDescription}
            </p>

            <p className="text-sm leading-relaxed text-brand-muted">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/contact?product=${encodeURIComponent(product.slug)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-teal-dark"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/technology"
                className="inline-flex items-center rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-ink transition hover:border-brand-teal"
              >
                Explore Technology
              </Link>
            </div>

            <DevelopmentStatus product={product} />
          </div>
        </div>

        <ProductFeatures product={product} />
        <ProductSpecifications product={product} />
        <ProductUseCases product={product} />
        <ProductFAQ faqs={faqs} />
        <ProductEnquiryCTA product={product} />
      </Container>
    </div>
  );
}
