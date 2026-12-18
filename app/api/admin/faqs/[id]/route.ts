import { revalidatePath } from "next/cache";
import { ok, fail } from "@/lib/api-response";
import { getVerifiedAdmin } from "@/lib/auth";
import { updateFaqSchema } from "@/lib/validation";
import { deleteFaq, updateFaq } from "@/services/faq.service";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await getVerifiedAdmin("faqs:manage");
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

  const parsed = updateFaqSchema.safeParse(body);
  if (!parsed.success) {
    return fail(
      "VALIDATION_ERROR",
      "Invalid FAQ update payload",
      400,
      parsed.error.flatten().fieldErrors
    );
  }

  try {
    const faq = await updateFaq(id, parsed.data);
    revalidatePath("/faq");
    return ok(faq, "FAQ updated successfully");
  } catch (error) {
    console.error("PATCH /api/admin/faqs/[id] error:", error);
    return fail("INTERNAL_ERROR", "Unable to update FAQ", 500);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await getVerifiedAdmin("faqs:manage");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  const { id } = await context.params;
  try {
    await deleteFaq(id);
    revalidatePath("/faq");
    return ok({ deleted: true }, "FAQ deleted successfully");
  } catch (error) {
    console.error("DELETE /api/admin/faqs/[id] error:", error);
    return fail("INTERNAL_ERROR", "Unable to delete FAQ", 500);
  }
}
