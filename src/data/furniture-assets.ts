/**
 * Static imports for all sofa / chair / bed photos in src/assets.
 * File names must match exactly (sofa1.jpg, chair5.jpg, etc.).
 */
import type { StaticImageData } from "next/image";

import sofa1 from "@/asstes/sofa1.jpeg";
import sofa2 from "@/asstes/sofa2.jpeg";
import sofa3 from "@/asstes/sofa3.jpeg";
import sofa4 from "@/asstes/sofa4.jpeg";
import sofa5 from "@/asstes/sofa5.jpeg";
import sofa6 from "@/asstes/sofa6.jpeg";
import sofa7 from "@/asstes/sofa7.jpeg";
import sofa8 from "@/asstes/sofa8.jpeg";
import sofa9 from "@/asstes/sofa9.jpeg";
import sofa10 from "@/asstes/sofa10.jpeg";
import sofa11 from "@/asstes/sofa11.jpeg";
import sofa12 from "@/asstes/sofa12.jpeg";

import chair1 from "@/asstes/chair1.jpeg";
import chair2 from "@/asstes/chair2.jpeg";
import chair3 from "@/asstes/chair3.jpeg";
import chair5 from "@/asstes/chair5.jpeg";
import chair6 from "@/asstes/chair6.jpeg";
import chair7 from "@/asstes/chair7.jpeg";
import chair8 from "@/asstes/chair8.jpeg";

import bed from "@/asstes/bed.jpeg";
import bed1 from "@/asstes/bed1.jpeg";

export const SOFA_PHOTOS: StaticImageData[] = [
  sofa1,
  sofa2,
  sofa3,
  sofa4,
  sofa5,
  sofa6,
  sofa7,
  sofa8,
  sofa9,
  sofa10,
  sofa11,
  sofa12,
];

export const CHAIR_PHOTOS: StaticImageData[] = [
  chair1,
  chair2,
  chair3,
  chair5,
  chair6,
  chair7,
  chair8,
];

export const BED_PHOTOS: StaticImageData[] = [bed, bed1];

export function takeUnique<T>(pool: T[], count: number, used: Set<T>): T[] {
  const result: T[] = [];
  for (const item of pool) {
    if (result.length >= count) break;
    if (used.has(item)) continue;
    used.add(item);
    result.push(item);
  }
  return result;
}
