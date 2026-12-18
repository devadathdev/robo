"use client";

import { useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/Feedback";
import { FormInput, FormTextarea } from "@/components/ui/FormInput";
import { Modal } from "@/components/ui/Modal";
import type { FAQDTO } from "@/types";

export function FaqManager({ initialFaqs }: { initialFaqs: FAQDTO[] }) {
  const [faqs, setFaqs] = useState(initialFaqs);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState("General");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function reloadFaqs() {
    const res = await fetch("/api/admin/faqs");
    const json = await res.json();
    if (res.ok && json.success) {
      setFaqs(json.data);
    }
  }

  function openCreate() {
    setEditingId(null);
    setQuestion("");
    setAnswer("");
    setCategory("General");
    setDisplayOrder(faqs.length + 1);
    setIsPublished(true);
    setError(null);
    setModalOpen(true);
  }

  function openEdit(faq: FAQDTO) {
    setEditingId(faq.id);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setCategory(faq.category);
    setDisplayOrder(faq.displayOrder);
    setIsPublished(faq.isPublished);
    setError(null);
    setModalOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const url = editingId
        ? `/api/admin/faqs/${editingId}`
        : "/api/admin/faqs";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          answer,
          category,
          displayOrder: Number(displayOrder) || 0,
          isPublished,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json?.error?.message || "Could not save FAQ.");
        return;
      }
      await reloadFaqs();
      setModalOpen(false);
    } catch {
      setError("Network error while saving FAQ.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/faqs/${id}`, { method: "DELETE" });
    if (res.ok) {
      await reloadFaqs();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-ink">FAQ Management</h1>
          <p className="text-sm text-brand-muted">
            Edit answers displayed on the public FAQ and product detail pages.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add FAQ
        </Button>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-brand-border bg-white p-5 sm:flex-row sm:items-start"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono text-brand-muted">
                  #{faq.displayOrder}
                </span>
                <span className="rounded-full bg-brand-bg px-2.5 py-0.5 font-semibold text-brand-teal">
                  {faq.category}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-semibold ${
                    faq.isPublished
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {faq.isPublished ? "Published" : "Hidden"}
                </span>
              </div>
              <h2 className="text-base font-bold text-brand-ink">
                {faq.question}
              </h2>
              <p className="text-sm text-brand-muted">{faq.answer}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => openEdit(faq)}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Edit
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => void handleDelete(faq.id)}
                aria-label={`Delete FAQ ${faq.question}`}
              >
                <Trash2 className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit FAQ" : "Add FAQ"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error ? <ErrorMessage message={error} /> : null}
          <FormInput
            id="faq-question"
            label="Question"
            required
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <FormTextarea
            id="faq-answer"
            label="Answer"
            required
            rows={4}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              id="faq-category"
              label="Category"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <FormInput
              id="faq-order"
              label="Display Order"
              type="number"
              min={0}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
            />
          </div>
          <label className="flex items-center gap-2 text-sm font-medium text-brand-ink">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4 rounded border-brand-border text-brand-teal"
            />
            Published
          </label>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {saving ? "Saving..." : "Save FAQ"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
