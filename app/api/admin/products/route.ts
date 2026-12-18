import { revalidatePath } from "next/cache";
import { ok, fail } from "@/lib/api-response";
import { getVerifiedAdmin } from "@/lib/auth";
import { createProductSchema } from "@/lib/validation";
import { createProduct, listAllProducts } from "@/services/product.service";

export async function GET() {
  const authResult = await getVerifiedAdmin("products:manage");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  try {
    const products = await listAllProducts();
    return ok(products, "Products retrieved successfully");
  } catch (error) {
    console.error("GET /api/admin/products error:", error);
    return fail("INTERNAL_ERROR", "Unable to retrieve products", 500);
  }
}

export async function POST(request: Request) {
  const authResult = await getVerifiedAdmin("products:manage");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail("INVALID_JSON", "Request body must be valid JSON", 400);
  }

  const parsed = createProductSchema.safeParse(body);
  if (!parsed.success) {
    return fail(
      "VALIDATION_ERROR",
      "Invalid product data",
      400,
      parsed.error.flatten().fieldErrors
    );
  }

  try {
    const product = await createProduct(parsed.data);
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${product.slug}`);
    return ok(product, "Product created successfully", 201);
  } catch (error) {
    console.error("POST /api/admin/products error:", error);
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "P2002"
    ) {
      return fail(
        "DUPLICATE_SLUG",
        "A product with this slug already exists.",
        409
      );
    }
    return fail("INTERNAL_ERROR", "Unable to create product", 500);
  }
}
