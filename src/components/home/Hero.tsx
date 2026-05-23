"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Sparkles } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-wood-950">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80&auto=format&fit=crop"
          alt="Luxury furniture showroom"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-wood-950 via-wood-950/90 to-wood-950/60" />
        <div className="absolute inset-0 bg-hero-pattern" />
      </div>

      <div className="container-custom relative flex min-h-screen items-center px-4 pt-24 pb-16 sm:px-6 lg:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-gold/30 bg-accent-gold/10 px-4 py-2"
            >
              <Award className="h-4 w-4 text-accent-gold" />
              <span className="text-sm font-medium text-accent-gold">
                Trusted Since {BUSINESS.yearsInBusiness}+ Years in Ahmedabad
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="font-display text-5xl font-bold leading-tight text-cream sm:text-6xl lg:text-7xl"
            >
              Crafting Comfort
              <br />
              <span className="text-gradient-gold">For Every Home</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-wood-300"
            >
              Welcome to <strong className="text-cream">{BUSINESS.name}</strong>{" "}
              — your destination for custom sofas, designer furniture, home &
              office furnishing, and expert sofa renovation in Gujarat.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link href="/products" className="btn-primary group">
                Explore Our Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/30 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-cream transition-all hover:border-cream hover:bg-cream/10"
              >
                Contact Us
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex flex-wrap gap-8 border-t border-wood-700/50 pt-8"
            >
              {[
                { value: `${BUSINESS.yearsInBusiness}+`, label: "Years Experience" },
                { value: "8+", label: "Service Categories" },
                { value: "5000+", label: "Happy Customers" },
              ].map((stat, i) => (
                <div key={stat.label}>
                  <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="font-display text-3xl font-bold text-accent-gold"
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-sm text-wood-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/10">
              <Image
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80&auto=format&fit=crop"
                alt="Premium designer sofa"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 rounded-2xl bg-cream p-5 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gold/20">
                  <Sparkles className="h-6 w-6 text-accent-copper" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-wood-900">
                    Premium Quality
                  </p>
                  <p className="text-sm text-wood-500">Handcrafted with care</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -top-4 -right-4 rounded-2xl border border-accent-gold/30 bg-wood-800 px-5 py-3 shadow-xl"
            >
              <p className="text-xs uppercase tracking-widest text-accent-gold">
                Since {BUSINESS.foundedYear}
              </p>
              <p className="font-display text-xl font-bold text-cream">
                Family Owned
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-cream/30 p-1.5"
        >
          <div className="h-2 w-1 rounded-full bg-accent-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
