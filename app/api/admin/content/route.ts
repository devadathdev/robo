import { ok, fail } from "@/lib/api-response";
import { getVerifiedAdmin } from "@/lib/auth";
import { listAllSiteContent } from "@/services/content.service";

export async function GET() {
  const authResult = await getVerifiedAdmin("content:manage");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  try {
    const items = await listAllSiteContent();
    return ok(items, "Site content retrieved successfully");
  } catch (error) {
    console.error("GET /api/admin/content error:", error);
    return fail("INTERNAL_ERROR", "Unable to retrieve site content", 500);
  }
}
