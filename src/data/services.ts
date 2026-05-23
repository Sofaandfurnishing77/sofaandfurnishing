import { SERVICE_IMAGES } from "@/data/service-images";
import type { ServiceImage } from "@/types/service-image";

export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  icon: string;
  images: ServiceImage[];
  highlights: string[];
}

export const SERVICES: Service[] = [
  {
    id: "custom-sofa",
    title: "Custom Made Sofa & Furniture",
    slug: "custom-made-sofa-furniture",
    shortDescription:
      "Bespoke sofas and furniture tailored to your space, style, and comfort preferences.",
    description:
      "At Sofa & Furnishing Co., we bring your vision to life with fully custom-made sofas and furniture. Choose your fabric, dimensions, cushioning, and finish — our skilled craftsmen deliver pieces that fit perfectly in your home or office. With over 30 years of expertise, every custom order reflects quality craftsmanship and lasting durability.",
    icon: "Sofa",
    highlights: [
      "Made-to-measure dimensions",
      "Premium fabric & leather options",
      "Expert craftsmanship",
      "Free design consultation",
    ],
    images: SERVICE_IMAGES["custom-sofa"],
  },
  {
    id: "sofa-repair",
    title: "Sofa Repairing & Renovation",
    slug: "sofa-repairing-renovation",
    shortDescription:
      "Restore your beloved sofas to like-new condition with expert repair and reupholstery.",
    description:
      "Don't replace — renovate! Our sofa repairing and renovation services breathe new life into worn furniture. From spring replacement and frame repair to complete reupholstery and cushion refilling, we restore comfort, structure, and beauty at a fraction of the cost of buying new.",
    icon: "Wrench",
    highlights: [
      "Frame & spring repair",
      "Complete reupholstery",
      "Cushion refilling",
      "Same-week service available",
    ],
    images: SERVICE_IMAGES["sofa-repair"],
  },
  {
    id: "designer-recliner",
    title: "Designer & Recliner Sofas",
    slug: "designer-recliner-sofas",
    shortDescription:
      "Luxurious designer and recliner sofas that blend style with ultimate relaxation.",
    description:
      "Discover our curated collection of designer and recliner sofas — where luxury meets functionality. From sleek contemporary designs to plush power recliners, each piece is selected for superior comfort, premium materials, and statement-making aesthetics for your living space.",
    icon: "Armchair",
    highlights: [
      "Premium designer brands",
      "Manual & power recliners",
      "Ergonomic lumbar support",
      "Multiple size configurations",
    ],
    images: SERVICE_IMAGES["designer-recliner"],
  },
  {
    id: "sofa-cum-bed",
    title: "Sofa Cum Beds",
    slug: "sofa-cum-beds",
    shortDescription:
      "Space-saving sofa beds perfect for guest rooms, studios, and compact living spaces.",
    description:
      "Maximize your space without compromising on style or comfort. Our sofa cum beds convert effortlessly from stylish daytime seating to comfortable nighttime beds. Ideal for apartments, guest rooms, and multi-purpose spaces — available in various mechanisms, sizes, and upholstery options.",
    icon: "BedDouble",
    highlights: [
      "Easy pull-out & click-clack mechanisms",
      "High-density mattress options",
      "Compact & full-size variants",
      "Durable conversion hardware",
    ],
    images: SERVICE_IMAGES["sofa-cum-bed"],
  },
  {
    id: "home-furniture",
    title: "Home Furniture",
    slug: "home-furniture",
    shortDescription:
      "Complete home furnishing solutions — living, bedroom, storage, and décor essentials.",
    description:
      "Transform every corner of your home with our comprehensive home furniture range. From elegant living room sets and cozy bedroom furniture to smart storage solutions and accent pieces — we help you create harmonious, comfortable spaces that reflect your personal style.",
    icon: "Home",
    highlights: [
      "Living & bedroom sets",
      "Wardrobes & storage units",
      "TV units & showcases",
      "Coordinated room packages",
    ],
    images: SERVICE_IMAGES["home-furniture"],
  },
  {
    id: "office-furniture",
    title: "Office Furniture",
    slug: "office-furniture",
    shortDescription:
      "Professional office furniture — desks, chairs, workstations, and conference setups.",
    description:
      "Equip your workplace for productivity and professionalism. Our office furniture range includes ergonomic chairs, executive desks, modular workstations, conference tables, and storage systems — designed for comfort during long work hours and a polished corporate image.",
    icon: "Building2",
    highlights: [
      "Ergonomic office chairs",
      "Executive & staff desks",
      "Modular workstations",
      "Conference room setups",
    ],
    images: SERVICE_IMAGES["office-furniture"],
  },
  {
    id: "beds-dining",
    title: "Beds, Dining Tables & Chairs",
    slug: "beds-dining-tables-chairs",
    shortDescription:
      "Quality beds, dining sets, and chairs crafted for comfort, durability, and timeless appeal.",
    description:
      "From king-size beds and bunk beds to elegant dining tables with matching chairs — our collection covers every essential piece for restful sleep and memorable meals. Choose from solid wood, engineered wood, and upholstered options in classic and contemporary designs.",
    icon: "UtensilsCrossed",
    highlights: [
      "King, queen & single beds",
      "Solid wood dining sets",
      "Upholstered dining chairs",
      "Mattress pairing available",
    ],
    images: SERVICE_IMAGES["beds-dining"],
  },
  {
    id: "curtains-blinds",
    title: "Curtains & Window Blinds",
    slug: "curtains-window-blinds",
    shortDescription:
      "Premium curtains, drapes, and window blinds to complete your interior with elegance.",
    description:
      "Finish your interiors with our stunning curtains and window blinds collection. From sheer drapes and blackout curtains to roller blinds, vertical blinds, and motorized options — we offer custom measurements, professional installation, and a wide range of fabrics and patterns.",
    icon: "Layers",
    highlights: [
      "Custom measurement & fitting",
      "Blackout & sheer options",
      "Roller & vertical blinds",
      "Motorized blind systems",
    ],
    images: SERVICE_IMAGES["curtains-blinds"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
