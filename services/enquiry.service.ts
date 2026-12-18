import crypto from "crypto";
import { EnquiryCategory, EnquiryStatus } from "@prisma/client";
import { prisma } from "@/lib/db";
import { sendEnquiryNotifications } from "@/lib/email";
import { isValidEnquiryStatusTransition } from "@/lib/permissions";
import type { EnquiryCategoryValue, EnquiryStatusValue } from "@/types";
import type { z } from "zod";
import type { createEnquirySchema, updateEnquirySchema } from "@/lib/validation";

export function generateEnquiryReference(): string {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`;
  const randomPart = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `RB-${datePart}-${randomPart}`;
}

export async function createEnquiry(
  input: z.infer<typeof createEnquirySchema>
) {
  let productId: string | null = null;
  let productName: string | null = null;

  if (input.productSlug && input.productSlug.trim().length > 0) {
    const product = await prisma.product.findFirst({
      where: { slug: input.productSlug.trim(), isPublished: true },
      select: { id: true, name: true },
    });

    if (!product) {
      throw new Error("INVALID_PRODUCT");
    }

    productId = product.id;
    productName = product.name;
  }

  const referenceCode = generateEnquiryReference();

  const enquiry = await prisma.$transaction(async (tx) => {
    const created = await tx.enquiry.create({
      data: {
        referenceCode,
        name: input.name,
        email: input.email.toLowerCase(),
        phone: input.phone || null,
        category: input.category as EnquiryCategory,
        message: input.message,
        productId,
        status: EnquiryStatus.NEW,
        consent: input.consent,
      },
      include: {
        product: { select: { id: true, name: true, slug: true } },
      },
    });

    await tx.enquiryActivity.create({
      data: {
        enquiryId: created.id,
        action: "ENQUIRY_CREATED",
        note: `Enquiry submitted via website (${created.category})`,
      },
    });

    return created;
  });

  // Attempt notifications after persisting enquiry; failures never roll back enquiry.
  const notifications = await sendEnquiryNotifications({
    enquiryId: enquiry.id,
    referenceCode: enquiry.referenceCode,
    customerName: enquiry.name,
    customerEmail: enquiry.email,
    customerPhone: enquiry.phone,
    category: enquiry.category as EnquiryCategoryValue,
    productName,
    message: enquiry.message,
    createdAt: enquiry.createdAt,
  });

  return {
    enquiry,
    notifications,
  };
}

export async function listEnquiries(filters?: {
  status?: EnquiryStatusValue;
  category?: EnquiryCategoryValue;
  search?: string;
}) {
  const where: Record<string, unknown> = {};
  if (filters?.status) where.status = filters.status;
  if (filters?.category) where.category = filters.category;
  if (filters?.search?.trim()) {
    const q = filters.search.trim();
    where.OR = [
      { referenceCode: { contains: q, mode: "insensitive" } },
      { name: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
      { message: { contains: q, mode: "insensitive" } },
    ];
  }

  return prisma.enquiry.findMany({
    where,
    include: {
      product: { select: { id: true, name: true, slug: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getEnquiryById(id: string) {
  return prisma.enquiry.findUnique({
    where: { id },
    include: {
      product: { select: { id: true, name: true, slug: true } },
      activities: { orderBy: { createdAt: "desc" } },
      notifications: { orderBy: { createdAt: "desc" } },
    },
  });
}

export async function updateEnquiry(
  id: string,
  input: z.infer<typeof updateEnquirySchema>,
  actorEmail: string
) {
  const existing = await prisma.enquiry.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }

  const currentStatus = existing.status as EnquiryStatusValue;
  const nextStatus = input.status as EnquiryStatusValue;

  if (!isValidEnquiryStatusTransition(currentStatus, nextStatus)) {
    throw new Error("INVALID_STATUS_TRANSITION");
  }

  return prisma.$transaction(async (tx) => {
    const updated = await tx.enquiry.update({
      where: { id },
      data: {
        status: nextStatus as EnquiryStatus,
      },
      include: {
        product: { select: { id: true, name: true, slug: true } },
      },
    });

    await tx.enquiryActivity.create({
      data: {
        enquiryId: id,
        action:
          currentStatus === nextStatus
            ? "NOTE_ADDED"
            : `STATUS_CHANGED_${currentStatus}_TO_${nextStatus}`,
        note:
          input.note?.trim() ||
          `Status updated from ${currentStatus} to ${nextStatus}`,
        actorEmail,
      },
    });

    return updated;
  });
}

export async function getDashboardStats() {
  const [
    totalProducts,
    publishedProducts,
    newEnquiries,
    inProgressEnquiries,
    recentEnquiries,
    recentActivities,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { isPublished: true } }),
    prisma.enquiry.count({ where: { status: EnquiryStatus.NEW } }),
    prisma.enquiry.count({ where: { status: EnquiryStatus.IN_PROGRESS } }),
    prisma.enquiry.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: { product: { select: { name: true, slug: true } } },
    }),
    prisma.enquiryActivity.findMany({
      take: 8,
      orderBy: { createdAt: "desc" },
      include: {
        enquiry: { select: { referenceCode: true, name: true } },
      },
    }),
  ]);

  return {
    totalProducts,
    publishedProducts,
    newEnquiries,
    inProgressEnquiries,
    recentEnquiries,
    recentActivities,
  };
}
