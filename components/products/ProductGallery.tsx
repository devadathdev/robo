"use client";

import { useState } from "react";
import { ConceptImage } from "@/components/ui/ConceptImage";
import type { ProductGalleryItem } from "@/types";

interface ProductGalleryProps {
  productName: string;
  primaryImage: string | null;
  gallery: ProductGalleryItem[] | null;
}

const DEFAULT_FALLBACK_SVG = "/images/robobuddy-personal-concept.svg";

export function ProductGallery({
  productName,
  primaryImage,
  gallery,
}: ProductGalleryProps) {
  const items: ProductGalleryItem[] =
    gallery && gallery.length > 0
      ? gallery
      : [
          {
            url: primaryImage || DEFAULT_FALLBACK_SVG,
            alt: `${productName} concept render`,
            isConceptRender: true,
          },
        ];

  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-brand-border bg-brand-navy-deep shadow-soft">
        <ConceptImage
          key={current.url}
          src={current.url}
          fallbackSrc={DEFAULT_FALLBACK_SVG}
          alt={current.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        {current.isConceptRender !== false ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-brand-navy-deep/85 px-3 py-1 text-xs font-medium text-brand-mint backdrop-blur-sm">
            Concept visualisation — subject to hardware iteration
          </span>
        ) : null}
      </div>

      {items.length > 1 ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item, idx) => (
            <button
              key={`${item.url}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative h-16 w-24 overflow-hidden rounded-xl border-2 transition ${
                idx === activeIndex
                  ? "border-brand-teal"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <ConceptImage
                src={item.url}
                fallbackSrc={DEFAULT_FALLBACK_SVG}
                alt={item.alt}
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
