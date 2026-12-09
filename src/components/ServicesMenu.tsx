"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { SERVICE_CATEGORIES, ServiceTrack } from "@/data/salon";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

type TrackFilter = "all" | ServiceTrack;

const TRACK_TABS: { id: TrackFilter; label: string; index?: string }[] = [
  { id: "all", label: "All Services" },
  { id: "salon", index: "01", label: "Salon Services" },
  { id: "makeup", index: "02", label: "Makeup Services" },
];

export function ServicesMenu() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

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

  function handleTrackChange(track: TrackFilter) {
    setSelectedCategory("all");
    const params = new URLSearchParams(searchParams.toString());
    if (track === "all") {
      params.delete("track");
    } else {
      params.set("track", track);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <section id="services" className="bg-[#FAF8F5] pb-24">
      {/* Sticky Track + Category Filter Bar */}
      <div className="sticky top-[68px] z-30 border-y border-[#141414]/10 bg-[#FAF8F5]/95 backdrop-blur-md">
        {/* Top-level Track Switcher: All | Salon Services | Makeup Services */}
        <div className="border-b border-[#141414]/10 bg-[#F1EDE6]/70">
          <div className="mx-auto flex max-w-6xl items-center gap-3 overflow-x-auto px-5 py-3 sm:gap-5 sm:px-8 no-scrollbar">
            {TRACK_TABS.map((tab) => {
              const isActive = activeTrack === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTrackChange(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 border px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-all cursor-pointer ${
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

        {/* Category Filter Pills (scoped to active track) */}
        <div className="mx-auto flex max-w-6xl items-center gap-5 overflow-x-auto px-5 py-3 sm:gap-6 sm:px-8 sm:py-3.5 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 pb-1 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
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
                onClick={() => setSelectedCategory(category.id)}
                className={`shrink-0 pb-1 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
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
            className="grid grid-cols-1 items-start gap-8 py-12 sm:gap-12 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24"
          >
            {/* Clean Static Portrait */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1EDE6] sm:aspect-[4/3] lg:aspect-[3/4]">
                <Image
                  src={category.image}
                  alt={category.label}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Clean Hairline Service List */}
            <Reveal delayMs={100} className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#BF994A]" />
                <p className="eyebrow text-[#80622F]">
                  {category.track === "makeup"
                    ? "Makeup Services"
                    : "Salon Services"}{" "}
                  · {category.services.length} Offerings
                </p>
              </div>
              <h2 className="font-editorial mt-2 text-3xl font-normal text-[#141414] sm:text-4xl">
                {category.label}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#5C574F]">
                {category.subtitle}
              </p>

              <div className="mt-10 divide-y divide-[#141414]/10 border-t border-b border-[#141414]/10">
                {category.services.map((service) => (
                  <div
                    key={service.name}
                    className="group py-6 transition-colors duration-300 hover:bg-[#F1EDE6]/55 sm:px-3"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-editorial text-xl font-normal text-[#141414] sm:text-2xl">
                          {service.name}
                        </h3>
                        {service.tag && (
                          <span className="border border-[#BF994A]/45 bg-[#BF994A]/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#80622F]">
                            {service.tag}
                          </span>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-4">
                        {service.price && (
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
                    </div>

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
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href={`/contact?service=${encodeURIComponent(category.label)}`}
                  className="link-underline text-[11px] font-semibold uppercase tracking-[0.24em] text-[#80622F] transition-colors hover:text-[#141414]"
                >
                  <span>Book {category.label}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
