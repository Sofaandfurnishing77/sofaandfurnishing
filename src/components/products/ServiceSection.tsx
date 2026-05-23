"use client";

import Link from "next/link";
import {
  Sofa,
  Wrench,
  Armchair,
  BedDouble,
  Home,
  Building2,
  UtensilsCrossed,
  Layers,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import type { Service } from "@/data/services";
import { ImageGallery } from "@/components/gallery/ImageGallery";
import { FadeIn } from "@/components/ui/AnimatedSection";
import { BUSINESS } from "@/lib/constants";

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

interface ServiceSectionProps {
  service: Service;
  index: number;
}

export function ServiceSection({ service, index }: ServiceSectionProps) {
  const Icon = iconMap[service.icon] || Sofa;
  const isEven = index % 2 === 0;

  return (
    <section
      id={service.id}
      className={`scroll-mt-28 section-padding ${isEven ? "bg-cream" : "bg-wood-50"}`}
    >
      <div className="container-custom">
        <FadeIn>
          <div className="mb-8 flex flex-wrap items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-wood-800 text-accent-gold shadow-lg">
              <Icon className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <span className="text-xs font-bold uppercase tracking-widest text-accent-copper">
                Service {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="heading-section mt-1">{service.title}</h2>
              <div className="wood-divider mt-3 !mx-0 !w-16" />
            </div>
          </div>
        </FadeIn>

        <div
          className={`grid items-start gap-10 lg:grid-cols-2 lg:gap-16 ${!isEven ? "lg:[direction:rtl]" : ""}`}
        >
          <FadeIn delay={0.1} className={!isEven ? "lg:[direction:ltr]" : ""}>
            <p className="text-lg leading-relaxed text-wood-600">
              {service.description}
            </p>
            <ul className="mt-6 space-y-3">
              {service.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-3 text-wood-700"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-gold" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                <MessageCircle className="h-4 w-4" />
                Enquire Now
              </Link>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}?text=Hi, I'm interested in ${encodeURIComponent(service.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-sm text-wood-400">
              {service.images.length} photos in gallery — click to enlarge
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className={!isEven ? "lg:[direction:ltr]" : ""}>
            <ImageGallery images={service.images} title={service.title} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
