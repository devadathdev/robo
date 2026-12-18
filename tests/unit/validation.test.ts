import { describe, expect, it } from "vitest";
import {
  createEnquirySchema,
  createProductSchema,
} from "@/lib/validation";
import {
  hasPermission,
  isValidEnquiryStatusTransition,
  isValidProductStatus,
} from "@/lib/permissions";

describe("Validation & Permissions Unit Tests", () => {
  it("validates a valid product payload", () => {
    const res = createProductSchema.safeParse({
      name: "RoboBuddy Personal",
      slug: "personal",
      shortDescription: "An intelligent companion for everyday life.",
      description:
        "RoboBuddy Personal helps households manage daily reminders and voice interactions.",
      category: "Personal & Home",
      status: "PROTOTYPE",
      isPublished: true,
      displayOrder: 1,
      features: [
        {
          title: "Voice Interaction",
          description: "Hands-free spoken conversation.",
          isProposed: true,
        },
      ],
    });
    expect(res.success).toBe(true);
  });

  it("rejects invalid product slug", () => {
    const res = createProductSchema.safeParse({
      name: "RoboBuddy Test",
      slug: "Invalid Slug!",
      shortDescription: "Short description here.",
      description: "Detailed description of the product edition.",
      category: "Personal",
    });
    expect(res.success).toBe(false);
  });

  it("requires privacy consent and blocks honeypot spam on enquiry", () => {
    const missingConsent = createEnquirySchema.safeParse({
      name: "Aarav",
      email: "aarav@example.com",
      category: "PRODUCT",
      productSlug: "personal",
      message: "Interested in learning more about RoboBuddy Personal.",
      consent: false,
      website: "",
    });
    expect(missingConsent.success).toBe(false);

    const spamTriggered = createEnquirySchema.safeParse({
      name: "Bot",
      email: "bot@example.com",
      category: "GENERAL",
      message: "Automated message content here.",
      consent: true,
      website: "https://spam.example.com",
    });
    expect(spamTriggered.success).toBe(false);
  });

  it("enforces role-based permissions accurately", () => {
    expect(hasPermission("SUPER_ADMIN", "admins:manage")).toBe(true);
    expect(hasPermission("EDITOR", "products:manage")).toBe(true);
    expect(hasPermission("EDITOR", "admins:manage")).toBe(false);
    expect(hasPermission("SUPPORT", "enquiries:view")).toBe(true);
    expect(hasPermission("SUPPORT", "enquiries:update")).toBe(true);
    expect(hasPermission("SUPPORT", "products:manage")).toBe(false);
    expect(hasPermission("SUPPORT", "faqs:manage")).toBe(false);
  });

  it("checks product and enquiry status transitions", () => {
    expect(isValidProductStatus("PROTOTYPE")).toBe(true);
    expect(isValidProductStatus("SHIPPED")).toBe(false);

    expect(isValidEnquiryStatusTransition("NEW", "CONTACTED")).toBe(true);
    expect(isValidEnquiryStatusTransition("COMPLETED", "NEW")).toBe(false);
    expect(isValidEnquiryStatusTransition("ARCHIVED", "IN_PROGRESS")).toBe(
      true
    );
  });
});
