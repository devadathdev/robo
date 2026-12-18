import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockPrisma, mockSendEmail } = vi.hoisted(() => {
  const sendEmail = vi.fn();
  const prismaClient = {
    product: {
      findFirst: vi.fn(),
      count: vi.fn(),
      delete: vi.fn(),
      update: vi.fn(),
    },
    enquiry: {
      create: vi.fn(),
      count: vi.fn(),
    },
    enquiryActivity: {
      create: vi.fn(),
    },
    emailOutbox: {
      create: vi.fn(),
      update: vi.fn(),
    },
    $transaction: vi.fn(),
  };
  return { mockPrisma: prismaClient, mockSendEmail: sendEmail };
});

vi.mock("@/lib/db", () => ({
  prisma: mockPrisma,
  isDatabaseConfigured: () => true,
}));

vi.mock("resend", () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: {
      send: mockSendEmail,
    },
  })),
}));

import { createEnquiry } from "@/services/enquiry.service";
import { deleteOrArchiveProduct } from "@/services/product.service";

describe("Service Integration Tests (Mocked DB & Email)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.RESEND_API_KEY = "re_test_key";
  });

  it("keeps enquiry persisted even when Resend fails", async () => {
    mockPrisma.product.findFirst.mockResolvedValue({
      id: "prod_1",
      name: "RoboBuddy Personal",
    });

    const createdRecord = {
      id: "enq_1",
      referenceCode: "RB-20261218-ABCD",
      name: "Priya Nair",
      email: "priya@example.com",
      phone: null,
      category: "PRODUCT",
      message: "Please share details about RoboBuddy Personal.",
      productId: "prod_1",
      status: "NEW",
      consent: true,
      createdAt: new Date("2026-12-18T10:00:00Z"),
      product: { id: "prod_1", name: "RoboBuddy Personal", slug: "personal" },
    };

    mockPrisma.$transaction.mockImplementation(async (fn) =>
      fn({
        enquiry: { create: vi.fn().mockResolvedValue(createdRecord) },
        enquiryActivity: { create: vi.fn().mockResolvedValue({}) },
      })
    );

    mockPrisma.emailOutbox.create
      .mockResolvedValueOnce({ id: "out_1" })
      .mockResolvedValueOnce({ id: "out_2" });
    mockPrisma.emailOutbox.update.mockResolvedValue({});
    mockSendEmail.mockRejectedValue(new Error("SMTP timeout"));

    const result = await createEnquiry({
      name: "Priya Nair",
      email: "priya@example.com",
      phone: "",
      category: "PRODUCT",
      productSlug: "personal",
      message: "Please share details about RoboBuddy Personal.",
      consent: true,
      website: "",
    });

    expect(result.enquiry.id).toBe("enq_1");
    expect(result.notifications.customerNotification).toBe("FAILED");
    expect(result.notifications.companyNotification).toBe("FAILED");
  });

  it("archives instead of deleting a product referenced by enquiries", async () => {
    mockPrisma.enquiry.count.mockResolvedValue(2);
    mockPrisma.product.update.mockResolvedValue({
      id: "prod_1",
      name: "RoboBuddy Personal",
      slug: "personal",
      shortDescription: "Short",
      description: "Full description",
      category: "Personal",
      status: "PROTOTYPE",
      imageUrl: null,
      gallery: null,
      specifications: null,
      intendedUsers: null,
      useCases: null,
      isPublished: false,
      displayOrder: 1,
      features: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const outcome = await deleteOrArchiveProduct("prod_1");
    expect(outcome.action).toBe("archived");
    expect(mockPrisma.product.delete).not.toHaveBeenCalled();
  });
});
