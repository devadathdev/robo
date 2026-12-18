import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ok, fail } from "@/lib/api-response";
import { getVerifiedAdmin } from "@/lib/auth";
import { siteContentByKeySchema } from "@/lib/validation";
import { upsertSiteContent } from "@/services/content.service";

const payloadWrapperSchema = z.object({
  title: z.string().trim().max(120).nullable().optional(),
  content: z.record(z.unknown()),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ key: string }> }
) {
  const authResult = await getVerifiedAdmin("content:manage");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  const { key } = await context.params;
  if (!(key in siteContentByKeySchema)) {
    return fail(
      "INVALID_CONTENT_KEY",
      `Unsupported site content key: ${key}`,
      400
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail("INVALID_JSON", "Request body must be valid JSON", 400);
  }

  const wrapper = payloadWrapperSchema.safeParse(body);
  if (!wrapper.success) {
    return fail("VALIDATION_ERROR", "Invalid content envelope", 400);
  }

  const schema =
    siteContentByKeySchema[key as keyof typeof siteContentByKeySchema];
  const parsedContent = schema.safeParse(wrapper.data.content);
  if (!parsedContent.success) {
    return fail(
      "VALIDATION_ERROR",
      "Invalid structured content fields",
      400,
      parsedContent.error.flatten().fieldErrors
    );
  }

  try {
    const updated = await upsertSiteContent(
      key,
      wrapper.data.title ?? null,
      parsedContent.data as Record<string, unknown>
    );
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    return ok(updated, "Site content updated successfully");
  } catch (error) {
    console.error("PATCH /api/admin/content/[key] error:", error);
    return fail("INTERNAL_ERROR", "Unable to update site content", 500);
  }
}
