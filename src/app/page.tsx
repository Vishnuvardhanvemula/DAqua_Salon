import Link from "next/link";
import { AboutAtelier } from "@/components/AboutAtelier";
import { FaqAndReviews } from "@/components/FaqAndReviews";
import { Footer } from "@/components/Footer";
import { ArrowUpRightIcon } from "@/components/Icons";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { MakeoverLookbook } from "@/components/MakeoverLookbook";
import { SalonTransformations } from "@/components/SalonTransformations";
import { SignatureRituals } from "@/components/SignatureRituals";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutAtelier />
        <SignatureRituals />
        <SalonTransformations />
        <MakeoverLookbook />

        {/* Quiet Gateway to Services & Booking */}
        <section className="border-b border-[#141414]/10 bg-[#F1EDE6] py-20 sm:py-24">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#BF994A]" />
                <p className="eyebrow text-[#80622F]">The Full Menu</p>
              </div>
              <h2 className="font-editorial mt-3 text-3xl font-normal text-[#141414] sm:text-5xl">
                Hair, Skin, Bridal &amp;{" "}
                <span className="italic text-[#80622F]">Nails</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C574F]">
                Explore every treatment available at our Hennur studio or
                reserve your visit directly.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 bg-[#0D0D0D] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#FAF8F5] transition-colors hover:bg-[#BF994A] hover:text-[#0D0D0D]"
              >
                <span>View Services</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="border-b border-[#141414]/40 pb-1 text-[11px] font-medium uppercase tracking-[0.24em] text-[#141414] transition-colors hover:border-[#80622F] hover:text-[#80622F]"
              >
                Visit &amp; Book
              </Link>
            </div>
          </div>
        </section>

        <FaqAndReviews />
      </main>
      <Footer />
    </div>
  );
}
