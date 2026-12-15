"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { SERVICE_CATEGORIES, ServiceTrack } from "@/data/salon";
import { ArrowUpRightIcon } from "./Icons";
import { MakeoverLookbook } from "./MakeoverLookbook";

type TrackFilter = "all" | ServiceTrack;

const TRACK_TABS: { id: TrackFilter; label: string; index?: string }[] = [
  { id: "all", label: "All Services" },
  { id: "salon", index: "01", label: "Salon Services" },
  { id: "makeup", index: "02", label: "Makeup Services" },
];

function isLongTierPrice(price?: string): boolean {
  return Boolean(price && price.includes("·") && price.length > 30);
}

export function ServicesMenu() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const sectionRef = useRef<HTMLElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);

  const rawTrack = searchParams.get("track");
  const activeTrack: TrackFilter =
    rawTrack === "salon" || rawTrack === "makeup" ? rawTrack : "all";

  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const trackCategories =
    activeTrack === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.track === activeTrack);

  const effectiveCategory = trackCategories.some(
    (c) => c.id === selectedCategory
  )
    ? selectedCategory
    : "all";

  const visibleCategories =
    effectiveCategory === "all"
      ? trackCategories
      : trackCategories.filter((c) => c.id === effectiveCategory);

  function scrollToMenuTop() {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    if (rect.top < 68) {
      sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleTrackChange(track: TrackFilter) {
    setSelectedCategory("all");
    if (pillsRef.current) {
      pillsRef.current.scrollLeft = 0;
    }
    const params = new URLSearchParams(searchParams.toString());
    if (track === "all") {
      params.delete("track");
    } else {
      params.set("track", track);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    scrollToMenuTop();
  }

  function handleCategoryChange(categoryId: string) {
    setSelectedCategory(categoryId);
    scrollToMenuTop();
  }

  return (
    <section
      ref={sectionRef}
      id="services"
      className="scroll-mt-[68px] bg-[#FAF8F5] pb-28 sm:pb-24"
    >
      {/* Sticky Track + Category Filter Bar */}
      <div className="sticky top-[68px] z-30 border-y border-[#141414]/10 bg-[#FAF8F5]/95 backdrop-blur-md">
        {/* Top-level Track Switcher: All | Salon Services | Makeup Services */}
        <div className="border-b border-[#141414]/10 bg-[#F1EDE6]/70">
          <div className="mx-auto flex max-w-6xl items-center gap-1.5 px-4 py-2.5 sm:gap-4 sm:px-8 sm:py-3">
            {TRACK_TABS.map((tab) => {
              const isActive = activeTrack === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTrackChange(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1 border px-2 py-1.5 text-[9px] font-semibold uppercase tracking-[0.08em] transition-all cursor-pointer sm:gap-2 sm:px-4 sm:text-[10px] sm:tracking-[0.22em] ${
                    isActive
                      ? "border-[#0D0D0D] bg-[#0D0D0D] text-[#FAEA9A]"
                      : "border-[#141414]/15 bg-transparent text-[#5C574F] hover:border-[#141414]/40 hover:text-[#141414]"
                  }`}
                >
                  {tab.index && (
                    <span
                      className={
                        isActive ? "text-[#BF994A]" : "text-[#80622F]/70"
                      }
                    >
                      {tab.index}
                    </span>
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Pills (wrap cleanly on md+, scroll on mobile) */}
        <div
          ref={pillsRef}
          className="mx-auto flex max-w-6xl items-center gap-x-5 gap-y-2.5 overflow-x-auto px-4 py-3 sm:px-8 md:flex-wrap md:overflow-visible no-scrollbar"
        >
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={`shrink-0 pb-0.5 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
              effectiveCategory === "all"
                ? "border-b border-[#141414] font-semibold text-[#141414]"
                : "text-[#5C574F] hover:text-[#141414]"
            }`}
          >
            All Categories
          </button>

          {trackCategories.map((category) => {
            const isActive = effectiveCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.id)}
                className={`shrink-0 pb-0.5 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  isActive
                    ? "border-b border-[#141414] font-semibold text-[#141414]"
                    : "text-[#5C574F] hover:text-[#141414]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Printed-Menu Sections */}
      <div className="mx-auto max-w-6xl divide-y divide-[#141414]/10 px-5 sm:px-8">
        {visibleCategories.map((category) => (
          <div
            key={category.id}
            id={category.id}
            className="grid grid-cols-1 items-start gap-8 py-12 sm:gap-12 sm:py-16 lg:grid-cols-12 lg:gap-14 lg:py-20"
          >
            {/* Mobile Category Heading Above Image */}
            <div className="lg:hidden">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#BF994A]" />
                <p className="eyebrow text-[#80622F]">
                  {category.track === "makeup"
                    ? "Makeup Services"
                    : "Salon Services"}{" "}
                  · {category.services.length} Offerings
                </p>
              </div>
              <h2 className="font-editorial mt-2 text-3xl font-normal text-[#141414]">
                {category.label}
              </h2>
              <p className="mt-1.5 text-sm text-[#5C574F]">
                {category.subtitle}
              </p>
            </div>

            {/* Sticky Portrait Column on Desktop */}
            <div className="lg:col-span-4 lg:sticky lg:top-[230px] lg:self-start">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1EDE6] sm:aspect-[4/3] lg:aspect-[3/4]">
                <Image
                  src={category.image}
                  alt={category.label}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 hidden lg:block">
                <Link
                  href={`/contact?service=${encodeURIComponent(category.label)}`}
                  className="link-underline inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#80622F] transition-colors hover:text-[#141414]"
                >
                  <span>Book {category.label}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Clean Hairline Service List */}
            <div className="lg:col-span-8">
              <div className="hidden lg:block">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-[#BF994A]" />
                  <p className="eyebrow text-[#80622F]">
                    {category.track === "makeup"
                      ? "Makeup Services"
                      : "Salon Services"}{" "}
                    · {category.services.length} Offerings
                  </p>
                </div>
                <h2 className="font-editorial mt-2 text-4xl font-normal text-[#141414]">
                  {category.label}
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#5C574F]">
                  {category.subtitle}
                </p>
              </div>

              <div className="border-t border-b border-[#141414]/10 lg:mt-8">
                {category.services.map((service, idx) => {
                  const longTier = isLongTierPrice(service.price);
                  const tierParts = longTier
                    ? service.price!.split(" · ")
                    : null;

                  return (
                    <div key={service.name}>
                      {service.group && (
                        <div
                          className={`flex items-center gap-2.5 bg-[#F1EDE6]/75 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#80622F] ${
                            idx > 0 ? "border-t border-[#141414]/10" : ""
                          }`}
                        >
                          <span className="h-px w-4 bg-[#BF994A]" />
                          <span>{service.group}</span>
                        </div>
                      )}

                      <div
                        className={`group py-5 transition-colors duration-300 hover:bg-[#F1EDE6]/55 sm:px-3 ${
                          idx > 0 && !service.group
                            ? "border-t border-[#141414]/10"
                            : ""
                        } ${service.group ? "border-t border-[#141414]/10" : ""}`}
                      >
                        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-editorial text-xl font-normal text-[#141414] sm:text-[1.35rem]">
                              {service.name}
                            </h3>
                            {service.tag && (
                              <span className="border border-[#BF994A]/45 bg-[#BF994A]/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#80622F]">
                                {service.tag}
                              </span>
                            )}
                          </div>

                          {(!longTier || service.duration) && (
                            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:shrink-0 sm:justify-end sm:text-right">
                              {!longTier && service.price && (
                                <span className="text-sm font-medium text-[#141414]">
                                  {service.price}
                                </span>
                              )}
                              {service.duration && (
                                <span className="text-xs tracking-wider text-[#5C574F]">
                                  {service.duration}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {tierParts && (
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {tierParts.map((part) => (
                              <span
                                key={part}
                                className="border border-[#141414]/12 bg-[#F1EDE6]/80 px-2.5 py-1 text-xs font-medium text-[#141414]"
                              >
                                {part}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                          <p className="max-w-2xl text-sm leading-relaxed text-[#5C574F]">
                            {service.description}
                          </p>
                          <Link
                            href={`/contact?service=${encodeURIComponent(service.name)}`}
                            className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#80622F] transition-colors hover:text-[#141414]"
                          >
                            <span>Book</span>
                            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 lg:hidden">
                <Link
                  href={`/contact?service=${encodeURIComponent(category.label)}`}
                  className="link-underline text-[11px] font-semibold uppercase tracking-[0.24em] text-[#80622F] transition-colors hover:text-[#141414]"
                >
                  <span>Book {category.label}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}

        <div className="py-8 text-xs text-[#5C574F]">
          * Prices marked with an asterisk or &ldquo;onwards&rdquo; may vary
          depending on hair length (S / M / L / XL), density, or customisation.
        </div>
      </div>

      {(activeTrack === "makeup" || effectiveCategory === "bridal-makeover") && (
        <MakeoverLookbook compactHeader />
      )}
    </section>
  );
}
