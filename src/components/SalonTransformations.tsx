import Image from "next/image";
import Link from "next/link";
import { SALON_TRANSFORMATIONS } from "@/data/salon";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function SalonTransformations() {
  return (
    <section
      id="transformations"
      className="border-t border-white/10 bg-[#141414] py-16 text-[#FAF8F5] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#BF994A]" />
              <p className="eyebrow text-[#BF994A]">Real Studio Results</p>
            </div>
            <h2 className="font-editorial mt-4 text-3xl font-normal sm:text-5xl">
              Hair, Skin &amp;{" "}
              <span className="italic text-[#FAEA9A]">Transformations</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF8F5]/70">
              Authentic smoothing results, dimensional colour, precision cuts,
              and skin renewal from our Hennur studio floor.
            </p>
          </div>

          <Link
            href="/services?track=salon"
            className="link-underline inline-flex shrink-0 items-center gap-1.5 self-start pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAEA9A] transition-colors hover:text-white lg:self-end"
          >
            <span>Explore Salon Menu</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SALON_TRANSFORMATIONS.map((item) => {
            const isComparison = item.label.includes("Before & After");
            return (
              <article
                key={item.src}
                className="group overflow-hidden border border-white/10 bg-[#0D0D0D] transition-colors duration-300 hover:border-[#BF994A]/50"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1A1A1A]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                      isComparison
                        ? "object-contain p-1.5"
                        : "object-cover object-top"
                    }`}
                  />
                </div>

                <div className="flex items-end justify-between gap-3 border-t border-white/10 px-4 py-3.5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#BF994A]">
                      {item.label}
                    </p>
                    <h3 className="font-editorial mt-0.5 text-lg font-normal text-[#FAF8F5]">
                      {item.title}
                    </h3>
                  </div>
                  <Link
                    href={`/contact?service=${encodeURIComponent(item.bookingService)}`}
                    className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FAEA9A] transition-colors hover:text-white"
                  >
                    <span>Book</span>
                    <ArrowUpRightIcon className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
