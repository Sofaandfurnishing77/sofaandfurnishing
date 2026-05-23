"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import type { ServiceImage } from "@/types/service-image";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import { DEFAULT_FALLBACK } from "@/data/service-images";

interface ImageGalleryProps {
  images: ServiceImage[];
  title: string;
}

export function ImageGallery({ images, title }: ImageGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxSrc, setLightboxSrc] = useState<
    StaticImageData | string | null
  >(null);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxSrc(images[index].src);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setLightboxSrc(null);
  };

  const goNext = () => {
    if (lightboxIndex === null) return;
    const next = (lightboxIndex + 1) % images.length;
    setLightboxIndex(next);
    setLightboxSrc(images[next].src);
  };

  const goPrev = () => {
    if (lightboxIndex === null) return;
    const prev = (lightboxIndex - 1 + images.length) % images.length;
    setLightboxIndex(prev);
    setLightboxSrc(images[prev].src);
  };

  const currentLightboxImage =
    lightboxIndex !== null ? images[lightboxIndex] : null;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
        {images.map((image, index) => (
          <motion.button
            key={`${index}-${image.alt}`}
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            whileHover={{ scale: 1.03 }}
            onClick={() => openLightbox(index)}
            className={`group relative overflow-hidden rounded-xl bg-wood-100 focus:outline-none focus:ring-2 focus:ring-accent-gold ${
              index === 0
                ? "col-span-2 row-span-2 aspect-[4/3] sm:aspect-auto sm:min-h-[280px]"
                : "aspect-square"
            }`}
          >
            <GalleryImage
              image={image}
              index={index}
              sizes={
                index === 0
                  ? "(max-width: 640px) 100vw, 50vw"
                  : "(max-width: 640px) 50vw, 33vw"
              }
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-wood-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-wood-800 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
              <ZoomIn className="h-4 w-4" />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && lightboxSrc && currentLightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-wood-950/95 p-4 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Close gallery"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative h-[70vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxSrc}
                alt={currentLightboxImage.alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
                onError={() => {
                  if (DEFAULT_FALLBACK) {
                    setLightboxSrc(DEFAULT_FALLBACK);
                  }
                }}
              />
              <p className="absolute -bottom-10 left-0 right-0 text-center text-sm text-wood-300">
                {title} — {currentLightboxImage.alt} ({lightboxIndex + 1}/
                {images.length})
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
