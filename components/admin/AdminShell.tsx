"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Bot,
  Inbox,
  HelpCircle,
  FileText,
  LogOut,
  ExternalLink,
} from "lucide-react";
import type { AdminRoleValue } from "@/types";
import { hasPermission, type AdminPermission } from "@/lib/permissions";

interface AdminShellProps {
  admin: {
    name: string;
    email: string;
    role: AdminRoleValue;
  };
  children: React.ReactNode;
}

const ADMIN_NAV: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  permission?: AdminPermission;
}[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    href: "/admin/products",
    label: "Products",
    icon: Bot,
    permission: "products:manage",
  },
  {
    href: "/admin/enquiries",
    label: "Enquiries",
    icon: Inbox,
    permission: "enquiries:view",
  },
  {
    href: "/admin/faqs",
    label: "FAQs",
    icon: HelpCircle,
    permission: "faqs:manage",
  },
  {
    href: "/admin/content",
    label: "Site Content",
    icon: FileText,
    permission: "content:manage",
  },
];

export function AdminShell({ admin, children }: AdminShellProps) {
  const pathname = usePathname();
  const visibleItems = ADMIN_NAV.filter(
    (item) => !item.permission || hasPermission(admin.role, item.permission)
  );

  return (
    <div className="min-h-screen bg-brand-bg lg:flex">
      <aside className="border-b border-white/10 bg-brand-navy-deep text-white lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-4 lg:border-b lg:border-white/10">
          <Link href="/admin/dashboard" className="flex items-center gap-2.5">
            <Image
              src="/logos/robobuddy-mark.svg"
              alt="RoboBuddy"
              width={28}
              height={28}
            />
            <div>
              <span className="block font-display text-base font-bold">
                RoboBuddy
              </span>
              <span className="block text-[11px] text-brand-mint">
                Admin Console
              </span>
            </div>
          </Link>
        </div>

        <nav
          aria-label="Admin navigation"
          className="flex flex-wrap gap-1 px-3 py-3 lg:flex-col"
        >
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-brand-mint text-brand-navy-deep font-semibold"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden border-t border-white/10 p-4 lg:mt-auto lg:block">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            View Public Website
          </Link>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border bg-white px-6 py-4">
          <div>
            <p className="text-sm font-semibold text-brand-ink">{admin.name}</p>
            <p className="text-xs text-brand-muted">
              {admin.email} &middot;{" "}
              <span className="font-semibold text-brand-teal">{admin.role}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-lg border border-brand-border px-3 py-1.5 text-xs font-semibold text-brand-ink hover:border-brand-teal lg:hidden"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-3.5 py-2 text-xs font-semibold text-brand-ink transition hover:border-red-300 hover:text-red-700"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
