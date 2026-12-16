import Image from "next/image";
import Link from "next/link";
import { SIGNATURE_RITUALS } from "@/data/salon";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function SignatureRituals() {
  return (
    <section
      id="rituals"
      className="bg-[#0D0D0D] py-16 text-[#FAF8F5] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#BF994A]" />
            <p className="eyebrow text-[#BF994A]">Signature Hair Science</p>
          </div>
          <h2 className="font-editorial mt-4 text-4xl font-normal sm:text-5xl">
            Keratin Repair &amp;{" "}
            <span className="italic text-[#FAEA9A]">Amino Smoothing</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF8F5]/70">
            Two restorative philosophies crafted to quiet frizz, rebuild
            stressed fibres, and impart effortless shine.
          </p>
        </Reveal>

        <div className="mt-10 space-y-12 sm:mt-16 sm:space-y-24">
          {SIGNATURE_RITUALS.map((ritual, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={ritual.id}
                className="grid grid-cols-1 items-center gap-7 border-t border-white/10 pt-10 first:border-t-0 first:pt-0 sm:gap-12 lg:grid-cols-12 lg:gap-16 lg:border-t-0 lg:pt-0"
              >
                <div
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161616]">
                    <Image
                      src={ritual.image}
                      alt={ritual.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <Reveal
                  delayMs={120}
                  className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                >
                  <p className="eyebrow text-[#BF994A]">{ritual.eyebrow}</p>
                  <h3 className="font-editorial mt-3 text-3xl font-normal text-[#FAF8F5] sm:text-4xl">
                    {ritual.title}
                  </h3>
                  <p className="mt-4 text-sm leading-[1.85] text-[#FAF8F5]/75 sm:text-base">
                    {ritual.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6 text-sm text-[#FAF8F5]/80">
                    {ritual.benefits.map((benefit) => (
                      <li key={benefit}>— {benefit}</li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className="link-underline pb-1 text-[11px] font-medium uppercase tracking-[0.24em] text-[#FAEA9A] transition-colors hover:text-white"
                    >
                      <span>Book Consultation</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
