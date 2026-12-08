"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SERVICE_CATEGORIES } from "@/data/salon";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function ServicesMenu() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const visibleCategories =
    selectedFilter === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.id === selectedFilter);

  return (
    <section id="services" className="bg-[#FAF8F5] pb-24">
      {/* Quiet Horizontal Category Filter */}
      <div className="sticky top-[68px] z-30 border-y border-[#141414]/10 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-5 overflow-x-auto px-5 py-3.5 sm:gap-6 sm:px-8 sm:py-4 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedFilter("all")}
            className={`shrink-0 pb-1 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
              selectedFilter === "all"
                ? "border-b border-[#141414] font-semibold text-[#141414]"
                : "text-[#5C574F] hover:text-[#141414]"
            }`}
          >
            All
          </button>

          {SERVICE_CATEGORIES.map((category) => {
            const isActive = selectedFilter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedFilter(category.id)}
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

      {/* Serene Printed-Menu Sections (static aligned portraits, no sticky sliding) */}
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
                  {category.services.length} Services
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
                    className="py-6 transition-colors duration-300 hover:bg-[#F1EDE6]/45 sm:px-3"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="font-editorial text-xl font-normal text-[#141414] sm:text-2xl">
                        {service.name}
                      </h3>
                      {service.duration && (
                        <span className="shrink-0 text-xs tracking-wider text-[#5C574F]">
                          {service.duration}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C574F]">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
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
