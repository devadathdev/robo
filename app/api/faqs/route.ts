import { ok, fail } from "@/lib/api-response";
import { getPublishedFaqs } from "@/services/faq.service";

export async function GET() {
  try {
    const faqs = await getPublishedFaqs();
    return ok(faqs, "FAQs retrieved successfully");
  } catch (error) {
    console.error("GET /api/faqs error:", error);
    return fail("INTERNAL_ERROR", "Unable to retrieve FAQs", 500);
  }
}
