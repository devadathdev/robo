"use client";

import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import type { ProductDTO, ProductStatusValue } from "@/types";

const STATUS_LABELS: Record<ProductStatusValue, string> = {
  CONCEPT: "Concept",
  IN_DEVELOPMENT: "In Development",
  PROTOTYPE: "Prototype",
  AVAILABLE: "Available",
};

export function ProductCatalogue({ products }: { products: ProductDTO[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const readFilters = () => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q") ?? "");
      const value = params.get("status") ?? "";
      setStatus(Object.prototype.hasOwnProperty.call(STATUS_LABELS, value) ? value : "");
    };
    readFilters();
    window.addEventListener("popstate", readFilters);
    return () => window.removeEventListener("popstate", readFilters);
  }, []);

  function updateFilters(nextQuery: string, nextStatus: string) {
    setQuery(nextQuery);
    setStatus(nextStatus);
    const url = new URL(window.location.href);
    if (nextQuery.trim()) url.searchParams.set("q", nextQuery);
    else url.searchParams.delete("q");
    if (nextStatus) url.searchParams.set("status", nextStatus);
    else url.searchParams.delete("status");
    window.history.replaceState(null, "", url);
  }

  const needle = query.trim().toLowerCase();
  const visible = products.filter((product) => {
    const text = [
      product.name,
      product.category,
      product.shortDescription,
      ...product.features.map((feature) => feature.title),
      ...(product.intendedUsers ?? []),
    ].join(" ").toLowerCase();
    return (!needle || text.includes(needle)) && (!status || product.status === status);
  });

  return (
    <section className="mt-10" aria-label="Product catalogue">
      <div className="rounded-2xl border border-brand-border bg-white p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-[1fr_220px]">
          <label className="text-sm font-semibold text-brand-ink">
            Search editions
            <span className="relative mt-2 block">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-brand-muted" />
              <input
                type="search"
                value={query}
                onChange={(event) => updateFilters(event.target.value, status)}
                placeholder="Search by name, audience or feature"
                className="w-full rounded-xl border border-brand-border bg-brand-bg py-2.5 pl-10 pr-3 text-sm font-normal"
              />
            </span>
          </label>
          <label className="text-sm font-semibold text-brand-ink">
            Development status
            <select
              value={status}
              onChange={(event) => updateFilters(query, event.target.value)}
              className="mt-2 block w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm font-normal"
            >
              <option value="">All statuses</option>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-brand-muted">
          <p role="status">Showing {visible.length} of {products.length} editions</p>
          {(query || status) && (
            <button type="button" onClick={() => updateFilters("", "")}
              className="inline-flex items-center gap-1 font-semibold text-brand-teal hover:underline">
              <X aria-hidden="true" className="h-4 w-4" /> Clear filters
            </button>
          )}
        </div>
      </div>
      {visible.length ? (
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {visible.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-brand-border bg-white p-8 text-center">
          <h2 className="text-xl font-bold text-brand-ink">No editions found</h2>
          <p className="mt-2 text-sm text-brand-muted">Try another search or clear your filters.</p>
          <button type="button" onClick={() => updateFilters("", "")}
            className="mt-4 rounded-xl bg-brand-teal px-4 py-2 text-sm font-semibold text-white">
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
