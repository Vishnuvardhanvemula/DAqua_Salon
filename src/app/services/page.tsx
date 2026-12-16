import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ServicesMenu } from "@/components/ServicesMenu";

export const metadata: Metadata = {
  title:
    "Services | D's Aqua Beauty Salon For Women, Hennur Bengaluru",
  description:
    "Explore Hair Couture, Keratin Repair, Organic Amino Smoothing, Skin & Facial Treatments, Bridal Makeup, and Nail Care at D's Aqua Beauty Salon For Women in Hennur, Bengaluru.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#FAF8F5] pb-10 pt-24 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#BF994A]" />
              <p className="eyebrow text-[#80622F]">
                D&apos;s Aqua Beauty Salon For Women
              </p>
            </div>
            <h1 className="font-editorial mt-3 text-4xl font-normal leading-tight text-[#141414] sm:mt-4 sm:text-6xl">
              The Service <span className="italic text-[#80622F]">Menu</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C574F] sm:text-base">
              Curated hair, skin, bridal, and beauty treatments—crafted
              exclusively for women at our Hennur studio.
            </p>
          </div>
        </section>

        <Suspense fallback={<div className="bg-[#FAF8F5] py-24" />}>
          <ServicesMenu />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
