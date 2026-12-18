import { headers } from "next/headers";
import { ok, fail } from "@/lib/api-response";
import { isDatabaseConfigured } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { createEnquirySchema } from "@/lib/validation";
import { createEnquiry } from "@/services/enquiry.service";

function extractClientIp(headerList: Headers): string {
  const forwarded = headerList.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return headerList.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  try {
    const headerList = await headers();
    const clientIp = extractClientIp(headerList);
    const rate = await checkRateLimit(`enquiry:${clientIp}`);

    if (!rate.allowed) {
      return fail(
        "RATE_LIMITED",
        "Too many enquiry submissions. Please wait a few minutes before trying again.",
        429
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return fail("INVALID_JSON", "Request body must be valid JSON", 400);
    }

    const parsed = createEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return fail(
        "VALIDATION_ERROR",
        "Please check the highlighted enquiry fields and try again.",
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    if (!isDatabaseConfigured()) {
      return fail(
        "SERVICE_UNAVAILABLE",
        "Enquiry storage is not configured on this server. Please email hello@robobuddy.in directly.",
        503
      );
    }

    const result = await createEnquiry(parsed.data);

    return ok(
      {
        id: result.enquiry.id,
        referenceCode: result.enquiry.referenceCode,
        status: result.enquiry.status,
        notifications: result.notifications,
      },
      "Your enquiry has been received and recorded.",
      201
    );
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_PRODUCT") {
      return fail(
        "INVALID_PRODUCT",
        "The selected product edition could not be verified.",
        400
      );
    }
    console.error("POST /api/enquiries error:", error);
    return fail(
      "SUBMISSION_FAILED",
      "We could not record your enquiry right now. Please try again later or email hello@robobuddy.in.",
      500
    );
  }
}
