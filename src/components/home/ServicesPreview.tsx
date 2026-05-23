"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import {
  Sofa,
  Wrench,
  Armchair,
  BedDouble,
  Home,
  Building2,
  UtensilsCrossed,
  Layers,
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sofa,
  Wrench,
  Armchair,
  BedDouble,
  Home,
  Building2,
  UtensilsCrossed,
  Layers,
};

export function ServicesPreview() {
  return (
    <AnimatedSection className="section-padding bg-cream">
      <div className="container-custom">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-copper">
            What We Offer
          </span>
          <h2 className="heading-section mt-2">Products & Services</h2>
          <div className="wood-divider mt-4" />
          <p className="mx-auto mt-4 max-w-2xl text-wood-600">
            From custom-crafted sofas to complete home and office furnishing —
            explore our full range of premium furniture solutions.
          </p>
        </div>

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon] || Sofa;
            return (
              <StaggerItem key={service.id}>
                <Link
                  href={`/products#${service.id}`}
                  className="card-elevated group flex h-full flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <GalleryImage
                      image={service.images[0]}
                      index={0}
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-wood-950/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-gold/90 text-wood-950">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-semibold text-wood-900 group-hover:text-accent-copper transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-wood-500 line-clamp-2">
                      {service.shortDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-wood-700 group-hover:text-accent-gold transition-colors">
                      View Gallery
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link href="/products" className="btn-primary">
            View All Products & Services
          </Link>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
