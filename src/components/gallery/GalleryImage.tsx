"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import type { ServiceImage } from "@/types/service-image";
import { DEFAULT_FALLBACK } from "@/data/service-images";

interface GalleryImageProps {
  image: ServiceImage;
  index: number;
  sizes: string;
  className?: string;
  priority?: boolean;
}

export function GalleryImage({
  image,
  index,
  sizes,
  className = "object-cover",
  priority = false,
}: GalleryImageProps) {
  const [src, setSrc] = useState<StaticImageData | string>(image.src);
  const [failed, setFailed] = useState(false);

  return (
    <Image
      src={src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => {
        if (failed) return;
        setFailed(true);
        if (DEFAULT_FALLBACK && src !== DEFAULT_FALLBACK) {
          setSrc(DEFAULT_FALLBACK);
        }
      }}
    />
  );
}
