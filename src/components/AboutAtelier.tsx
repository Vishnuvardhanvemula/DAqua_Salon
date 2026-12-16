import Image from "next/image";
import Link from "next/link";
import { SALON_INFO } from "@/data/salon";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function AboutAtelier() {
  return (
    <section id="atelier" className="bg-[#FAF8F5] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Team Group Portrait — 4:3 Landscape Frame Preserves All 10 Members */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#141414]/10 bg-[#F1EDE6]">
            <Image
              src="/images/team-studio.jpg"
              alt="The D's Aqua Beauty Salon For Women studio team in Hennur, Bengaluru"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-[#5C574F]">
            Our Hennur Studio Team · Dedicated Women&apos;s Hair &amp; Beauty
            Specialists
          </p>
        </div>

        <Reveal delayMs={120} className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#BF994A]" />
            <p className="eyebrow text-[#80622F]">
              The Salon &amp; Team Philosophy
            </p>
          </div>

          <h2 className="font-editorial mt-4 text-4xl font-normal leading-[1.08] text-[#141414] sm:text-5xl">
            Unhurried Craft.{" "}
            <span className="italic text-[#80622F]">Restorative</span>{" "}
            Elegance.
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-[1.9] text-[#5C574F] sm:text-base">
            At {SALON_INFO.name}, every visit begins with a quiet, one-on-one
            consultation. Our dedicated team of stylists and beauty specialists
            believes true luxury is never rushed—it lives in silken, resilient
            hair and calm, luminous skin.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-[1.9] text-[#5C574F] sm:text-base">
            Located on the 1st Floor of Idhaya Complex on Hennur Bagalur Main
            Road, our women-exclusive studio brings together organic amino smoothing,
            Keratin repair, bespoke colour, soothing facials, and bridal artistry.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#141414]/10 pt-7 text-xs text-[#5C574F] sm:flex sm:flex-wrap sm:items-center sm:gap-10 sm:pt-8">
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

          <div className="mt-8">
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
