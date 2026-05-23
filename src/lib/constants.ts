export const BUSINESS = {
  name: "Sofa & Furnishing Co.",
  tagline: "Crafting Comfort, Building Dreams",
  yearsInBusiness: 30,
  foundedYear: 1994,
  address:
    "9, Raman Estate, Nr. Over Gota Railway Bridge, Gota, Ahmedabad - 382481",
  /** Pin near Raman Estate / Over Gota Railway Bridge, Gota (not SG Highway) */
  map: {
    lat: 23.09128,
    lng: 72.546572,
    zoom: 17,
  },
  phones: ["+91 99096 58542", "+91 90991 73811"] as const,
  email: "sofaandfurnishingco@gmail.com",
  whatsapp: "919909658542",
  hours: "Mon - Sat: 10:00 AM - 8:00 PM | Sun: 11:00 AM - 6:00 PM",
} as const;

/** Opens the device phone dialer when clicked */
export function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[\s-]/g, "")}`;
}

/** Opens the default email app (e.g. Gmail) when clicked */
export function toMailHref(email: string): string {
  return `mailto:${email}`;
}

/** Embedded map centered on the showroom in Gota */
export function getMapEmbedUrl(): string {
  const { lat, lng, zoom } = BUSINESS.map;
  return `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&hl=en&ie=UTF8&iwloc=B&output=embed`;
}

/** Opens Google Maps at the same address (for “Directions” / verify location) */
export function getGoogleMapsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address)}`;
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products & Services" },
  { href: "/contact", label: "Contact Us" },
] as const;
