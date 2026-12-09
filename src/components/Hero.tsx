import Image from "next/image";
import Link from "next/link";
import { TRACK_PILLARS } from "@/data/salon";
import { ArrowUpRightIcon } from "./Icons";

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden bg-[#0D0D0D] pb-8 pt-52 sm:pb-10 sm:pt-60 lg:pt-56">
      {/* Full-Bleed Team Background with Subtle Editorial Grading */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/team-hero-bg.jpg"
          alt="D's Aqua Beauty Salon For Women team"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_26%] brightness-[0.86] contrast-[1.05] saturate-[0.88]"
        />

        {/* Top Navbar Readability Vignette */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#0D0D0D]/85 via-[#0D0D0D]/40 to-transparent" />

        {/* Bottom-Up Obsidian Blend for Typography & Cards */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/80 via-42% to-[#0D0D0D]/15" />

        {/* Subtle Champagne Gold Warmth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(191,153,74,0.12),transparent_60%)]" />
      </div>

      {/* Foreground Content Anchored in Lower Editorial Band */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-5">
            <div className="animate-fade-up flex items-center gap-3">
              <span className="h-px w-6 bg-[#BF994A]" />
              <p className="eyebrow text-[#FAEA9A]">
                Hennur, Bengaluru · Women Exclusive
              </p>
            </div>

            <h1 className="font-editorial animate-fade-up-delay-1 mt-3 text-4xl font-normal leading-[1.06] text-[#FAF8F5] sm:text-5xl lg:text-[3.15rem] lg:leading-[1.04]">
              The Art of{" "}
              <span className="italic text-[#FAEA9A]">Luminous</span> Hair &amp;
              Bridal Grace
            </h1>

            <p className="animate-fade-up-delay-2 mt-3 max-w-md text-xs leading-relaxed text-[#FAF8F5]/75 sm:text-sm">
              Meet our dedicated studio team—choose your experience below to
              explore the menu and reserve your appointment.
            </p>

            <div className="animate-fade-up-delay-3 mt-5 flex flex-wrap items-center gap-5 border-t border-white/15 pt-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#BF994A] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0D0D0D] transition-colors hover:bg-[#FAEA9A]"
              >
                <span>Book Appointment</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/services"
                className="link-underline pb-0.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF8F5]/85 transition-colors hover:text-[#FAEA9A]"
              >
                View Full Menu
              </Link>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#FAF8F5]/50 sm:inline">
                Mon–Sun · 10 AM–8 PM
              </span>
            </div>
          </div>

          {/* Right Couture Track Cards — Compact Glassmorphic Frames */}
          <div className="animate-fade-up-delay-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {TRACK_PILLARS.map((pillar) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="group flex flex-col overflow-hidden border border-white/15 bg-[#0D0D0D]/80 backdrop-blur-md transition-all duration-500 hover:border-[#BF994A]/75 hover:bg-[#0D0D0D]/90"
              >
                <div className="relative h-40 w-full overflow-hidden bg-[#141414] sm:h-44">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                    className="object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 top-3.5 flex items-center justify-between">
                    <span className="font-editorial text-sm tracking-wider text-[#FAEA9A]">
                      {pillar.index}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-[#0D0D0D]/55 text-[#FAF8F5] backdrop-blur-sm transition-all duration-300 group-hover:border-[#BF994A] group-hover:bg-[#BF994A] group-hover:text-[#0D0D0D]">
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="eyebrow text-[#FAEA9A]">{pillar.eyebrow}</p>
                  <h2 className="font-editorial mt-1 text-xl font-normal text-[#FAF8F5] transition-colors duration-300 group-hover:text-[#FAEA9A] sm:text-2xl">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#FAF8F5]/70">
                    {pillar.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
