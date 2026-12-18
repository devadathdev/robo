"use client";

import { useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/Feedback";
import { FormInput, FormSelect, FormTextarea } from "@/components/ui/FormInput";
import { Modal } from "@/components/ui/Modal";
import { ProductStatusBadge } from "@/components/ui/StatusBadge";
import type {
  ProductDTO,
  ProductFeatureDTO,
  ProductStatusValue,
} from "@/types";

interface ProductManagerProps {
  initialProducts: ProductDTO[];
}

const EMPTY_FORM = {
  name: "",
  slug: "",
  shortDescription: "",
  description: "",
  category: "Personal & Home",
  status: "CONCEPT" as ProductStatusValue,
  imageUrl: "",
  isPublished: false,
  displayOrder: 0,
  features: [
    { title: "", description: "", isProposed: true },
  ] as ProductFeatureDTO[],
};

export function ProductManager({ initialProducts }: ProductManagerProps) {
  const [products, setProducts] = useState<ProductDTO[]>(initialProducts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  function openCreate() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      displayOrder: products.length + 1,
      features: [{ title: "", description: "", isProposed: true }],
    });
    setError(null);
    setModalOpen(true);
  }

  function openEdit(product: ProductDTO) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      slug: product.slug,
      shortDescription: product.shortDescription,
      description: product.description,
      category: product.category,
      status: product.status,
      imageUrl: product.imageUrl ?? "",
      isPublished: product.isPublished,
      displayOrder: product.displayOrder,
      features:
        product.features.length > 0
          ? product.features.map((f) => ({
              title: f.title,
              description: f.description,
              isProposed: f.isProposed ?? true,
            }))
          : [{ title: "", description: "", isProposed: true }],
    });
    setError(null);
    setModalOpen(true);
  }

  async function refreshProducts() {
    const res = await fetch("/api/admin/products");
    const json = await res.json();
    if (res.ok && json.success) {
      setProducts(json.data);
    }
  }

  async function handleImageUpload(file: File) {
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json?.error?.message || "Image upload failed");
        return;
      }
      setForm((prev) => ({ ...prev, imageUrl: json.data.url }));
    } catch {
      setError("Failed to upload image.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setFeedback(null);

    const cleanedFeatures = form.features.filter(
      (f) => f.title.trim().length > 0 && f.description.trim().length > 0
    );

    const payload = {
      name: form.name,
      slug: form.slug,
      shortDescription: form.shortDescription,
      description: form.description,
      category: form.category,
      status: form.status,
      imageUrl: form.imageUrl || null,
      isPublished: form.isPublished,
      displayOrder: Number(form.displayOrder) || 0,
      features: cleanedFeatures,
    };

    try {
      const url = editingId
        ? `/api/admin/products/${editingId}`
        : "/api/admin/products";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        setError(json?.error?.message || "Could not save product.");
        return;
      }

      await refreshProducts();
      setModalOpen(false);
      setFeedback(
        editingId
          ? "Product updated successfully."
          : "Product created successfully."
      );
    } catch {
      setError("Network error while saving product.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product: ProductDTO) {
    setError(null);
    setFeedback(null);
    const res = await fetch(`/api/admin/products/${product.id}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
      setError(json?.error?.message || "Could not remove product.");
      return;
    }
    setFeedback(json.message);
    await refreshProducts();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-ink">
            Product Management
          </h1>
          <p className="text-sm text-brand-muted">
            Manage RoboBuddy editions, development statuses, features, and
            publishing visibility.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Product
        </Button>
      </div>

      {feedback ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {feedback}
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-sm">
        <table className="min-w-full divide-y divide-brand-border text-left text-sm">
          <thead className="bg-brand-bg text-xs uppercase tracking-wider text-brand-muted">
            <tr>
              <th className="px-5 py-3.5">Order</th>
              <th className="px-5 py-3.5">Product</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Published</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-brand-bg/50">
                <td className="px-5 py-4 font-mono text-xs text-brand-muted">
                  #{product.displayOrder}
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold text-brand-ink">{product.name}</p>
                  <p className="text-xs text-brand-muted">/products/{product.slug}</p>
                </td>
                <td className="px-5 py-4 text-brand-muted">{product.category}</td>
                <td className="px-5 py-4">
                  <ProductStatusBadge status={product.status} />
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      product.isPublished
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {product.isPublished ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => openEdit(product)}
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Edit
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(product)}
                      aria-label={`Delete or archive ${product.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit RoboBuddy Product" : "Create RoboBuddy Product"}
        maxWidthClass="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error ? <ErrorMessage message={error} /> : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              id="prod-name"
              label="Product Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <FormInput
              id="prod-slug"
              label="URL Slug"
              required
              placeholder="e.g. personal"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <FormInput
              id="prod-category"
              label="Category"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
            <FormSelect
              id="prod-status"
              label="Development Status"
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as ProductStatusValue })
              }
            >
              <option value="CONCEPT">Concept</option>
              <option value="IN_DEVELOPMENT">In Development</option>
              <option value="PROTOTYPE">Prototype</option>
              <option value="AVAILABLE">Available</option>
            </FormSelect>
            <FormInput
              id="prod-order"
              label="Display Order"
              type="number"
              min={0}
              value={form.displayOrder}
              onChange={(e) =>
                setForm({ ...form, displayOrder: Number(e.target.value) })
              }
            />
          </div>

          <FormTextarea
            id="prod-short"
            label="Short Description"
            required
            rows={2}
            value={form.shortDescription}
            onChange={(e) =>
              setForm({ ...form, shortDescription: e.target.value })
            }
          />

          <FormTextarea
            id="prod-desc"
            label="Full Description"
            required
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <div className="grid gap-4 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-8">
              <FormInput
                id="prod-image"
                label="Primary Image URL"
                placeholder="/images/robobuddy-personal-concept.svg or https://..."
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              />
            </div>
            <div className="sm:col-span-4">
              <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-bg px-3.5 py-2.5 text-xs font-semibold text-brand-ink hover:border-brand-teal">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                {uploading ? "Uploading..." : "Upload via Cloudinary"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  className="hidden"
                  disabled={uploading}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleImageUpload(file);
                  }}
                />
              </label>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-brand-border bg-brand-bg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-brand-ink">
                Capabilities / Features
              </span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    features: [
                      ...prev.features,
                      { title: "", description: "", isProposed: true },
                    ],
                  }))
                }
              >
                + Add Feature
              </Button>
            </div>

            {form.features.map((feat, idx) => (
              <div
                key={idx}
                className="grid gap-2 rounded-xl border border-brand-border bg-white p-3 sm:grid-cols-12"
              >
                <input
                  type="text"
                  placeholder="Feature title"
                  value={feat.title}
                  onChange={(e) => {
                    const copy = [...form.features];
                    copy[idx] = { ...copy[idx], title: e.target.value };
                    setForm({ ...form, features: copy });
                  }}
                  className="rounded-lg border border-brand-border px-2.5 py-1.5 text-xs sm:col-span-4"
                />
                <input
                  type="text"
                  placeholder="Feature description"
                  value={feat.description}
                  onChange={(e) => {
                    const copy = [...form.features];
                    copy[idx] = { ...copy[idx], description: e.target.value };
                    setForm({ ...form, features: copy });
                  }}
                  className="rounded-lg border border-brand-border px-2.5 py-1.5 text-xs sm:col-span-5"
                />
                <label className="flex items-center gap-1.5 text-xs text-brand-muted sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={feat.isProposed ?? true}
                    onChange={(e) => {
                      const copy = [...form.features];
                      copy[idx] = { ...copy[idx], isProposed: e.target.checked };
                      setForm({ ...form, features: copy });
                    }}
                  />
                  Proposed
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      features: form.features.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-xs font-semibold text-red-600 sm:col-span-1"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <label className="flex items-center gap-2 text-sm font-medium text-brand-ink">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) =>
                setForm({ ...form, isPublished: e.target.checked })
              }
              className="h-4 w-4 rounded border-brand-border text-brand-teal"
            />
            Published on public website
          </label>

          <div className="flex justify-end gap-3 border-t border-brand-border pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {saving ? "Saving..." : "Save Product"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
