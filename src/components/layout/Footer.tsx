import Link from "next/link";
import { Armchair, MapPin, Phone, Mail, Clock } from "lucide-react";
import { BUSINESS, NAV_LINKS, toTelHref, toMailHref } from "@/lib/constants";
import { SERVICES } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-wood-950 text-cream">
      <div className="section-padding !pb-8">
        <div className="container-custom grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gold/20 text-accent-gold">
                <Armchair className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold">
                  {BUSINESS.name}
                </h3>
                <p className="text-sm text-wood-300">
                  Trusted Since {BUSINESS.yearsInBusiness}+ Years
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-wood-300">
              {BUSINESS.tagline}. Your trusted partner for premium furniture,
              custom sofas, and complete home & office furnishing solutions in
              Ahmedabad.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg font-semibold text-accent-gold">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-wood-300 transition-colors hover:text-accent-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg font-semibold text-accent-gold">
              Our Services
            </h4>
            <ul className="space-y-2">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/products#${service.id}`}
                    className="text-sm text-wood-300 transition-colors hover:text-accent-gold"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg font-semibold text-accent-gold">
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm text-wood-300">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold" />
                <div className="flex flex-col gap-1">
                  {BUSINESS.phones.map((phone) => (
                    <a
                      key={phone}
                      href={toTelHref(phone)}
                      className="hover:text-accent-gold transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent-gold" />
                <a
                  href={toMailHref(BUSINESS.email)}
                  className="hover:text-accent-gold transition-colors break-all"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold" />
                <span>{BUSINESS.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="container-custom mt-12 border-t border-wood-800 pt-8 text-center text-sm text-wood-500">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
