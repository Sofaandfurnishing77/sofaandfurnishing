"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";
import { BUSINESS, toTelHref } from "@/lib/constants";

export function CTASection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-wood-800 px-8 py-16 text-center sm:px-16"
        >
          <div className="absolute inset-0 bg-hero-pattern opacity-60" />
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent-gold/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent-copper/10 blur-3xl" />

          <div className="relative">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent-gold">
              Visit Our Showroom
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-cream sm:text-4xl lg:text-5xl">
              Ready to Transform Your Space?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-wood-300">
              Visit us at Gota, Ahmedabad or call for a free consultation.
              Let our {BUSINESS.yearsInBusiness}+ years of expertise help you
              find the perfect furniture.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary !bg-accent-gold !text-wood-950 hover:!bg-accent-gold/90">
                Get Free Quote
              </Link>
              {BUSINESS.phones.map((phone) => (
                <a
                  key={phone}
                  href={toTelHref(phone)}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-cream/30 px-6 py-3.5 text-sm font-semibold text-cream transition-all hover:border-cream hover:bg-cream/10 sm:px-8"
                >
                  <Phone className="h-4 w-4" />
                  {phone}
                </a>
              ))}
            </div>

            <p className="mt-6 flex items-center justify-center gap-2 text-sm text-wood-400">
              <MapPin className="h-4 w-4 text-accent-gold" />
              {BUSINESS.address}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
