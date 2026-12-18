import { ok, fail } from "@/lib/api-response";
import { getPublishedProductBySlug } from "@/services/product.service";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const product = await getPublishedProductBySlug(slug);

    if (!product) {
      return fail("NOT_FOUND", "Product not found", 404);
    }

    return ok(product, "Product retrieved successfully");
  } catch (error) {
    console.error("GET /api/products/[slug] error:", error);
    return fail("INTERNAL_ERROR", "Unable to retrieve product", 500);
  }
}
