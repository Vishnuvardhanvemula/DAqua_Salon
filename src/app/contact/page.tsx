import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingSection } from "@/components/BookingSection";
import { FaqAndReviews } from "@/components/FaqAndReviews";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title:
    "Book Appointment & Visit Us | D's Aqua Beauty Salon For Women, Hennur",
  description:
    "Visit D's Aqua Beauty Salon For Women at 1st Floor, Idhaya Complex, 14, Hennur Bagalur Main Rd, Bengaluru. Open Mon–Sun, 10:00 AM–8:00 PM. Call or WhatsApp +91 99000 85584.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#FAF8F5] pb-10 pt-24 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#BF994A]" />
              <p className="eyebrow text-[#80622F]">Concierge &amp; Location</p>
            </div>
            <h1 className="font-editorial mt-4 text-4xl font-normal text-[#141414] sm:text-6xl">
              Visit &amp;{" "}
              <span className="italic text-[#80622F]">
                Book Your Appointment
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C574F] sm:text-base">
              1st Floor, Idhaya Complex, 14, Hennur Bagalur Main Rd,
              Geddalahalli, Rammana Layout, Kothanur, Bengaluru 560077 • Open
              Mon–Sun, 10:00 AM–8:00 PM.
            </p>
          </div>
        </section>

        <Suspense fallback={<div className="bg-[#0D0D0D] py-24" />}>
          <BookingSection />
        </Suspense>
        <FaqAndReviews />
      </main>
      <Footer />
    </div>
  );
}
