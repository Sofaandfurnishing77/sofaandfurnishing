"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  Users,
  Target,
  Heart,
  MapPin,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  AnimatedSection,
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { BUSINESS } from "@/lib/constants";

const milestones = [
  { year: "1994", event: "Sofa & Furnishing Co. founded in Ahmedabad, Gujarat" },
  { year: "2000", event: "Expanded into custom sofa manufacturing" },
  { year: "2008", event: "Added office furniture division" },
  { year: "2015", event: "Launched curtains & window blinds services" },
  { year: "2020", event: "Renovated SG Highway showroom" },
  { year: "Today", event: `${BUSINESS.yearsInBusiness}+ years of trusted service` },
];

const values = [
  {
    icon: Award,
    title: "Quality First",
    description:
      "We never compromise on materials, craftsmanship, or finishing — every piece meets our high standards.",
  },
  {
    icon: Heart,
    title: "Customer Centric",
    description:
      "Your satisfaction drives everything we do, from design consultation to after-sales support.",
  },
  {
    icon: Target,
    title: "Honest Pricing",
    description:
      "Transparent quotes with no hidden charges. Premium furniture at fair, competitive prices.",
  },
  {
    icon: Users,
    title: "Skilled Team",
    description:
      "Experienced craftsmen, designers, and support staff dedicated to bringing your vision to life.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge={`Since ${BUSINESS.yearsInBusiness}+ Years`}
        title={`About ${BUSINESS.name}`}
        subtitle="Three decades of passion, craftsmanship, and trust — building Ahmedabad's finest furniture experiences."
      />

      <AnimatedSection className="section-padding">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn>
              <span className="text-sm font-semibold uppercase tracking-widest text-accent-copper">
                Our Story
              </span>
              <h2 className="heading-section mt-2">
                A Legacy of{" "}
                <span className="text-gradient-gold">Comfort & Craft</span>
              </h2>
              <div className="wood-divider mt-4 !mx-0" />
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-wood-600">
                <p>
                  For over <strong>{BUSINESS.yearsInBusiness} years</strong>,{" "}
                  {BUSINESS.name} has been at the heart of Ahmedabad&apos;s
                  furniture industry. What began as a small workshop has grown
                  into a trusted destination for custom sofas, furniture
                  renovation, and complete home and office furnishing solutions.
                </p>
                <p>
                  Located at Gota near Over Gota Railway Bridge, our showroom
                  showcases the finest in designer sofas, recliners, beds,
                  dining sets, office furniture, and window treatments — all
                  backed by our commitment to quality and customer satisfaction.
                </p>
                <p>
                  We believe great furniture transforms lives. Whether you need
                  a bespoke sofa, a quick repair, or a complete room makeover,
                  our team is here to deliver excellence at every step.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl bg-wood-50 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-gold" />
                  <div>
                    <p className="text-sm font-semibold text-wood-800">
                      Our Location
                    </p>
                    <p className="text-sm text-wood-500">{BUSINESS.address}</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80&auto=format&fit=crop"
                    alt="Sofa and Furnishing craftsmanship"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="absolute -bottom-6 -right-6 rounded-2xl bg-wood-800 p-6 text-cream shadow-xl sm:-right-8"
                >
                  <p className="font-display text-4xl font-bold text-accent-gold">
                    {BUSINESS.yearsInBusiness}+
                  </p>
                  <p className="text-sm text-wood-300">Years of Excellence</p>
                </motion.div>
              </div>
            </FadeIn>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-wood-100">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="heading-section">Our Core Values</h2>
            <div className="wood-divider mt-4" />
          </div>
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="rounded-2xl bg-white p-6 text-center shadow-md"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-wood-100 text-wood-700">
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-wood-900">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm text-wood-500">
                    {value.description}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="heading-section">Our Journey</h2>
            <div className="wood-divider mt-4" />
          </div>
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-wood-200 sm:left-1/2 sm:-translate-x-px" />
            {milestones.map((milestone, i) => (
              <FadeIn key={milestone.year} delay={i * 0.1}>
                <div
                  className={`relative mb-8 flex items-center gap-8 sm:mb-12 ${
                    i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`hidden flex-1 sm:block ${i % 2 === 0 ? "text-right" : "text-left"}`}
                  >
                    {i % 2 === 0 && (
                      <div className="rounded-xl bg-wood-50 p-4 inline-block">
                        <p className="font-display text-lg font-semibold text-wood-900">
                          {milestone.event}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-gold text-xs font-bold text-wood-950 ring-4 ring-cream">
                    {i + 1}
                  </div>
                  <div className="flex-1 sm:hidden">
                    <p className="font-display text-xl font-bold text-accent-gold">
                      {milestone.year}
                    </p>
                    <p className="text-wood-600">{milestone.event}</p>
                  </div>
                  <div
                    className={`hidden flex-1 sm:block ${i % 2 !== 0 ? "text-right" : "text-left"}`}
                  >
                    {i % 2 !== 0 ? (
                      <div className="rounded-xl bg-wood-50 p-4 inline-block">
                        <p className="font-display text-lg font-semibold text-wood-900">
                          {milestone.event}
                        </p>
                      </div>
                    ) : (
                      <p className="font-display text-2xl font-bold text-accent-gold">
                        {milestone.year}
                      </p>
                    )}
                  </div>
                  {i % 2 === 0 && (
                    <div className="hidden flex-1 sm:block sm:text-left">
                      <p className="font-display text-2xl font-bold text-accent-gold">
                        {milestone.year}
                      </p>
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="section-padding bg-wood-800 text-center text-cream">
        <div className="container-custom">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Experience the {BUSINESS.name} Difference
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-wood-300">
            Visit our showroom or browse our products & services online.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/products" className="btn-primary !bg-accent-gold !text-wood-950">
              View Products
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border-2 border-cream/30 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-cream hover:bg-cream/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
