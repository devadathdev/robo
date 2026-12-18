import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { getPublishedProducts } from "@/services/product.service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore all RoboBuddy editions: Personal, Kids, Work, and Edu — with transparent development status and capabilities.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const products = await getPublishedProducts();

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-brand-border pb-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="RoboBuddy Lineup"
            title="Intelligent companions for every environment"
            subtitle="Explore our four product editions. Each card clearly notes its current development stage—from Concept and In Development to Prototype."
          />
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-brand-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-teal-dark"
          >
            Request a Product Briefing
          </Link>
        </div>

        <div className="mt-10 rounded-2xl border border-brand-border bg-white px-5 py-4 text-xs leading-relaxed text-brand-muted">
          <strong className="font-semibold text-brand-ink">
            Development Transparency:
          </strong>{" "}
          Capabilities listed for Concept, In Development, and Prototype
          editions represent planned or actively tested functionality rather
          than finished commercial specifications.
        </div>

        <ProductCatalogue products={products} />
      </Container>
    </div>
  );
}
