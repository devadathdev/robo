import { ok, fail } from "@/lib/api-response";
import { getVerifiedAdmin } from "@/lib/auth";
import {
  enquiryCategorySchema,
  enquiryStatusSchema,
} from "@/lib/validation";
import { listEnquiries } from "@/services/enquiry.service";

export async function GET(request: Request) {
  const authResult = await getVerifiedAdmin("enquiries:view");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  try {
    const url = new URL(request.url);
    const rawStatus = url.searchParams.get("status");
    const rawCategory = url.searchParams.get("category");
    const search = url.searchParams.get("search") ?? undefined;

    const status = rawStatus
      ? enquiryStatusSchema.safeParse(rawStatus).data
      : undefined;
    const category = rawCategory
      ? enquiryCategorySchema.safeParse(rawCategory).data
      : undefined;

    const enquiries = await listEnquiries({ status, category, search });
    return ok(enquiries, "Enquiries retrieved successfully");
  } catch (error) {
    console.error("GET /api/admin/enquiries error:", error);
    return fail("INTERNAL_ERROR", "Unable to retrieve enquiries", 500);
  }
}
