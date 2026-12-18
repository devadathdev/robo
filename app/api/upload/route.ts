import { ok, fail } from "@/lib/api-response";
import { getVerifiedAdmin } from "@/lib/auth";
import { uploadProductMedia } from "@/lib/cloudinary";

export async function POST(request: Request) {
  const authResult = await getVerifiedAdmin("products:manage");
  if (!authResult.ok) {
    return fail(
      authResult.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN",
      authResult.message,
      authResult.status
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return fail("MISSING_FILE", "Please attach an image file to upload.", 400);
    }

    const uploaded = await uploadProductMedia(file);
    return ok(uploaded, "Image uploaded successfully", 201);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Image upload failed";
    return fail("UPLOAD_ERROR", message, 400);
  }
}
