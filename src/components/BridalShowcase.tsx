import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "./Icons";

export function BridalShowcase() {
  return (
    <section id="bridal" className="bg-[#F1EDE6] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C8A45D]" />
              <p className="eyebrow text-[#8C6D32]">Bridal &amp; Occasion Studio</p>
            </div>
            <h2 className="font-editorial mt-4 text-3xl font-normal leading-[1.08] text-[#141414] sm:text-5xl">
              Timeless Bridal{" "}
              <span className="italic text-[#8C6D32]">Radiance</span>, Tailored
              to You
            </h2>
            <p className="mt-5 text-sm leading-[1.85] text-[#5C574F] sm:text-base">
              From soft-focus engagement glam to classic South &amp; North
              Indian bridal transformations, our artists craft breathable,
              long-wear looks that honour your natural features—paired with
              precision saree draping and floral hairstyling.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#141414]/10 pt-6 text-sm text-[#141414]">
              <div className="flex items-center justify-between border-b border-[#141414]/10 pb-3.5">
                <span className="font-editorial text-xl">
                  Bridal HD &amp; Airbrush Makeovers
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#8C6D32]">
                  Bespoke
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#141414]/10 pb-3.5">
                <span className="font-editorial text-xl">
                  Engagement, Reception &amp; Sangeet
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#8C6D32]">
                  Custom Looks
                </span>
              </div>
              <div className="flex items-center justify-between pb-1">
                <span className="font-editorial text-xl">
                  Pre-Bridal Skin &amp; Hair Prep
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#8C6D32]">
                  Curated Plan
                </span>
              </div>
            </div>

            <div className="mt-10">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-[#0D0D0D] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#FAF8F5] transition-colors hover:bg-[#C8A45D] hover:text-[#0D0D0D]"
              >
                <span>Reserve Bridal Consultation</span>
                <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#FAF8F5]">
              <Image
                src="/images/bridal-makeup.jpg"
                alt="Indian bridal makeover at D's Aqua Beauty Salon"
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-3.5 border border-[#FAF8F5]/35" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden bg-[#FAF8F5] sm:mt-12">
              <Image
                src="/images/bridal-prep.jpg"
                alt="Bridal makeup artistry and hair styling"
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-3.5 border border-[#FAF8F5]/35" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
