import { redirect } from "next/navigation";
import { getVerifiedAdmin } from "@/lib/auth";
import { getPublicSiteContent } from "@/services/content.service";
import { ContentManager } from "@/components/admin/ContentManager";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const authResult = await getVerifiedAdmin("content:manage");
  if (!authResult.ok) {
    redirect("/admin/dashboard");
  }

  const content = await getPublicSiteContent();

  return (
    <ContentManager
      initialHero={content.hero}
      initialHighlights={content.highlights}
      initialAbout={content.about}
      initialContactInfo={content.contactInfo}
    />
  );
}
