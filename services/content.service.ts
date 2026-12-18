import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_CONTACT_INFO,
  DEFAULT_HERO_CONTENT,
  DEFAULT_HOMEPAGE_HIGHLIGHTS,
} from "@/content/static-content";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import type {
  AboutContentData,
  ContactInfoData,
  HeroContentData,
  HomepageHighlightsData,
} from "@/types";

export async function getSiteContentByKey<T>(
  key: string,
  fallback: T
): Promise<T> {
  if (!isDatabaseConfigured()) {
    return fallback;
  }

  try {
    const row = await prisma.siteContent.findUnique({ where: { key } });
    if (!row || typeof row.content !== "object" || row.content === null) {
      return fallback;
    }
    return { ...fallback, ...(row.content as Record<string, unknown>) } as T;
  } catch (error) {
    console.warn(`Falling back to default content for key=${key}:`, error);
    return fallback;
  }
}

export async function getPublicSiteContent() {
  const [hero, highlights, about, contactInfo] = await Promise.all([
    getSiteContentByKey<HeroContentData>("hero", DEFAULT_HERO_CONTENT),
    getSiteContentByKey<HomepageHighlightsData>(
      "homepage_highlights",
      DEFAULT_HOMEPAGE_HIGHLIGHTS
    ),
    getSiteContentByKey<AboutContentData>("about", DEFAULT_ABOUT_CONTENT),
    getSiteContentByKey<ContactInfoData>("contact_info", DEFAULT_CONTACT_INFO),
  ]);

  return { hero, highlights, about, contactInfo };
}

export async function listAllSiteContent() {
  const rows = await prisma.siteContent.findMany({
    orderBy: { key: "asc" },
  });
  return rows;
}

export async function upsertSiteContent(
  key: string,
  title: string | null,
  content: Record<string, unknown>
) {
  return prisma.siteContent.upsert({
    where: { key },
    update: {
      ...(title !== null ? { title } : {}),
      content: content as object,
    },
    create: {
      key,
      title,
      content: content as object,
    },
  });
}
