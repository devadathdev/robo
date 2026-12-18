"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { FAQDTO } from "@/types";

export function FaqExplorer({ faqs }: { faqs: FAQDTO[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = Array.from(new Set(faqs.map((faq) => faq.category))).sort();
  const needle = query.trim().toLowerCase();
  const visible = faqs.filter((faq) =>
    (!category || faq.category === category) &&
    (!needle || (faq.question + " " + faq.answer).toLowerCase().includes(needle))
  );

  return (
    <div className="mt-10">
      <div className="rounded-2xl border border-brand-border bg-white p-5">
        <label className="text-sm font-semibold text-brand-ink">
          Search questions
          <span className="relative mt-2 block">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-brand-muted" />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions and answers"
              className="w-full rounded-xl border border-brand-border bg-brand-bg py-2.5 pl-10 pr-3 text-sm font-normal" />
          </span>
        </label>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter by category">
          {["", ...categories].map((item) => (
            <button key={item} type="button" aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                category === item
                  ? "border-brand-teal bg-brand-teal text-white"
                  : "border-brand-border text-brand-muted hover:border-brand-teal"
              }`}>
              {item || "All categories"}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="mt-5 text-sm text-brand-muted">
        {visible.length} of {faqs.length} questions
      </p>
      <div className="mt-4 space-y-4">
        {visible.map((faq) => (
          <details key={faq.id} className="group rounded-2xl border border-brand-border bg-white p-6 shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-brand-ink">
              <span>{faq.question}</span>
              <span aria-hidden="true" className="text-xl text-brand-teal transition group-open:rotate-45">+</span>
            </summary>
            <div className="mt-3 border-t border-brand-border pt-3">
              <span className="inline-block rounded-full bg-brand-bg px-2.5 py-0.5 text-[11px] font-semibold text-brand-teal">{faq.category}</span>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">{faq.answer}</p>
            </div>
          </details>
        ))}
        {!visible.length && (
          <div className="rounded-2xl border border-brand-border bg-white p-6">
            <p className="text-sm text-brand-muted">No matching questions. Try a different search or category.</p>
            <button type="button" onClick={() => { setQuery(""); setCategory(""); }}
              className="mt-3 text-sm font-semibold text-brand-teal hover:underline">Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
