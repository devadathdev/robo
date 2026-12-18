import { DEFAULT_FAQS } from "@/content/static-content";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import type { FAQDTO } from "@/types";
import type { z } from "zod";
import type { createFaqSchema, updateFaqSchema } from "@/lib/validation";

export async function getPublishedFaqs(): Promise<FAQDTO[]> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_FAQS.filter((f) => f.isPublished);
  }

  try {
    const rows = await prisma.fAQ.findMany({
      where: { isPublished: true },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0) {
      return DEFAULT_FAQS.filter((f) => f.isPublished);
    }
    return rows.map((row) => ({
      id: row.id,
      question: row.question,
      answer: row.answer,
      category: row.category,
      displayOrder: row.displayOrder,
      isPublished: row.isPublished,
    }));
  } catch (error) {
    console.warn("Falling back to default FAQs:", error);
    return DEFAULT_FAQS.filter((f) => f.isPublished);
  }
}

export async function listAllFaqs(): Promise<FAQDTO[]> {
  const rows = await prisma.fAQ.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });
  return rows.map((row) => ({
    id: row.id,
    question: row.question,
    answer: row.answer,
    category: row.category,
    displayOrder: row.displayOrder,
    isPublished: row.isPublished,
  }));
}

export async function createFaq(
  input: z.infer<typeof createFaqSchema>
): Promise<FAQDTO> {
  const row = await prisma.fAQ.create({
    data: {
      question: input.question,
      answer: input.answer,
      category: input.category,
      displayOrder: input.displayOrder ?? 0,
      isPublished: input.isPublished ?? true,
    },
  });
  return {
    id: row.id,
    question: row.question,
    answer: row.answer,
    category: row.category,
    displayOrder: row.displayOrder,
    isPublished: row.isPublished,
  };
}

export async function updateFaq(
  id: string,
  input: z.infer<typeof updateFaqSchema>
): Promise<FAQDTO> {
  const row = await prisma.fAQ.update({
    where: { id },
    data: {
      ...(input.question !== undefined ? { question: input.question } : {}),
      ...(input.answer !== undefined ? { answer: input.answer } : {}),
      ...(input.category !== undefined ? { category: input.category } : {}),
      ...(input.displayOrder !== undefined
        ? { displayOrder: input.displayOrder }
        : {}),
      ...(input.isPublished !== undefined
        ? { isPublished: input.isPublished }
        : {}),
    },
  });
  return {
    id: row.id,
    question: row.question,
    answer: row.answer,
    category: row.category,
    displayOrder: row.displayOrder,
    isPublished: row.isPublished,
  };
}

export async function deleteFaq(id: string): Promise<void> {
  await prisma.fAQ.delete({ where: { id } });
}
