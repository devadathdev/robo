export type ProductStatusValue =
  | "CONCEPT"
  | "IN_DEVELOPMENT"
  | "PROTOTYPE"
  | "AVAILABLE";

export type EnquiryCategoryValue =
  | "GENERAL"
  | "PRODUCT"
  | "BUSINESS"
  | "EDUCATION"
  | "PARTNERSHIP";

export type EnquiryStatusValue =
  | "NEW"
  | "CONTACTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "ARCHIVED";

export type AdminRoleValue = "SUPER_ADMIN" | "EDITOR" | "SUPPORT";

export interface ProductFeatureDTO {
  id?: string;
  title: string;
  description: string;
  isProposed?: boolean;
}

export interface ProductSpecificationItem {
  label: string;
  value: string;
  verified: boolean;
}

export interface ProductGalleryItem {
  url: string;
  alt: string;
  isConceptRender?: boolean;
}

export interface ProductDTO {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  category: string;
  status: ProductStatusValue;
  imageUrl: string | null;
  gallery: ProductGalleryItem[] | null;
  features: ProductFeatureDTO[];
  specifications: ProductSpecificationItem[] | null;
  intendedUsers: string[] | null;
  useCases: string[] | null;
  isPublished: boolean;
  displayOrder: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface FAQDTO {
  id: string;
  question: string;
  answer: string;
  category: string;
  displayOrder: number;
  isPublished: boolean;
}

export interface HeroContentData {
  badge: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  visualCaption: string;
}

export interface AboutContentData {
  headline: string;
  summary: string;
  mission: string;
  vision: string;
  philosophy: string;
  approach: string;
}

export interface ContactInfoData {
  email: string;
  phone: string;
  location: string;
  hours: string;
  responseNote: string;
}

export interface HomepageHighlightsData {
  featuresHeadline: string;
  featuresSubtitle: string;
  technologyHeadline: string;
  technologySubtitle: string;
  ctaHeadline: string;
  ctaSubtitle: string;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[] | undefined>;
  };
}
