import Link from "next/link";
import { EnquiryStatusBadge } from "@/components/ui/StatusBadge";
import { getDashboardStats } from "@/services/enquiry.service";
import type { EnquiryStatusValue } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const cards = [
    { label: "Total Products", value: stats.totalProducts },
    { label: "Published Products", value: stats.publishedProducts },
    { label: "New Enquiries", value: stats.newEnquiries },
    { label: "In-Progress Enquiries", value: stats.inProgressEnquiries },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-brand-ink">Dashboard Overview</h1>
        <p className="text-sm text-brand-muted">
          Live operational summary across RoboBuddy editions and incoming
          enquiries.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-brand-border bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
              {card.label}
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-brand-ink">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-brand-ink">
              Recent Enquiries
            </h2>
            <Link
              href="/admin/enquiries"
              className="text-xs font-semibold text-brand-teal hover:underline"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="mt-4 divide-y divide-brand-border">
            {stats.recentEnquiries.length === 0 ? (
              <p className="py-6 text-sm text-brand-muted">
                No enquiries submitted yet.
              </p>
            ) : (
              stats.recentEnquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-brand-ink">
                      {enq.name}{" "}
                      <span className="font-mono text-xs text-brand-muted">
                        ({enq.referenceCode})
                      </span>
                    </p>
                    <p className="text-xs text-brand-muted">
                      {enq.product?.name ?? "General"} &middot;{" "}
                      {new Date(enq.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <EnquiryStatusBadge status={enq.status as EnquiryStatusValue} />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm lg:col-span-5">
          <h2 className="text-lg font-bold text-brand-ink">Recent Activity</h2>
          <div className="mt-4 space-y-3">
            {stats.recentActivities.length === 0 ? (
              <p className="py-6 text-sm text-brand-muted">
                No recent activity logged.
              </p>
            ) : (
              stats.recentActivities.map((act) => (
                <div
                  key={act.id}
                  className="rounded-xl border border-brand-border bg-brand-bg p-3 text-xs"
                >
                  <p className="font-semibold text-brand-ink">
                    {act.enquiry.referenceCode} &middot; {act.action}
                  </p>
                  {act.note ? (
                    <p className="mt-1 text-brand-muted">{act.note}</p>
                  ) : null}
                  <p className="mt-1 text-[11px] text-slate-400">
                    {new Date(act.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
