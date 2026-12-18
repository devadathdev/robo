import { ok, fail } from "@/lib/api-response";
import { getVerifiedAdmin } from "@/lib/auth";
import { updateEnquirySchema } from "@/lib/validation";
import { getEnquiryById, updateEnquiry } from "@/services/enquiry.service";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await getVerifiedAdmin("enquiries:view");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  const { id } = await context.params;
  try {
    const enquiry = await getEnquiryById(id);
    if (!enquiry) {
      return fail("NOT_FOUND", "Enquiry not found", 404);
    }
    return ok(enquiry, "Enquiry retrieved successfully");
  } catch (error) {
    console.error("GET /api/admin/enquiries/[id] error:", error);
    return fail("INTERNAL_ERROR", "Unable to retrieve enquiry", 500);
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await getVerifiedAdmin("enquiries:update");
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

  const parsed = updateEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return fail(
      "VALIDATION_ERROR",
      "Invalid enquiry update payload",
      400,
      parsed.error.flatten().fieldErrors
    );
  }

  try {
    const updated = await updateEnquiry(
      id,
      parsed.data,
      authResult.admin.email
    );
    if (!updated) {
      return fail("NOT_FOUND", "Enquiry not found", 404);
    }
    return ok(updated, "Enquiry updated successfully");
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_STATUS_TRANSITION") {
      return fail(
        "INVALID_STATUS_TRANSITION",
        "That status transition is not permitted.",
        400
      );
    }
    console.error("PATCH /api/admin/enquiries/[id] error:", error);
    return fail("INTERNAL_ERROR", "Unable to update enquiry", 500);
  }
}
