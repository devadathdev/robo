"use client";

import { useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/Feedback";
import { FormInput } from "@/components/ui/FormInput";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (!result || result.error) {
        // Generic message without revealing whether an email exists (TDD 6.2)
        setError("Invalid email or password. Please try again.");
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Unable to complete sign-in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-navy-deep px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white p-8 shadow-2xl">
        <div className="flex items-center gap-3">
          <Image
            src="/logos/robobuddy-mark.svg"
            alt="RoboBuddy"
            width={36}
            height={36}
          />
          <div>
            <h1 className="text-xl font-bold text-brand-ink">
              RoboBuddy Admin Portal
            </h1>
            <p className="text-xs text-brand-muted">
              Invite-only administrator sign-in
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error ? <ErrorMessage title="Sign-in failed" message={error} /> : null}

          <FormInput
            id="admin-email"
            label="Administrator Email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <FormInput
            id="admin-password"
            label="Password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button type="submit" loading={loading} className="w-full" size="lg">
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-6 border-t border-brand-border pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-brand-teal hover:underline"
          >
            &larr; Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
