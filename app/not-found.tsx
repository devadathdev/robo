import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center py-20">
        <Container className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-teal">
            404 — Page Not Found
          </p>
          <h1 className="mt-3 text-4xl font-bold text-brand-ink sm:text-5xl">
            We could not find that RoboBuddy page
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-brand-muted">
            The page you requested may have moved or is no longer published.
            Explore our companion editions or contact our team directly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-brand-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-teal-dark"
            >
              Back to Home
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-xl border border-brand-border bg-white px-6 py-3 text-sm font-semibold text-brand-ink transition hover:border-brand-teal"
            >
              Explore Products
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
