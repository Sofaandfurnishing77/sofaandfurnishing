import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BUSINESS } from "@/lib/constants";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS.name} | Premium Furniture in Ahmedabad`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: `${BUSINESS.name} - Trusted furniture experts since ${BUSINESS.yearsInBusiness}+ years. Custom sofas, sofa repair, designer recliners, home & office furniture, curtains & blinds in Ahmedabad, Gujarat.`,
  keywords: [
    "furniture Ahmedabad",
    "custom sofa",
    "sofa repair",
    "Sofa and Furnishing Co",
    "home furniture Gujarat",
    "office furniture",
    "recliner sofa",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="min-h-screen">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
