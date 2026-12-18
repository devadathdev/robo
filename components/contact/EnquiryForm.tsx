"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/Feedback";
import { FormInput, FormSelect, FormTextarea } from "@/components/ui/FormInput";
import { ENQUIRY_CATEGORY_LABELS } from "@/lib/permissions";
import type { EnquiryCategoryValue, ProductDTO } from "@/types";

interface EnquiryFormProps {
  products: ProductDTO[];
  initialProductSlug?: string;
}

interface SubmissionSuccess {
  referenceCode: string;
  notifications: {
    customerNotification: "SENT" | "FAILED" | "SKIPPED";
    companyNotification: "SENT" | "FAILED" | "SKIPPED";
  };
}

export function EnquiryForm({
  products,
  initialProductSlug = "",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<EnquiryCategoryValue>(
    initialProductSlug ? "PRODUCT" : "GENERAL"
  );
  const [productSlug, setProductSlug] = useState(initialProductSlug);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          category,
          productSlug,
          message,
          consent,
          website,
        }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        const details = payload?.error?.details as
          | Record<string, string[] | undefined>
          | undefined;
        if (details) {
          const mapped: Record<string, string> = {};
          for (const [k, v] of Object.entries(details)) {
            if (v && v[0]) mapped[k] = v[0];
          }
          setFieldErrors(mapped);
        }
        setErrorMsg(
          payload?.error?.message ||
            "We could not submit your enquiry. Please review your details and try again."
        );
        return;
      }

      setSuccess({
        referenceCode: payload.data.referenceCode,
        notifications: payload.data.notifications,
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setConsent(false);
    } catch {
      setErrorMsg(
        "Network error while sending your enquiry. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    const emailDelivered =
      success.notifications.customerNotification === "SENT";

    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7 text-brand-ink"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-xl font-bold text-emerald-950">
              Enquiry received
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-emerald-900">
              Thank you for contacting RoboBuddy. Your enquiry has been saved
              with reference{" "}
              <span className="font-mono font-bold">
                {success.referenceCode}
              </span>
              .
            </p>
            <p className="mt-2 text-xs text-emerald-800">
              {emailDelivered
                ? "A confirmation email has been sent to your address."
                : "Your enquiry is safely recorded in our system. Email confirmation could not be dispatched automatically at this moment, so please keep your reference code for follow-up."}
            </p>
            <div className="mt-5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSuccess(null)}
              >
                Submit another enquiry
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {errorMsg ? (
        <ErrorMessage title="Submission could not be completed" message={errorMsg} />
      ) : null}

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormInput
          id="enquiry-name"
          label="Full Name"
          type="text"
          required
          placeholder="e.g. Aarav Sharma"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={fieldErrors.name}
        />

        <FormInput
          id="enquiry-email"
          label="Email Address"
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormInput
          id="enquiry-phone"
          label="Phone Number (Optional)"
          type="tel"
          placeholder="+91 98765 43210"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={fieldErrors.phone}
        />

        <FormSelect
          id="enquiry-category"
          label="Enquiry Category"
          required
          value={category}
          onChange={(e) => setCategory(e.target.value as EnquiryCategoryValue)}
          error={fieldErrors.category}
        >
          {(
            Object.entries(ENQUIRY_CATEGORY_LABELS) as [
              EnquiryCategoryValue,
              string,
            ][]
          ).map(([val, label]) => (
            <option key={val} value={val}>
              {label}
            </option>
          ))}
        </FormSelect>
      </div>

      <FormSelect
        id="enquiry-product"
        label="Product of Interest"
        value={productSlug}
        onChange={(e) => setProductSlug(e.target.value)}
        error={fieldErrors.productSlug}
      >
        <option value="">General / Not specific to one edition</option>
        {products.map((product) => (
          <option key={product.id} value={product.slug}>
            {product.name}
          </option>
        ))}
      </FormSelect>

      <FormTextarea
        id="enquiry-message"
        label="Message"
        required
        rows={5}
        placeholder="Tell us about your use case, organisation, or questions about RoboBuddy..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        error={fieldErrors.message}
      />

      <div>
        <label className="flex items-start gap-3 text-sm text-brand-ink">
          <input
            id="enquiry-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-brand-border text-brand-teal focus:ring-brand-teal"
          />
          <span>
            I agree that RoboBuddy may store and use my contact details to
            respond to this enquiry as explained in the{" "}
            <Link
              href="/privacy"
              className="font-semibold text-brand-teal underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.consent ? (
          <p className="mt-1 text-xs font-medium text-red-600">
            {fieldErrors.consent}
          </p>
        ) : null}
      </div>

      <Button type="submit" size="lg" loading={submitting} className="w-full sm:w-auto">
        {submitting ? "Submitting Enquiry..." : "Submit Enquiry"}
      </Button>
    </form>
  );
}
