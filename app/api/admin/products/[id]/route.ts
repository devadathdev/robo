import { revalidatePath } from "next/cache";
import { ok, fail } from "@/lib/api-response";
import { getVerifiedAdmin } from "@/lib/auth";
import { updateProductSchema } from "@/lib/validation";
import {
  deleteOrArchiveProduct,
  updateProduct,
} from "@/services/product.service";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await getVerifiedAdmin("products:manage");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail("INVALID_JSON", "Request body must be valid JSON", 400);
  }

  const parsed = updateProductSchema.safeParse(body);
  if (!parsed.success) {
    return fail(
      "VALIDATION_ERROR",
      "Invalid product update payload",
      400,
      parsed.error.flatten().fieldErrors
    );
  }

  try {
    const product = await updateProduct(id, parsed.data);
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${product.slug}`);
    return ok(product, "Product updated successfully");
  } catch (error) {
    console.error("PATCH /api/admin/products/[id] error:", error);
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "P2025"
    ) {
      return fail("NOT_FOUND", "Product not found", 404);
    }
    return fail("INTERNAL_ERROR", "Unable to update product", 500);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await getVerifiedAdmin("products:manage");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  const { id } = await context.params;

  try {
    const result = await deleteOrArchiveProduct(id);
    revalidatePath("/");
    revalidatePath("/products");
    if (result.action === "archived") {
      return ok(
        result,
        "Product is referenced by enquiries and was unpublished instead of deleted."
      );
    }
    return ok(result, "Product deleted successfully");
  } catch (error) {
    console.error("DELETE /api/admin/products/[id] error:", error);
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "P2025"
    ) {
      return fail("NOT_FOUND", "Product not found", 404);
    }
    return fail("INTERNAL_ERROR", "Unable to delete product", 500);
  }
}
