"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/ui/PageHeader";
import { ServiceSection } from "@/components/products/ServiceSection";
import { SERVICES } from "@/data/services";
import { BUSINESS } from "@/lib/constants";

export default function ProductsPage() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  }, []);

  return (
    <>
      <PageHeader
        badge={`${SERVICES.length} Categories`}
        title="Products & Services"
        subtitle={`Explore our complete range of furniture solutions — each with detailed photo galleries. Trusted craftsmanship since ${BUSINESS.yearsInBusiness}+ years.`}
      />

      <section className="sticky top-[72px] z-40 border-b border-wood-200 bg-cream/95 backdrop-blur-md">
        <div className="container-custom overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex gap-2 min-w-max">
            {SERVICES.map((service, i) => (
              <motion.a
                key={service.id}
                href={`#${service.id}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full bg-wood-100 px-4 py-2 text-sm font-medium text-wood-700 transition-colors hover:bg-wood-800 hover:text-cream whitespace-nowrap"
              >
                {service.title}
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {SERVICES.map((service, index) => (
        <ServiceSection key={service.id} service={service} index={index} />
      ))}

      <section className="section-padding bg-wood-900 text-center text-cream">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Can&apos;t Find What You&apos;re Looking For?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-wood-300">
              We offer custom solutions beyond our standard catalog. Share your
              requirements and our team will create something perfect for you.
            </p>
            <Link
              href="/contact"
              className="btn-primary mt-8 !bg-accent-gold !text-wood-950 inline-flex"
            >
              Request Custom Quote
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
