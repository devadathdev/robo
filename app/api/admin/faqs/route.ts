import { revalidatePath } from "next/cache";
import { ok, fail } from "@/lib/api-response";
import { getVerifiedAdmin } from "@/lib/auth";
import { createFaqSchema } from "@/lib/validation";
import { createFaq, listAllFaqs } from "@/services/faq.service";

export async function GET() {
  const authResult = await getVerifiedAdmin("faqs:manage");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  try {
    const faqs = await listAllFaqs();
    return ok(faqs, "FAQs retrieved successfully");
  } catch (error) {
    console.error("GET /api/admin/faqs error:", error);
    return fail("INTERNAL_ERROR", "Unable to retrieve FAQs", 500);
  }
}

export async function POST(request: Request) {
  const authResult = await getVerifiedAdmin("faqs:manage");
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

  const parsed = createFaqSchema.safeParse(body);
  if (!parsed.success) {
    return fail(
      "VALIDATION_ERROR",
      "Invalid FAQ payload",
      400,
      parsed.error.flatten().fieldErrors
    );
  }

  try {
    const faq = await createFaq(parsed.data);
    revalidatePath("/faq");
    revalidatePath("/products");
    return ok(faq, "FAQ created successfully", 201);
  } catch (error) {
    console.error("POST /api/admin/faqs error:", error);
    return fail("INTERNAL_ERROR", "Unable to create FAQ", 500);
  }
}
