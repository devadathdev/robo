"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

interface ConceptImageProps extends Omit<ImageProps, "src" | "onError"> {
  src: string;
  fallbackSrc: string;
}

export function ConceptImage({
  src,
  fallbackSrc,
  alt,
  ...rest
}: ConceptImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      {...rest}
      src={imgSrc}
      alt={alt}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
    />
  );
}
