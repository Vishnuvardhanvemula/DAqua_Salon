import Image from "next/image";
import Link from "next/link";
import { TRACK_PILLARS } from "@/data/salon";
import { ArrowUpRightIcon } from "./Icons";

export function Hero() {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden bg-[#0D0D0D] pb-10 pt-24 sm:pb-12 sm:pt-28 lg:min-h-[100dvh] lg:py-0 lg:pt-16">
      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(191,153,74,0.08),transparent_55%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-4">
            <div className="animate-fade-up flex items-center gap-3">
              <span className="h-px w-6 bg-[#BF994A]" />
              <p className="eyebrow text-[#FAEA9A]">
                Hennur · Women Exclusive
              </p>
            </div>

            <h1 className="font-editorial animate-fade-up-delay-1 mt-4 text-4xl font-normal leading-[1.06] text-[#FAF8F5] sm:text-5xl lg:text-[3.15rem] lg:leading-[1.05]">
              The Art of{" "}
              <span className="italic text-[#FAEA9A]">Luminous</span> Hair &amp;
              Bridal Grace
            </h1>

            <p className="animate-fade-up-delay-2 mt-4 max-w-sm text-sm leading-relaxed text-[#FAF8F5]/70">
              Select an experience to step directly into our curated menu and
              reserve your session.
            </p>

            <div className="animate-fade-up-delay-3 mt-7 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#BF994A] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0D0D0D] transition-colors hover:bg-[#FAEA9A]"
              >
                <span>Book Appointment</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/services"
                className="link-underline pb-0.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF8F5]/80 transition-colors hover:text-[#FAEA9A]"
              >
                Full Menu
              </Link>
            </div>

            <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-[#FAF8F5]/45">
              Open Mon–Sun · 10:00 AM – 8:00 PM
            </p>
          </div>

          {/* Right Couture Portrait Pair — Tall True-Portrait Proportions */}
          <div className="animate-fade-up-delay-2 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:col-span-8">
            {TRACK_PILLARS.map((pillar) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="group relative block overflow-hidden border border-white/12 bg-[#141414] transition-colors duration-500 hover:border-[#BF994A]/70"
              >
                {/* Tall Portrait Container: preserves faces & jewelry cleanly */}
                <div className="relative aspect-[3/4] w-full overflow-hidden lg:h-[clamp(420px,68dvh,580px)] lg:aspect-auto">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Subtle bottom gradient only — keeps face & upper 70% untouched */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/35 via-35% to-transparent" />

                  {/* Top-left subtle index & top-right minimal arrow */}
                  <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                    <span className="font-editorial text-sm tracking-wider text-[#FAEA9A]/90 drop-shadow">
                      {pillar.index}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#0D0D0D]/45 text-[#FAF8F5] backdrop-blur-sm transition-all duration-300 group-hover:border-[#BF994A] group-hover:bg-[#BF994A] group-hover:text-[#0D0D0D]">
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Clean Minimal Bottom Caption */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="eyebrow text-[#FAEA9A]">{pillar.eyebrow}</p>
                    <h2 className="font-editorial mt-1 text-2xl font-normal text-[#FAF8F5] transition-colors duration-300 group-hover:text-[#FAEA9A] sm:text-[1.75rem]">
                      {pillar.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#FAF8F5]/75">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
