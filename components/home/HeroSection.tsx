import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { RoboBuddyVisual } from "@/components/home/RoboBuddyVisual";
import type { HeroContentData } from "@/types";

export function HeroSection({ hero }: { hero: HeroContentData }) {
  return (
    <section className="relative overflow-hidden bg-brand-navy-deep py-16 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-cyan/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-brand-mint/10 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-brand-mint/30 bg-brand-mint/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-mint">
              {hero.badge}
            </span>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-mint px-6 py-3.5 text-sm font-bold text-brand-navy-deep shadow-lg transition hover:brightness-95"
              >
                {hero.primaryCtaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                {hero.secondaryCtaLabel}
              </Link>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-left">
              <div>
                <dt className="text-xs text-slate-400">Product Editions</dt>
                <dd className="mt-1 font-display text-xl font-bold text-white">
                  4 Contexts
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Primary Market</dt>
                <dd className="mt-1 font-display text-xl font-bold text-white">
                  India
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Transparency</dt>
                <dd className="mt-1 font-display text-xl font-bold text-brand-mint">
                  Live Status
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <RoboBuddyVisual caption={hero.visualCaption} />
          </div>
        </div>
      </Container>
    </section>
  );
}
