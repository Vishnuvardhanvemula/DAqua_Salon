"use client";

import { useState } from "react";
import { FAQS, TESTIMONIALS } from "@/data/salon";
import { ChevronDownIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function FaqAndReviews() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#FAF8F5] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Pull-Quote Testimonials */}
        <Reveal className="border-b border-[#141414]/10 pb-14 sm:pb-20">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#BF994A]" />
            <p className="eyebrow text-[#80622F]">Guest Reflections</p>
          </div>
          <h2 className="font-editorial mt-4 text-3xl font-normal text-[#141414] sm:text-5xl">
            Words From Women Across{" "}
            <span className="italic text-[#80622F]">Hennur &amp; Bengaluru</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#141414]/10 sm:mt-14 lg:grid-cols-3 lg:divide-y-0 lg:divide-x lg:divide-[#141414]/10">
            {TESTIMONIALS.map((item, idx) => (
              <blockquote
                key={item.author}
                className={`flex flex-col justify-between py-8 first:pt-0 last:pb-0 lg:py-0 ${
                  idx === 0
                    ? "lg:pr-10"
                    : idx === 1
                    ? "lg:px-10"
                    : "lg:pl-10"
                }`}
              >
                <div>
                  <span
                    className="font-editorial block text-5xl leading-none text-[#BF994A]/70"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <p className="font-editorial mt-2 text-xl italic leading-relaxed text-[#141414] sm:text-[1.35rem]">
                    {item.quote}
                  </p>
                </div>
                <div className="mt-8 border-t border-[#141414]/10 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#141414]">
                    {item.author}
                  </p>
                  <p className="mt-1 text-xs text-[#80622F]">{item.service}</p>
                </div>
              </blockquote>
            ))}
          </div>
        </Reveal>

        {/* FAQs */}
        <Reveal delayMs={100} className="mt-14 grid grid-cols-1 gap-8 sm:mt-20 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#BF994A]" />
              <p className="eyebrow text-[#80622F]">Good to Know</p>
            </div>
            <h2 className="font-editorial mt-4 text-3xl font-normal text-[#141414] sm:text-4xl">
              Frequently Asked{" "}
              <span className="italic text-[#80622F]">Questions</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C574F]">
              Everything you need to know before your Hair Botox, Nanoplastia,
              or bridal appointment.
            </p>
          </div>

          <div className="divide-y divide-[#141414]/10 border-t border-b border-[#141414]/10 lg:col-span-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-editorial text-xl text-[#141414] sm:text-2xl">
                      {faq.question}
                    </span>
                    <ChevronDownIcon
                      className={`h-5 w-5 shrink-0 text-[#80622F] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 mt-3.5"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl text-sm leading-[1.8] text-[#5C574F]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
