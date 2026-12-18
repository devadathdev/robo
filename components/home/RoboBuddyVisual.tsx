"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Sparkles, ShieldCheck, Briefcase, GraduationCap } from "lucide-react";
import { ConceptImage } from "@/components/ui/ConceptImage";

const EDITION_MODES = [
  {
    slug: "personal",
    label: "Personal",
    status: "Prototype",
    mood: "Voice assistant, reminders & everyday companion",
    image: "/images/robobuddy-personal-scene.webp",
    fallbackImage: "/images/robobuddy-personal-concept.svg",
    icon: Sparkles,
  },
  {
    slug: "kids",
    label: "Kids",
    status: "In Development",
    mood: "Guided stories, quizzes & STEM discovery",
    image: "/images/robobuddy-kids-scene.webp",
    fallbackImage: "/images/robobuddy-kids-concept.svg",
    icon: ShieldCheck,
  },
  {
    slug: "work",
    label: "Work",
    status: "Concept",
    mood: "Workplace info & connected desk assistant",
    image: "/images/robobuddy-work-scene.webp",
    fallbackImage: "/images/robobuddy-work-concept.svg",
    icon: Briefcase,
  },
  {
    slug: "edu",
    label: "Edu",
    status: "Prototype",
    mood: "Classroom & robotics lab companion",
    image: "/images/robobuddy-edu-scene.webp",
    fallbackImage: "/images/robobuddy-edu-concept.svg",
    icon: GraduationCap,
  },
] as const;

export function RoboBuddyVisual({ caption }: { caption: string }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = EDITION_MODES[selectedIndex];

  return (
    <div className="relative rounded-3xl border border-white/15 bg-brand-navy p-5 shadow-2xl sm:p-6">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-mint/30 bg-brand-mint/10 px-3 py-1 font-semibold text-brand-mint">
          <span className="h-2 w-2 rounded-full bg-brand-mint animate-pulse-soft" />
          Concept Visualisation
        </span>
        <span className="rounded-full bg-white/10 px-3 py-1 font-medium text-slate-200">
          Status: {current.status}
        </span>
      </div>

      <div className="my-4 overflow-hidden rounded-2xl border border-white/10 bg-brand-navy-deep">
        <div className="relative aspect-[16/10] w-full">
          <ConceptImage
            key={current.image}
            src={current.image}
            fallbackSrc={current.fallbackImage}
            alt={`RoboBuddy ${current.label} concept render`}
            fill
            priority={selectedIndex === 0}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5">
          <p className="text-sm font-semibold text-white">
            RoboBuddy {current.label}
          </p>
          <p className="text-xs text-slate-300">{current.mood}</p>
        </div>
      </div>

      <div
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        role="tablist"
        aria-label="Preview RoboBuddy editions"
      >
        {EDITION_MODES.map((mode, idx) => {
          const Icon = mode.icon;
          const active = idx === selectedIndex;
          return (
            <button
              key={mode.slug}
              type="button"
              role="tab"
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              ref={(element) => { tabs.current[idx] = element; }}
              onKeyDown={(event) => {
                let next: number;
                if (event.key === "ArrowRight") next = (idx + 1) % EDITION_MODES.length;
                else if (event.key === "ArrowLeft") next = (idx - 1 + EDITION_MODES.length) % EDITION_MODES.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = EDITION_MODES.length - 1;
                else return;
                event.preventDefault();
                setSelectedIndex(next);
                tabs.current[next]?.focus();
              }}
              onClick={() => setSelectedIndex(idx)}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                active
                  ? "bg-brand-mint text-brand-navy-deep"
                  : "bg-white/10 text-slate-200 hover:bg-white/15"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {mode.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-slate-300">{caption}</p>
        <Link
          href={`/products/${current.slug}`}
          className="shrink-0 text-xs font-semibold text-brand-mint hover:underline"
        >
          View {current.label} &rarr;
        </Link>
      </div>
    </div>
  );
}
