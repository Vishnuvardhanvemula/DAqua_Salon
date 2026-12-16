import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "D's Aqua Beauty Salon For Women | Hair Couture, Keratin, Hair Smoothing & Bridal Studio in Hennur, Bengaluru",
  description:
    "D's Aqua Beauty Salon For Women at Idhaya Complex, Hennur Bagalur Main Rd, Bengaluru. Bespoke Keratin repair, organic amino hair smoothing, precision cuts, skin treatments, and bridal makeovers. Open Mon–Sun, 10:00 AM–8:00 PM.",
  keywords: [
    "D's Aqua Beauty Salon For Women",
    "D's Aqua Salon Hennur",
    "Keratin Treatment Hennur Bangalore",
    "Hair Smoothing Kothanur Bengaluru",
    "Women Beauty Salon Geddalahalli",
    "Bridal Makeup Hennur Main Road",
  ],
  icons: {
    icon: "/images/logo_latest.jpeg",
    shortcut: "/images/logo_latest.jpeg",
    apple: "/images/logo_latest.jpeg",
  },
  openGraph: {
    title: "D's Aqua Beauty Salon For Women | Hennur, Bengaluru",
    description:
      "Bespoke Hair Couture, Keratin Repair, Organic Amino Smoothing, Skin Treatments & Bridal Makeovers at Idhaya Complex, Hennur Bagalur Main Rd, Bengaluru.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/logo_latest.jpeg",
        width: 800,
        height: 800,
        alt: "D's Aqua Beauty Salon For Women",
      },
    ],
  },
};

const salonJsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "D's Aqua Beauty Salon For Women",
  image: "/images/logo_latest.jpeg",
  telephone: "+91 99000 85584",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "1st Floor, Idhaya Complex, 14, Hennur Bagalur Main Rd, Geddalahalli, Rammana Layout, Kothanur",
    addressLocality: "Bengaluru",
    addressRegion: "KA",
    postalCode: "560077",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 10:00-20:00",
  sameAs: [
    "https://www.instagram.com/d_aqua.salon/",
    "https://www.instagram.com/divyamakeovers_",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${manrope.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF8F5] text-[#141414] font-sans selection:bg-[#BF994A]/25 selection:text-[#141414]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(salonJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
