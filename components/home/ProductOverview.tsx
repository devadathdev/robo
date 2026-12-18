import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import type { ProductDTO } from "@/types";

export function ProductOverview({ products }: { products: ProductDTO[] }) {
  return (
    <section className="py-20" id="editions">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Product Ecosystem"
            title="Four specialised RoboBuddy editions"
            subtitle="Each edition builds on one shared robotics and AI foundation while clearly showing its current development stage."
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
