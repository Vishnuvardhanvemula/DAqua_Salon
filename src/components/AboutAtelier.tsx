import Image from "next/image";
import Link from "next/link";
import { SALON_INFO } from "@/data/salon";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function AboutAtelier() {
  return (
    <section id="atelier" className="bg-[#FAF8F5] py-14 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 sm:gap-14 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1EDE6] lg:aspect-[4/5]">
            <Image
              src="/images/facial-ritual.jpg"
              alt="Serene women's facial treatment at D's Aqua Beauty Salon"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        <Reveal delayMs={120} className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#BF994A]" />
            <p className="eyebrow text-[#80622F]">The Salon Philosophy</p>
          </div>

          <h2 className="font-editorial mt-4 text-4xl font-normal leading-[1.08] text-[#141414] sm:text-5xl">
            Unhurried Craft.{" "}
            <span className="italic text-[#80622F]">Restorative</span>{" "}
            Elegance.
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-[1.9] text-[#5C574F] sm:text-base">
            At {SALON_INFO.name}, every visit begins with a quiet, one-on-one
            consultation. We believe true luxury is never rushed—it lives in
            silken, resilient hair and calm, luminous skin achieved through
            gentle, high-grade formulations.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-[1.9] text-[#5C574F] sm:text-base">
            Located on the 1st Floor of Idhaya Complex on Hennur Bagalur Main
            Road, our women-exclusive studio brings together Nanoplastia,
            Keratin repair, bespoke colour, soothing facials, and bridal artistry.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#141414]/10 pt-7 text-xs text-[#5C574F] sm:mt-10 sm:flex sm:flex-wrap sm:items-center sm:gap-10 sm:pt-8">
            <div>
              <p className="font-editorial text-xl text-[#141414] sm:text-2xl">
                Women Exclusive
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em]">
                Private Sanctuary
              </p>
            </div>
            <div>
              <p className="font-editorial text-xl text-[#141414] sm:text-2xl">
                Mon – Sun
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em]">
                10:00 AM – 8:00 PM
              </p>
            </div>
          </div>

          <div className="mt-9">
            <Link
              href="/services"
              className="link-underline text-[11px] font-semibold uppercase tracking-[0.24em] text-[#141414] transition-colors hover:text-[#80622F]"
            >
              <span>View Service Menu</span>
              <ArrowUpRightIcon className="h-4 w-4 text-[#BF994A]" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
