"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  MAKEOVER_PORTFOLIO,
  PORTFOLIO_CATEGORIES,
  PortfolioCategory,
  PortfolioLook,
  SALON_INFO,
} from "@/data/salon";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  CloseIcon,
  InstagramIcon,
} from "./Icons";

interface MakeoverLookbookProps {
  compactHeader?: boolean;
}

export function MakeoverLookbook({ compactHeader = false }: MakeoverLookbookProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | PortfolioCategory>("all");
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredLooks: PortfolioLook[] =
    activeCategory === "all"
      ? showAll
        ? MAKEOVER_PORTFOLIO
        : MAKEOVER_PORTFOLIO.filter((item) => item.featured)
      : MAKEOVER_PORTFOLIO.filter((item) => item.category === activeCategory);

  const activeLook =
    lightboxIndex !== null && filteredLooks[lightboxIndex]
      ? filteredLooks[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredLooks.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredLooks.length) % filteredLooks.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredLooks.length]);

  return (
    <section
      id="lookbook"
      className="border-t border-[#141414]/10 bg-[#FAF8F5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#BF994A]" />
              <p className="eyebrow text-[#80622F]">Real Studio Portfolio</p>
            </div>
            <h2
              className={`font-editorial mt-3 font-normal text-[#141414] ${
                compactHeader ? "text-3xl sm:text-4xl" : "text-3xl sm:text-5xl"
              }`}
            >
              Bridal &amp; Makeover{" "}
              <span className="italic text-[#80622F]">Lookbook</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#5C574F]">
              Real brides and occasion clients styled at D&apos;s Aqua—from
              traditional silk-saree bridal and Christian bridal looks to party
              glam and baby shower draping.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 self-start lg:self-end">
            <a
              href={SALON_INFO.makeupInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C574F] transition-colors hover:text-[#141414]"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#80622F]" />
              <span>{SALON_INFO.makeupInstagramHandle}</span>
              <ArrowUpRightIcon className="h-3 w-3" />
            </a>
            <Link
              href="/contact?service=Bridal%20Makeup"
              className="link-underline inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#80622F] transition-colors hover:text-[#141414]"
            >
              <span>Book a Bridal Consultation</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-[#141414]/10 py-3.5">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count =
              cat.id === "all"
                ? MAKEOVER_PORTFOLIO.length
                : MAKEOVER_PORTFOLIO.filter((i) => i.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center gap-2 border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#0D0D0D] bg-[#0D0D0D] text-[#FAEA9A]"
                    : "border-[#141414]/15 bg-transparent text-[#5C574F] hover:border-[#141414]/40 hover:text-[#141414]"
                }`}
              >
                <span>{cat.label}</span>
                <span className={isActive ? "text-[#BF994A]" : "text-[#80622F]/70"}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Aspect-Aware Masonry/Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredLooks.map((look, index) => {
            const isLandscape = look.orientation === "landscape";
            return (
              <div
                key={look.src}
                className={`group relative overflow-hidden border border-[#141414]/10 bg-[#F1EDE6] ${
                  isLandscape ? "sm:col-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="block w-full text-left cursor-pointer"
                  aria-label={`View ${look.alt}`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#F1EDE6] ${
                      isLandscape ? "aspect-[4/3]" : "aspect-[3/4]"
                    }`}
                  >
                    <Image
                      src={look.src}
                      alt={look.alt}
                      fill
                      sizes={
                        isLandscape
                          ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      }
                      className={`transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                        isLandscape
                          ? "object-contain p-1"
                          : "object-cover object-top"
                      }`}
                    />
                  </div>
                </button>

                <div className="flex items-center justify-between gap-3 border-t border-[#141414]/10 bg-[#FAF8F5] px-4 py-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#80622F]">
                    {look.categoryLabel}
                  </span>
                  <Link
                    href={`/contact?service=${encodeURIComponent(look.bookingService)}`}
                    className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#141414] transition-colors hover:text-[#80622F]"
                  >
                    <span>Book</span>
                    <ArrowUpRightIcon className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Toggle Full Portfolio when on "All Looks" */}
        {activeCategory === "all" && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="border border-[#141414]/25 bg-transparent px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#141414] transition-colors hover:border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#FAEA9A] cursor-pointer"
            >
              {showAll
                ? "Show Curated Highlights"
                : `View All ${MAKEOVER_PORTFOLIO.length} Looks`}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLook && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeLook.alt}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-white/15 bg-[#141414]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#BF994A]">
                  {activeLook.categoryLabel} · {lightboxIndex + 1} /{" "}
                  {filteredLooks.length}
                </p>
                <p className="mt-0.5 text-xs text-[#FAF8F5]/80 line-clamp-1">
                  {activeLook.alt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close preview"
                className="flex h-8 w-8 items-center justify-center border border-white/15 text-[#FAF8F5] transition-colors hover:border-[#BF994A] hover:text-[#FAEA9A] cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="relative h-[65vh] w-full bg-[#0D0D0D]">
              <Image
                src={activeLook.src}
                alt={activeLook.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain p-2"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredLooks.length) %
                        filteredLooks.length
                    )
                  }
                  className="inline-flex items-center gap-1 border border-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:border-[#BF994A] hover:text-[#FAEA9A] cursor-pointer"
                >
                  <ChevronDownIcon className="h-3.5 w-3.5 rotate-90" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredLooks.length)
                  }
                  className="inline-flex items-center gap-1 border border-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:border-[#BF994A] hover:text-[#FAEA9A] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronDownIcon className="h-3.5 w-3.5 -rotate-90" />
                </button>
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(activeLook.bookingService)}`}
                className="inline-flex items-center gap-1.5 bg-[#BF994A] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0D0D0D] transition-colors hover:bg-[#FAEA9A]"
              >
                <span>Book {activeLook.bookingService}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
