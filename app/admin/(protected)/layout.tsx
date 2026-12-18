import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getVerifiedAdmin } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const authResult = await getVerifiedAdmin();
  if (!authResult.ok) {
    redirect("/admin/login");
  }

  return <AdminShell admin={authResult.admin}>{children}</AdminShell>;
}
