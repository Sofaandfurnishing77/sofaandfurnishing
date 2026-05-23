"use client";

import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { FadeIn } from "@/components/ui/AnimatedSection";
import {
  BUSINESS,
  toTelHref,
  toMailHref,
  getMapEmbedUrl,
  getGoogleMapsUrl,
} from "@/lib/constants";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="We're Here to Help"
        title="Contact Us"
        subtitle="Visit our showroom, call us, or email us. We'd love to help you find the perfect furniture."
      />

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <FadeIn>
            <h2 className="font-display text-2xl font-bold text-wood-900">
              Get in Touch
            </h2>
            <div className="wood-divider mt-3 !mx-0 !w-16" />
            <p className="mt-4 text-wood-600">
              Reach out for quotes, custom orders, sofa repairs, or any furniture
              enquiry. Call or email us directly — we&apos;re happy to help.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wood-100 text-wood-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-wood-800">Address</p>
                  <p className="text-wood-600">{BUSINESS.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wood-100 text-wood-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-wood-800">Phone</p>
                  <div className="mt-1 flex flex-col gap-1">
                    {BUSINESS.phones.map((phone) => (
                      <a
                        key={phone}
                        href={toTelHref(phone)}
                        className="text-wood-600 hover:text-accent-copper transition-colors"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wood-100 text-wood-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-wood-800">Email</p>
                  <a
                    href={toMailHref(BUSINESS.email)}
                    className="text-wood-600 hover:text-accent-copper transition-colors break-all"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wood-100 text-wood-700">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-wood-800">
                    Business Hours
                  </p>
                  <p className="text-wood-600">{BUSINESS.hours}</p>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#20bd5a]"
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
              </a>
              <a href={toMailHref(BUSINESS.email)} className="btn-outline">
                <Mail className="h-4 w-4" />
                Send Email
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-10">
              <p className="mb-3 text-sm text-wood-600">
                Map location: {BUSINESS.address}
              </p>
              <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-wood-200">
                <iframe
                  title={`${BUSINESS.name} — ${BUSINESS.address}`}
                  src={getMapEmbedUrl()}
                  width="100%"
                  height="320"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>
              <a
                href={getGoogleMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-sm font-medium text-wood-700 hover:text-accent-copper transition-colors"
              >
                Open in Google Maps →
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
