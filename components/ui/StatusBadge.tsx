import {
  ENQUIRY_STATUS_META,
  PRODUCT_STATUS_META,
} from "@/lib/permissions";
import type { EnquiryStatusValue, ProductStatusValue } from "@/types";

const TONE_CLASSES = {
  neutral: "bg-slate-100 text-slate-700 border-slate-200",
  info: "bg-sky-50 text-sky-800 border-sky-200",
  accent: "bg-cyan-50 text-cyan-900 border-cyan-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  success: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export function ProductStatusBadge({ status }: { status: ProductStatusValue }) {
  const meta = PRODUCT_STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${TONE_CLASSES[meta.tone]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {meta.label}
    </span>
  );
}

export function EnquiryStatusBadge({ status }: { status: EnquiryStatusValue }) {
  const meta = ENQUIRY_STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TONE_CLASSES[meta.tone]}`}
    >
      {meta.label}
    </span>
  );
}
