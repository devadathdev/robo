import { redirect } from "next/navigation";
import { getVerifiedAdmin } from "@/lib/auth";
import { listEnquiries } from "@/services/enquiry.service";
import {
  EnquiryManager,
  type AdminEnquiryListItem,
} from "@/components/admin/EnquiryManager";
import type { EnquiryCategoryValue, EnquiryStatusValue } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const authResult = await getVerifiedAdmin("enquiries:view");
  if (!authResult.ok) {
    redirect("/admin/dashboard");
  }

  const rows = await listEnquiries();
  const initialEnquiries: AdminEnquiryListItem[] = rows.map((row) => ({
    id: row.id,
    referenceCode: row.referenceCode,
    name: row.name,
    email: row.email,
    phone: row.phone,
    category: row.category as EnquiryCategoryValue,
    message: row.message,
    status: row.status as EnquiryStatusValue,
    createdAt: row.createdAt.toISOString(),
    product: row.product,
  }));

  return <EnquiryManager initialEnquiries={initialEnquiries} />;
}
