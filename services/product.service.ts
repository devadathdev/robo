import { Prisma, ProductStatus } from "@prisma/client";
import { DEFAULT_PRODUCTS } from "@/content/static-content";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import type {
  ProductDTO,
  ProductFeatureDTO,
  ProductGalleryItem,
  ProductSpecificationItem,
  ProductStatusValue,
} from "@/types";
import type { z } from "zod";
import type {
  createProductSchema,
  updateProductSchema,
} from "@/lib/validation";

type ProductWithFeatures = Prisma.ProductGetPayload<{
  include: { features: true };
}>;

function mapProductToDTO(product: ProductWithFeatures): ProductDTO {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    shortDescription: product.shortDescription,
    description: product.description,
    category: product.category,
    status: product.status as ProductStatusValue,
    imageUrl: product.imageUrl,
    gallery: (product.gallery as ProductGalleryItem[] | null) ?? null,
    features: product.features.map((f) => ({
      id: f.id,
      title: f.title,
      description: f.description,
      isProposed: f.isProposed,
    })),
    specifications:
      (product.specifications as ProductSpecificationItem[] | null) ?? null,
    intendedUsers: (product.intendedUsers as string[] | null) ?? null,
    useCases: (product.useCases as string[] | null) ?? null,
    isPublished: product.isPublished,
    displayOrder: product.displayOrder,
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

export async function getPublishedProducts(): Promise<ProductDTO[]> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_PRODUCTS.filter((p) => p.isPublished);
  }

  try {
    const rows = await prisma.product.findMany({
      where: { isPublished: true },
      include: { features: true },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0) {
      return DEFAULT_PRODUCTS.filter((p) => p.isPublished);
    }
    return rows.map(mapProductToDTO);
  } catch (error) {
    console.warn("Falling back to default products:", error);
    return DEFAULT_PRODUCTS.filter((p) => p.isPublished);
  }
}

export async function getPublishedProductBySlug(
  slug: string
): Promise<ProductDTO | null> {
  if (!isDatabaseConfigured()) {
    return (
      DEFAULT_PRODUCTS.find((p) => p.slug === slug && p.isPublished) ?? null
    );
  }

  try {
    const row = await prisma.product.findFirst({
      where: { slug, isPublished: true },
      include: { features: true },
    });
    if (row) return mapProductToDTO(row);

    const anyProducts = await prisma.product.count();
    if (anyProducts === 0) {
      return (
        DEFAULT_PRODUCTS.find((p) => p.slug === slug && p.isPublished) ?? null
      );
    }
    return null;
  } catch (error) {
    console.warn(`Falling back to default product for slug=${slug}:`, error);
    return (
      DEFAULT_PRODUCTS.find((p) => p.slug === slug && p.isPublished) ?? null
    );
  }
}

export async function listAllProducts(): Promise<ProductDTO[]> {
  const rows = await prisma.product.findMany({
    include: { features: true },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });
  return rows.map(mapProductToDTO);
}

export async function createProduct(
  input: z.infer<typeof createProductSchema>
): Promise<ProductDTO> {
  const features: ProductFeatureDTO[] = input.features ?? [];

  const created = await prisma.product.create({
    data: {
      name: input.name,
      slug: input.slug,
      shortDescription: input.shortDescription,
      description: input.description,
      category: input.category,
      status: input.status as ProductStatus,
      imageUrl: input.imageUrl || null,
      gallery: (input.gallery ?? Prisma.JsonNull) as Prisma.InputJsonValue,
      specifications: (input.specifications ??
        Prisma.JsonNull) as Prisma.InputJsonValue,
      intendedUsers: (input.intendedUsers ??
        Prisma.JsonNull) as Prisma.InputJsonValue,
      useCases: (input.useCases ?? Prisma.JsonNull) as Prisma.InputJsonValue,
      isPublished: input.isPublished ?? false,
      displayOrder: input.displayOrder ?? 0,
      features: {
        create: features.map((f) => ({
          title: f.title,
          description: f.description,
          isProposed: f.isProposed ?? true,
        })),
      },
    },
    include: { features: true },
  });

  return mapProductToDTO(created);
}

export async function updateProduct(
  id: string,
  input: z.infer<typeof updateProductSchema>
): Promise<ProductDTO> {
  const updated = await prisma.$transaction(async (tx) => {
    if (input.features) {
      await tx.productFeature.deleteMany({ where: { productId: id } });
    }

    return tx.product.update({
      where: { id },
      data: {
        ...(input.name !== undefined ? { name: input.name } : {}),
        ...(input.slug !== undefined ? { slug: input.slug } : {}),
        ...(input.shortDescription !== undefined
          ? { shortDescription: input.shortDescription }
          : {}),
        ...(input.description !== undefined
          ? { description: input.description }
          : {}),
        ...(input.category !== undefined ? { category: input.category } : {}),
        ...(input.status !== undefined
          ? { status: input.status as ProductStatus }
          : {}),
        ...(input.imageUrl !== undefined
          ? { imageUrl: input.imageUrl || null }
          : {}),
        ...(input.gallery !== undefined
          ? {
              gallery: (input.gallery ??
                Prisma.JsonNull) as Prisma.InputJsonValue,
            }
          : {}),
        ...(input.specifications !== undefined
          ? {
              specifications: (input.specifications ??
                Prisma.JsonNull) as Prisma.InputJsonValue,
            }
          : {}),
        ...(input.intendedUsers !== undefined
          ? {
              intendedUsers: (input.intendedUsers ??
                Prisma.JsonNull) as Prisma.InputJsonValue,
            }
          : {}),
        ...(input.useCases !== undefined
          ? {
              useCases: (input.useCases ??
                Prisma.JsonNull) as Prisma.InputJsonValue,
            }
          : {}),
        ...(input.isPublished !== undefined
          ? { isPublished: input.isPublished }
          : {}),
        ...(input.displayOrder !== undefined
          ? { displayOrder: input.displayOrder }
          : {}),
        ...(input.features
          ? {
              features: {
                create: input.features.map((f) => ({
                  title: f.title,
                  description: f.description,
                  isProposed: f.isProposed ?? true,
                })),
              },
            }
          : {}),
      },
      include: { features: true },
    });
  });

  return mapProductToDTO(updated);
}

export async function deleteOrArchiveProduct(id: string): Promise<{
  action: "deleted" | "archived";
  product?: ProductDTO;
}> {
  const enquiryCount = await prisma.enquiry.count({
    where: { productId: id },
  });

  if (enquiryCount > 0) {
    const archived = await prisma.product.update({
      where: { id },
      data: { isPublished: false },
      include: { features: true },
    });
    return {
      action: "archived",
      product: mapProductToDTO(archived),
    };
  }

  await prisma.product.delete({ where: { id } });
  return { action: "deleted" };
}
