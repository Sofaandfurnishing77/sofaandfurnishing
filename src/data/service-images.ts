import type { StaticImageData } from "next/image";
import type { ServiceImage } from "@/types/service-image";
import {
  SOFA_PHOTOS,
  CHAIR_PHOTOS,
  BED_PHOTOS,
  takeUnique,
} from "@/data/furniture-assets";

import curtains1 from "@/assets/curtains1.png";
import curtains2 from "@/assets/curtains2.jpg";
import curtains3 from "@/assets/curtains3.webp";
import curtains4 from "@/assets/curtains4.avif";
import dining1 from "@/assets/dining1.webp";
import dining2 from "@/assets/dining2.webp";
import office1 from "@/assets/office-furniture1.webp";
import office2 from "@/assets/office-furniture2.png";
import sofa1 from "@/asstes/sofa1.jpeg";

export type { ServiceImage };

const local = (
  src: StaticImageData,
  alt: string,
  fallbackSeed?: string
): ServiceImage => ({ src, alt, fallbackSeed: fallbackSeed ?? alt });

function buildFromPool(
  pool: StaticImageData[],
  count: number,
  used: Set<StaticImageData>,
  altPrefix: string
): ServiceImage[] {
  return takeUnique(pool, count, used).map((src, i) =>
    local(src, `${altPrefix} ${i + 1}`, `${altPrefix}-${i}`)
  );
}

const used = new Set<StaticImageData>();

export const DEFAULT_FALLBACK: StaticImageData = sofa1;

export const SERVICE_IMAGES: Record<string, ServiceImage[]> = {
  "custom-sofa": buildFromPool(SOFA_PHOTOS, 4, used, "Custom made sofa"),
  "sofa-repair": buildFromPool(SOFA_PHOTOS, 4, used, "Sofa repair and renovation"),
  "designer-recliner": [
    ...buildFromPool(SOFA_PHOTOS, 2, used, "Designer sofa"),
    ...buildFromPool(CHAIR_PHOTOS, 1, used, "Designer recliner chair"),
  ],
  "home-furniture": buildFromPool(SOFA_PHOTOS, 2, used, "Home furniture sofa"),
  "office-furniture": [
    local(office1, "Modern office workstation", "office-1"),
    local(office2, "Collaborative office desk and seating", "office-2"),
    ...buildFromPool(CHAIR_PHOTOS, 2, used, "Office seating"),
  ],
  "sofa-cum-bed": [
    ...buildFromPool(CHAIR_PHOTOS, 2, used, "Sofa cum bed seating"),
    ...buildFromPool(BED_PHOTOS, 2, used, "Sofa cum bed"),
  ],
  "beds-dining": [
    local(dining1, "Dining table and chairs set", "dining-1"),
    local(dining2, "Modern dining furniture", "dining-2"),
    ...buildFromPool(CHAIR_PHOTOS, 2, used, "Dining chair"),
  ],
  "curtains-blinds": [
    local(curtains1, "Floral pattern roller blind", "curtains-1"),
    local(curtains2, "Zebra blinds in modern living room", "curtains-2"),
    local(curtains3, "Window blinds installation", "curtains-3"),
    local(curtains4, "Custom window treatment", "curtains-4"),
  ],
};
