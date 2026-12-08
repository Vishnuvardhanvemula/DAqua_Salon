import Image from "next/image";
import Link from "next/link";
import { SALON_INFO } from "@/data/salon";
import { ArrowUpRightIcon } from "./Icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0D0D0D] pb-14 pt-24 sm:pb-24 sm:pt-36">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-7">
          <p className="eyebrow animate-fade-up text-[#E7D3A4]">
            Hennur, Bengaluru · Women Exclusive
          </p>

          <h1 className="font-editorial animate-fade-up-delay-1 mt-4 text-4xl font-normal leading-[1.04] text-[#FAF8F5] sm:mt-5 sm:text-6xl lg:text-[4.75rem] lg:leading-[1.02]">
            The Art of{" "}
            <span className="italic text-[#E7D3A4]">Luminous</span> Hair &amp;
            Bridal Grace
          </h1>

          <p className="animate-fade-up-delay-2 mt-5 max-w-lg text-sm leading-relaxed text-[#FAF8F5]/75 sm:mt-6 sm:text-base">
            {SALON_INFO.name} — an intimate sanctuary for Hair Botox,
            Nanoplastia, bespoke colour, and timeless bridal artistry.
          </p>

          <div className="animate-fade-up-delay-3 mt-8 flex flex-col items-start gap-5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-7">
            <Link
              href="/contact"
              className="group inline-flex w-full items-center justify-center gap-3 bg-[#C8A45D] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0D0D0D] transition-all duration-300 hover:bg-[#E7D3A4] sm:w-auto"
            >
              <span>Book Appointment</span>
              <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/services"
              className="link-underline pb-1 text-[11px] font-medium uppercase tracking-[0.24em] text-[#FAF8F5] transition-colors hover:text-[#E7D3A4]"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Right Editorial Portrait */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#141414]">
            <Image
              src="/images/hair-botox.jpg"
              alt="Luminous hair treatment at D's Aqua Beauty Salon For Women"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/55 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
