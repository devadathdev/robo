import { PrismaClient, AdminRole, ProductStatus } from "@prisma/client";
import argon2 from "argon2";
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_CONTACT_INFO,
  DEFAULT_FAQS,
  DEFAULT_HERO_CONTENT,
  DEFAULT_HOMEPAGE_HIGHLIGHTS,
  DEFAULT_PRODUCTS,
} from "../content/static-content";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding RoboBuddy Website v2.0 database...");

  // 1. Seed initial Super Admin (invite-only model)
  const adminEmail = (
    process.env.ADMIN_SEED_EMAIL || "admin@robobuddy.in"
  ).toLowerCase();
  const adminName = process.env.ADMIN_SEED_NAME || "RoboBuddy Super Admin";
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || "ChangeMeNow!123";

  const existingAdmin = await prisma.adminUser.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const passwordHash = await argon2.hash(adminPassword, {
      type: argon2.argon2id,
    });
    await prisma.adminUser.create({
      data: {
        name: adminName,
        email: adminEmail,
        passwordHash,
        role: AdminRole.SUPER_ADMIN,
        isActive: true,
      },
    });
    console.log(`Created initial Super Admin: ${adminEmail}`);
  } else {
    console.log(`Super Admin already exists: ${adminEmail}`);
  }

  // 2. Seed the four RoboBuddy product editions
  for (const product of DEFAULT_PRODUCTS) {
    const existing = await prisma.product.findUnique({
      where: { slug: product.slug },
    });

    if (!existing) {
      await prisma.product.create({
        data: {
          name: product.name,
          slug: product.slug,
          shortDescription: product.shortDescription,
          description: product.description,
          category: product.category,
          status: product.status as ProductStatus,
          imageUrl: product.imageUrl,
          gallery: (product.gallery ?? []) as unknown as object,
          specifications: (product.specifications ?? []) as unknown as object,
          intendedUsers: (product.intendedUsers ?? []) as unknown as object,
          useCases: (product.useCases ?? []) as unknown as object,
          isPublished: product.isPublished,
          displayOrder: product.displayOrder,
          features: {
            create: product.features.map((f) => ({
              title: f.title,
              description: f.description,
              isProposed: f.isProposed ?? true,
            })),
          },
        },
      });
      console.log(`Seeded product: ${product.name}`);
    }
  }

  // 3. Seed FAQs if empty
  const faqCount = await prisma.fAQ.count();
  if (faqCount === 0) {
    await prisma.fAQ.createMany({
      data: DEFAULT_FAQS.map((faq) => ({
        question: faq.question,
        answer: faq.answer,
        category: faq.category,
        displayOrder: faq.displayOrder,
        isPublished: faq.isPublished,
      })),
    });
    console.log(`Seeded ${DEFAULT_FAQS.length} FAQs.`);
  }

  // 4. Seed structured SiteContent blocks
  const siteContentBlocks = [
    {
      key: "hero",
      title: "Homepage Hero",
      content: DEFAULT_HERO_CONTENT as unknown as object,
    },
    {
      key: "homepage_highlights",
      title: "Homepage Section Headings",
      content: DEFAULT_HOMEPAGE_HIGHLIGHTS as unknown as object,
    },
    {
      key: "about",
      title: "Company Story & Mission",
      content: DEFAULT_ABOUT_CONTENT as unknown as object,
    },
    {
      key: "contact_info",
      title: "Contact Information",
      content: DEFAULT_CONTACT_INFO as unknown as object,
    },
  ];

  for (const block of siteContentBlocks) {
    await prisma.siteContent.upsert({
      where: { key: block.key },
      update: {},
      create: block,
    });
  }
  console.log("Seeded SiteContent blocks.");
  console.log("Database seed complete.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
