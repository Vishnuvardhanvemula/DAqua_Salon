import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ServicesMenu } from "@/components/ServicesMenu";

export const metadata: Metadata = {
  title:
    "Services | D's Aqua Beauty Salon For Women, Hennur Bengaluru",
  description:
    "Explore Hair Couture, Hair Botox, Nanoplastia, Skin & Facial Treatments, Bridal Makeup, and Nail Care at D's Aqua Beauty Salon For Women in Hennur, Bengaluru.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#FAF8F5] pb-12 pt-32 sm:pb-16 sm:pt-40">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <p className="eyebrow text-[#8C6D32]">
              D&apos;s Aqua Beauty Salon For Women
            </p>
            <h1 className="font-editorial mt-4 text-5xl font-normal leading-tight text-[#141414] sm:text-6xl">
              The Service <span className="italic text-[#8C6D32]">Menu</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C574F] sm:text-base">
              Curated hair, skin, bridal, and beauty treatments—crafted
              exclusively for women at our Hennur studio.
            </p>
          </div>
        </section>

        <ServicesMenu />
      </main>
      <Footer />
    </div>
  );
}
