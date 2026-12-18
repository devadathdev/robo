import type {
  AdminRoleValue,
  EnquiryCategoryValue,
  EnquiryStatusValue,
  ProductStatusValue,
} from "@/types";

export type AdminPermission =
  | "products:manage"
  | "content:manage"
  | "faqs:manage"
  | "enquiries:view"
  | "enquiries:update"
  | "admins:manage";

const ROLE_PERMISSIONS: Record<AdminRoleValue, Set<AdminPermission>> = {
  SUPER_ADMIN: new Set<AdminPermission>([
    "products:manage",
    "content:manage",
    "faqs:manage",
    "enquiries:view",
    "enquiries:update",
    "admins:manage",
  ]),
  EDITOR: new Set<AdminPermission>([
    "products:manage",
    "content:manage",
    "faqs:manage",
    "enquiries:view",
    "enquiries:update",
  ]),
  SUPPORT: new Set<AdminPermission>(["enquiries:view", "enquiries:update"]),
};

export function hasPermission(
  role: AdminRoleValue | undefined | null,
  permission: AdminPermission
): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.has(permission) ?? false;
}

export const PRODUCT_STATUS_META: Record<
  ProductStatusValue,
  { label: string; description: string; tone: "neutral" | "info" | "accent" | "success" }
> = {
  CONCEPT: {
    label: "Concept",
    description:
      "Early product architecture and use-case exploration. Capabilities shown are proposed.",
    tone: "neutral",
  },
  IN_DEVELOPMENT: {
    label: "In Development",
    description:
      "Hardware, firmware, and AI safety modules are actively under engineering.",
    tone: "info",
  },
  PROTOTYPE: {
    label: "Prototype",
    description:
      "Working internal prototype undergoing testing and institutional demonstrations.",
    tone: "accent",
  },
  AVAILABLE: {
    label: "Available",
    description:
      "Ready for commercial or institutional deployment enquiries.",
    tone: "success",
  },
};

export const ENQUIRY_STATUS_META: Record<
  EnquiryStatusValue,
  { label: string; tone: "info" | "accent" | "warning" | "success" | "neutral" }
> = {
  NEW: { label: "New", tone: "info" },
  CONTACTED: { label: "Contacted", tone: "accent" },
  IN_PROGRESS: { label: "In Progress", tone: "warning" },
  COMPLETED: { label: "Completed", tone: "success" },
  ARCHIVED: { label: "Archived", tone: "neutral" },
};

export const ENQUIRY_CATEGORY_LABELS: Record<EnquiryCategoryValue, string> = {
  GENERAL: "General enquiry",
  PRODUCT: "Product enquiry",
  BUSINESS: "Business enquiry",
  EDUCATION: "Educational institution enquiry",
  PARTNERSHIP: "Partnership enquiry",
};

const ALLOWED_ENQUIRY_TRANSITIONS: Record<
  EnquiryStatusValue,
  EnquiryStatusValue[]
> = {
  NEW: ["NEW", "CONTACTED", "IN_PROGRESS", "COMPLETED", "ARCHIVED"],
  CONTACTED: ["CONTACTED", "IN_PROGRESS", "COMPLETED", "ARCHIVED"],
  IN_PROGRESS: ["IN_PROGRESS", "CONTACTED", "COMPLETED", "ARCHIVED"],
  COMPLETED: ["COMPLETED", "IN_PROGRESS", "ARCHIVED"],
  ARCHIVED: ["ARCHIVED", "NEW", "IN_PROGRESS"],
};

export function isValidEnquiryStatusTransition(
  current: EnquiryStatusValue,
  next: EnquiryStatusValue
): boolean {
  return ALLOWED_ENQUIRY_TRANSITIONS[current]?.includes(next) ?? false;
}

const ALLOWED_PRODUCT_STATUS_SET = new Set<ProductStatusValue>([
  "CONCEPT",
  "IN_DEVELOPMENT",
  "PROTOTYPE",
  "AVAILABLE",
]);

export function isValidProductStatus(status: string): status is ProductStatusValue {
  return ALLOWED_PRODUCT_STATUS_SET.has(status as ProductStatusValue);
}
