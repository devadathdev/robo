import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-navy-deep text-slate-300">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <Image
                src="/logos/robobuddy-mark.svg"
                alt="RoboBuddy logo"
                width={32}
                height={32}
              />
              <span className="font-display text-lg font-bold">RoboBuddy</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              One intelligent companion. Multiple possibilities. Approachable AI
              and robotics designed in India for homes, families, workplaces,
              and STEM classrooms.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-mint">
              Editions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products/personal" className="hover:text-white">
                  RoboBuddy Personal
                </Link>
              </li>
              <li>
                <Link href="/products/kids" className="hover:text-white">
                  RoboBuddy Kids
                </Link>
              </li>
              <li>
                <Link href="/products/work" className="hover:text-white">
                  RoboBuddy Work
                </Link>
              </li>
              <li>
                <Link href="/products/edu" className="hover:text-white">
                  RoboBuddy Edu
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-mint">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="hover:text-white">
                  Product Catalogue
                </Link>
              </li>
              <li>
                <Link href="/technology" className="hover:text-white">
                  Technology
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact &amp; Enquiries
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-mint">
              Legal &amp; Portal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-white">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {year} RoboBuddy. All rights reserved.</p>
          <p>
            Product visuals shown as concept renders; development status is
            documented per edition.
          </p>
        </div>
      </Container>
    </footer>
  );
}
