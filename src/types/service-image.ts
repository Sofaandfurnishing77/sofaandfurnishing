import type { StaticImageData } from "next/image";

export interface ServiceImage {
  src: StaticImageData | string;
  alt: string;
  /** Used if the primary src fails to load */
  fallbackSeed?: string;
}
