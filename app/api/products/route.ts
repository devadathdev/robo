import { ok, fail } from "@/lib/api-response";
import { getPublishedProducts } from "@/services/product.service";

export async function GET() {
  try {
    const products = await getPublishedProducts();
    return ok(products, "Products retrieved successfully");
  } catch (error) {
    console.error("GET /api/products error:", error);
    return fail("INTERNAL_ERROR", "Unable to retrieve products", 500);
  }
}
