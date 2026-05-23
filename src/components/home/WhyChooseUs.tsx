"use client";

import { motion } from "framer-motion";
import { Shield, Hammer, Truck, HeadphonesIcon, Palette, IndianRupee } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { AnimatedSection, FadeIn } from "@/components/ui/AnimatedSection";

const features = [
  {
    icon: Shield,
    title: `${BUSINESS.yearsInBusiness}+ Years Trust`,
    description:
      "Three decades of craftsmanship and thousands of satisfied customers across Gujarat.",
  },
  {
    icon: Hammer,
    title: "Expert Craftsmanship",
    description:
      "Skilled artisans delivering precision-built custom furniture and flawless renovations.",
  },
  {
    icon: Palette,
    title: "Custom Designs",
    description:
      "Choose from hundreds of fabrics, finishes, and configurations tailored to your space.",
  },
  {
    icon: IndianRupee,
    title: "Best Value Pricing",
    description:
      "Premium quality furniture at competitive prices — factory-direct savings for you.",
  },
  {
    icon: Truck,
    title: "Delivery & Installation",
    description:
      "Professional delivery and setup across Ahmedabad and surrounding areas.",
  },
  {
    icon: HeadphonesIcon,
    title: "After-Sales Support",
    description:
      "Dedicated support for repairs, maintenance, and warranty on all our products.",
  },
];

export function WhyChooseUs() {
  return (
    <AnimatedSection className="section-padding relative overflow-hidden bg-wood-100">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z' fill='%239a7550' fill-opacity='0.08' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="container-custom relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <span className="text-sm font-semibold uppercase tracking-widest text-accent-copper">
              Why {BUSINESS.name}
            </span>
            <h2 className="heading-section mt-2">
              Crafting Excellence for Over{" "}
              <span className="text-gradient-gold">
                {BUSINESS.yearsInBusiness} Years
              </span>
            </h2>
            <div className="wood-divider mt-4 !mx-0" />
            <p className="mt-6 text-lg leading-relaxed text-wood-600">
              Since our establishment over {BUSINESS.yearsInBusiness} years ago,
              {BUSINESS.name} has been Ahmedabad&apos;s trusted name for premium
              sofas, custom furniture, and complete furnishing solutions. We
              combine traditional craftsmanship with modern design to create
              spaces you&apos;ll love coming home to.
            </p>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mt-8 rounded-2xl border border-accent-gold/20 bg-white p-6 shadow-lg"
            >
              <p className="font-display text-2xl font-bold text-wood-900">
                &ldquo;Quality furniture isn&apos;t an expense — it&apos;s an
                investment in comfort.&rdquo;
              </p>
              <p className="mt-2 text-sm text-wood-500">
                — The {BUSINESS.name} Team
              </p>
            </motion.div>
          </FadeIn>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, i) => (
              <FadeIn key={feature.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="rounded-2xl bg-white p-6 shadow-md shadow-wood-900/5 ring-1 ring-wood-200/50 transition-shadow hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-wood-100 text-wood-700">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-wood-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-wood-500">
                    {feature.description}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
