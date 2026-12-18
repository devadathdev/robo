import { redirect } from "next/navigation";
import { getVerifiedAdmin } from "@/lib/auth";
import { listAllFaqs } from "@/services/faq.service";
import { FaqManager } from "@/components/admin/FaqManager";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  const authResult = await getVerifiedAdmin("faqs:manage");
  if (!authResult.ok) {
    redirect("/admin/dashboard");
  }

  const faqs = await listAllFaqs();
  return <FaqManager initialFaqs={faqs} />;
}
