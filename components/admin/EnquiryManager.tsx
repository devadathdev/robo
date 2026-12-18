"use client";

import { useState, type FormEvent } from "react";
import { Eye, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/Feedback";
import { FormSelect, FormTextarea } from "@/components/ui/FormInput";
import { Modal } from "@/components/ui/Modal";
import { EnquiryStatusBadge } from "@/components/ui/StatusBadge";
import { ENQUIRY_CATEGORY_LABELS } from "@/lib/permissions";
import type { EnquiryCategoryValue, EnquiryStatusValue } from "@/types";

export interface AdminEnquiryListItem {
  id: string;
  referenceCode: string;
  name: string;
  email: string;
  phone: string | null;
  category: EnquiryCategoryValue;
  message: string;
  status: EnquiryStatusValue;
  createdAt: string;
  product: { id: string; name: string; slug: string } | null;
}

interface EnquiryDetail extends AdminEnquiryListItem {
  activities: {
    id: string;
    action: string;
    note: string | null;
    actorEmail: string | null;
    createdAt: string;
  }[];
  notifications: {
    id: string;
    recipient: string;
    type: string;
    status: string;
    lastError: string | null;
    createdAt: string;
  }[];
}

export function EnquiryManager({
  initialEnquiries,
}: {
  initialEnquiries: AdminEnquiryListItem[];
}) {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<EnquiryDetail | null>(null);
  const [nextStatus, setNextStatus] = useState<EnquiryStatusValue>("NEW");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function reloadList(status = statusFilter, q = search) {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (q) params.set("search", q);
    const res = await fetch(`/api/admin/enquiries?${params.toString()}`);
    const json = await res.json();
    if (res.ok && json.success) {
      setEnquiries(json.data);
    }
  }

  async function openDetail(id: string) {
    setError(null);
    const res = await fetch(`/api/admin/enquiries/${id}`);
    const json = await res.json();
    if (res.ok && json.success) {
      setSelected(json.data);
      setNextStatus(json.data.status);
      setNote("");
    }
  }

  async function handleUpdate(e: FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setError(null);

    try {
      const res = await fetch(`/api/admin/enquiries/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus, note }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json?.error?.message || "Failed to update enquiry.");
        return;
      }

      await Promise.all([reloadList(), openDetail(selected.id)]);
      setNote("");
    } catch {
      setError("Network error updating enquiry.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-ink">
          Enquiry Management
        </h1>
        <p className="text-sm text-brand-muted">
          Review customer, business, and institutional enquiries and track
          follow-up status.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-brand-border bg-white p-4">
        <div className="relative flex-1 min-w-[220px]">
          <Search
            className="absolute left-3 top-2.5 h-4 w-4 text-brand-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search reference, name, email..."
            value={search}
            onChange={(e) => {
              const val = e.target.value;
              setSearch(val);
              void reloadList(statusFilter, val);
            }}
            className="w-full rounded-xl border border-brand-border py-2 pl-9 pr-3 text-sm"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => {
            const val = e.target.value;
            setStatusFilter(val);
            void reloadList(val, search);
          }}
          className="rounded-xl border border-brand-border bg-white px-3.5 py-2 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="NEW">New</option>
          <option value="CONTACTED">Contacted</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="ARCHIVED">Archived</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-sm">
        <table className="min-w-full divide-y divide-brand-border text-left text-sm">
          <thead className="bg-brand-bg text-xs uppercase tracking-wider text-brand-muted">
            <tr>
              <th className="px-5 py-3.5">Reference</th>
              <th className="px-5 py-3.5">Customer</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Product</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {enquiries.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-10 text-center text-sm text-brand-muted"
                >
                  No enquiries match the current filter.
                </td>
              </tr>
            ) : (
              enquiries.map((item) => (
                <tr key={item.id} className="hover:bg-brand-bg/50">
                  <td className="px-5 py-4 font-mono text-xs font-semibold text-brand-ink">
                    {item.referenceCode}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-brand-ink">{item.name}</p>
                    <p className="text-xs text-brand-muted">{item.email}</p>
                  </td>
                  <td className="px-5 py-4 text-xs text-brand-muted">
                    {ENQUIRY_CATEGORY_LABELS[item.category] ?? item.category}
                  </td>
                  <td className="px-5 py-4 text-xs text-brand-ink">
                    {item.product?.name ?? "General"}
                  </td>
                  <td className="px-5 py-4 text-xs text-brand-muted">
                    {new Date(item.createdAt).toLocaleDateString("en-IN")}
                  </td>
                  <td className="px-5 py-4">
                    <EnquiryStatusBadge status={item.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => void openDetail(item.id)}
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      View
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={
          selected
            ? `Enquiry ${selected.referenceCode}`
            : "Enquiry Details"
        }
        maxWidthClass="max-w-3xl"
      >
        {selected ? (
          <div className="space-y-6">
            {error ? <ErrorMessage message={error} /> : null}

            <div className="grid gap-4 rounded-xl border border-brand-border bg-brand-bg p-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs text-brand-muted">Customer</p>
                <p className="font-semibold text-brand-ink">{selected.name}</p>
                <p className="text-xs text-brand-muted">{selected.email}</p>
                {selected.phone ? (
                  <p className="text-xs text-brand-muted">{selected.phone}</p>
                ) : null}
              </div>
              <div>
                <p className="text-xs text-brand-muted">Enquiry Scope</p>
                <p className="font-semibold text-brand-ink">
                  {ENQUIRY_CATEGORY_LABELS[selected.category]}
                </p>
                <p className="text-xs text-brand-muted">
                  Product: {selected.product?.name ?? "Not specified"}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-brand-muted">Message</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-brand-ink">
                  {selected.message}
                </p>
              </div>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormSelect
                  id="enq-status-update"
                  label="Update Status"
                  value={nextStatus}
                  onChange={(e) =>
                    setNextStatus(e.target.value as EnquiryStatusValue)
                  }
                >
                  <option value="NEW">New</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="ARCHIVED">Archived</option>
                </FormSelect>
              </div>

              <FormTextarea
                id="enq-note"
                label="Internal Activity Note"
                rows={2}
                placeholder="Add follow-up summary or internal note..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />

              <Button type="submit" loading={saving}>
                {saving ? "Updating..." : "Save Status Update"}
              </Button>
            </form>

            <div className="grid gap-4 border-t border-brand-border pt-4 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Activity Log
                </h4>
                <ul className="mt-2 space-y-2 text-xs">
                  {selected.activities.map((act) => (
                    <li
                      key={act.id}
                      className="rounded-lg border border-brand-border p-2.5"
                    >
                      <p className="font-semibold text-brand-ink">
                        {act.action}
                      </p>
                      {act.note ? (
                        <p className="mt-0.5 text-brand-muted">{act.note}</p>
                      ) : null}
                      <p className="mt-1 text-[11px] text-slate-400">
                        {act.actorEmail ?? "System"} &middot;{" "}
                        {new Date(act.createdAt).toLocaleString("en-IN")}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Email Notification Outbox
                </h4>
                <ul className="mt-2 space-y-2 text-xs">
                  {selected.notifications.map((n) => (
                    <li
                      key={n.id}
                      className="rounded-lg border border-brand-border p-2.5"
                    >
                      <p className="font-semibold text-brand-ink">
                        {n.type} — {n.status}
                      </p>
                      <p className="text-brand-muted">{n.recipient}</p>
                      {n.lastError ? (
                        <p className="mt-0.5 text-red-600">{n.lastError}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
