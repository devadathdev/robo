import { Resend } from "resend";
import { EmailStatus, EmailType } from "@prisma/client";
import { prisma } from "@/lib/db";
import { ENQUIRY_CATEGORY_LABELS } from "@/lib/permissions";
import type { EnquiryCategoryValue } from "@/types";

export interface EnquiryEmailContext {
  enquiryId: string;
  referenceCode: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string | null;
  category: EnquiryCategoryValue;
  productName?: string | null;
  message: string;
  createdAt: Date;
}

export interface EmailDispatchSummary {
  customerNotification: "SENT" | "FAILED" | "SKIPPED";
  companyNotification: "SENT" | "FAILED" | "SKIPPED";
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;
  return new Resend(apiKey);
}

async function deliverAndRecord(params: {
  enquiryId: string;
  recipient: string;
  type: EmailType;
  subject: string;
  html: string;
  payload: Record<string, unknown>;
  resend: Resend | null;
  from: string;
}): Promise<"SENT" | "FAILED" | "SKIPPED"> {
  const outbox = await prisma.emailOutbox.create({
    data: {
      enquiryId: params.enquiryId,
      recipient: params.recipient,
      type: params.type,
      subject: params.subject,
      payload: params.payload as object,
      status: EmailStatus.PENDING,
      attempts: 0,
    },
  });

  if (!params.resend) {
    await prisma.emailOutbox.update({
      where: { id: outbox.id },
      data: {
        status: EmailStatus.FAILED,
        attempts: 1,
        lastError: "RESEND_API_KEY is not configured",
      },
    });
    return "SKIPPED";
  }

  try {
    const result = await params.resend.emails.send({
      from: params.from,
      to: params.recipient,
      subject: params.subject,
      html: params.html,
    });

    if (result.error) {
      await prisma.emailOutbox.update({
        where: { id: outbox.id },
        data: {
          status: EmailStatus.FAILED,
          attempts: 1,
          lastError: result.error.message,
        },
      });
      return "FAILED";
    }

    await prisma.emailOutbox.update({
      where: { id: outbox.id },
      data: {
        status: EmailStatus.SENT,
        attempts: 1,
        sentAt: new Date(),
      },
    });
    return "SENT";
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown email error";
    await prisma.emailOutbox.update({
      where: { id: outbox.id },
      data: {
        status: EmailStatus.FAILED,
        attempts: 1,
        lastError: message,
      },
    });
    return "FAILED";
  }
}

/**
 * Records outbox items and attempts delivery of customer confirmation and company notification.
 * Failures never throw or roll back the saved enquiry.
 */
export async function sendEnquiryNotifications(
  ctx: EnquiryEmailContext
): Promise<EmailDispatchSummary> {
  const resend = getResendClient();
  const from = process.env.CONTACT_FROM?.trim() || "RoboBuddy <noreply@robobuddy.in>";
  const companyTo = process.env.CONTACT_TO?.trim() || "hello@robobuddy.in";
  const categoryLabel = ENQUIRY_CATEGORY_LABELS[ctx.category] ?? ctx.category;
  const productLabel = ctx.productName || "Not specified";

  const customerHtml = `
    <div style="font-family: Arial, sans-serif; color: #162229; line-height: 1.6;">
      <h2 style="color: #0F4C5C;">Thank you for contacting RoboBuddy</h2>
      <p>Hi ${escapeHtml(ctx.customerName)},</p>
      <p>We have received your enquiry and logged it with our team.</p>
      <ul>
        <li><strong>Reference:</strong> ${escapeHtml(ctx.referenceCode)}</li>
        <li><strong>Category:</strong> ${escapeHtml(categoryLabel)}</li>
        <li><strong>Product of interest:</strong> ${escapeHtml(productLabel)}</li>
      </ul>
      <p>Our team will review your message and respond shortly.</p>
      <p style="color: #4b5563; font-size: 13px;">RoboBuddy — One intelligent companion. Multiple possibilities.</p>
    </div>
  `;

  const companyHtml = `
    <div style="font-family: Arial, sans-serif; color: #162229; line-height: 1.6;">
      <h2 style="color: #0F4C5C;">New RoboBuddy Enquiry (${escapeHtml(ctx.referenceCode)})</h2>
      <ul>
        <li><strong>Name:</strong> ${escapeHtml(ctx.customerName)}</li>
        <li><strong>Email:</strong> ${escapeHtml(ctx.customerEmail)}</li>
        <li><strong>Phone:</strong> ${escapeHtml(ctx.customerPhone || "Not provided")}</li>
        <li><strong>Category:</strong> ${escapeHtml(categoryLabel)}</li>
        <li><strong>Product of interest:</strong> ${escapeHtml(productLabel)}</li>
        <li><strong>Submitted at:</strong> ${escapeHtml(ctx.createdAt.toISOString())}</li>
      </ul>
      <p><strong>Message:</strong></p>
      <blockquote style="border-left: 3px solid #2EC4B6; padding-left: 12px; margin-left: 0;">
        ${escapeHtml(ctx.message).replaceAll("\n", "<br />")}
      </blockquote>
    </div>
  `;

  const customerNotification = await deliverAndRecord({
    enquiryId: ctx.enquiryId,
    recipient: ctx.customerEmail,
    type: EmailType.CUSTOMER_CONFIRMATION,
    subject: `RoboBuddy Enquiry Received — ${ctx.referenceCode}`,
    html: customerHtml,
    payload: {
      referenceCode: ctx.referenceCode,
      category: categoryLabel,
      productName: productLabel,
    },
    resend,
    from,
  });

  const companyNotification = await deliverAndRecord({
    enquiryId: ctx.enquiryId,
    recipient: companyTo,
    type: EmailType.COMPANY_NOTIFICATION,
    subject: `[RoboBuddy Enquiry] ${categoryLabel} — ${ctx.referenceCode}`,
    html: companyHtml,
    payload: {
      referenceCode: ctx.referenceCode,
      customerName: ctx.customerName,
      customerEmail: ctx.customerEmail,
      category: categoryLabel,
      productName: productLabel,
    },
    resend,
    from,
  });

  return { customerNotification, companyNotification };
}
