"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SALON_INFO, SERVICE_CATEGORIES } from "@/data/salon";
import {
  ArrowUpRightIcon,
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
} from "./Icons";

const TIME_SLOTS = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "6:00 PM – 8:00 PM",
  "Flexible / Any Time",
];

export function BookingSection() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const validServices = useMemo(() => {
    const names = new Set<string>();
    for (const cat of SERVICE_CATEGORIES) {
      names.add(cat.label);
      for (const item of cat.services) {
        names.add(item.name);
      }
    }
    return names;
  }, []);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [manualService, setManualService] = useState<string | null>(null);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState("");

  const hasValidPreselection = Boolean(
    preselectedService && validServices.has(preselectedService)
  );
  const service =
    manualService ??
    (hasValidPreselection && preselectedService
      ? preselectedService
      : "Hair Treatments & Smoothing");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [
      `Hello D's Aqua Beauty Salon For Women,`,
      `I would like to book an appointment:`,
      `• Name: ${name.trim() || "Guest"}`,
      `• Phone: ${phone.trim() || "Not provided"}`,
      `• Service: ${service}`,
      date ? `• Preferred Date: ${date}` : null,
      `• Preferred Time: ${timeSlot}`,
      notes.trim() ? `• Notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="book" className="overflow-x-hidden bg-[#0D0D0D] py-16 text-[#FAF8F5] sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Visit Us / Location Info */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#BF994A]" />
            <p className="eyebrow text-[#BF994A]">Visit The Studio</p>
          </div>
          <h2 className="font-editorial mt-4 text-3xl font-normal sm:text-5xl">
            Book Your{" "}
            <span className="italic text-[#FAEA9A]">Appointment</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF8F5]/75">
            Reserve your session via WhatsApp or call us directly. We are open
            every day of the week to welcome you.
          </p>

          <div className="mt-9 space-y-6 border-t border-white/10 pt-8 text-sm">
            <div className="flex items-start gap-3.5">
              <MapPinIcon className="mt-1 h-4 w-4 shrink-0 text-[#BF994A]" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#BF994A]">
                  Address
                </p>
                <p className="mt-1 leading-relaxed text-[#FAF8F5]/85">
                  {SALON_INFO.address}
                </p>
                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#FAEA9A] hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <ClockIcon className="mt-1 h-4 w-4 shrink-0 text-[#BF994A]" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#BF994A]">
                  Opening Hours
                </p>
                <p className="mt-1 text-[#FAF8F5]/85">{SALON_INFO.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <PhoneIcon className="mt-1 h-4 w-4 shrink-0 text-[#BF994A]" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#BF994A]">
                  Phone &amp; WhatsApp
                </p>
                <a
                  href={SALON_INFO.phoneHref}
                  className="mt-1 block text-base font-medium text-[#FAF8F5] hover:text-[#FAEA9A]"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <InstagramIcon className="mt-1 h-4 w-4 shrink-0 text-[#BF994A]" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#BF994A]">
                  Instagram
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1.5">
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#FAF8F5]/85 hover:text-[#FAEA9A]"
                  >
                    <span>{SALON_INFO.instagramHandle}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={SALON_INFO.makeupInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#FAF8F5]/85 hover:text-[#FAEA9A]"
                  >
                    <span>{SALON_INFO.makeupInstagramHandle} (Makeovers)</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive WhatsApp Request Form */}
        <div className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="border border-white/10 bg-[#181818] p-6 sm:p-10"
          >
            <p className="eyebrow text-[#BF994A]">
              Instant WhatsApp Concierge
            </p>
            <h3 className="font-editorial mt-2 text-2xl text-[#FAF8F5] sm:text-3xl">
              Request a Time Slot
            </h3>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5]/70"
                >
                  Your Name *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Divya Sharma"
                  className="mt-2 w-full border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF8F5] placeholder:text-white/30 focus:border-[#BF994A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5]/70"
                >
                  Phone Number *
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-2 w-full border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF8F5] placeholder:text-white/30 focus:border-[#BF994A] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="booking-service"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5]/70"
                  >
                    Service or Category
                  </label>
                  {hasValidPreselection && !manualService && (
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#FAEA9A]">
                      Selected from menu
                    </span>
                  )}
                </div>
                <select
                  id="booking-service"
                  value={service}
                  onChange={(e) => setManualService(e.target.value)}
                  className="mt-2 w-full border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF8F5] focus:border-[#BF994A] focus:outline-none"
                >
                  <optgroup label="Service Categories">
                    {SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.label}>
                        {cat.label}
                      </option>
                    ))}
                  </optgroup>
                  {SERVICE_CATEGORIES.map((cat) => (
                    <optgroup key={`${cat.id}-items`} label={cat.label}>
                      {cat.services.map((item) => (
                        <option key={item.name} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5]/70"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-2 w-full border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF8F5] focus:border-[#BF994A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-time"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5]/70"
                >
                  Preferred Time Slot
                </label>
                <select
                  id="booking-time"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="mt-2 w-full border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF8F5] focus:border-[#BF994A] focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="booking-notes"
                className="block text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5]/70"
              >
                Notes (Optional)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share preferred timing or hair/bridal details..."
                className="mt-2 w-full border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF8F5] placeholder:text-white/30 focus:border-[#BF994A] focus:outline-none"
              />
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 bg-[#BF994A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] transition-colors hover:bg-[#FAEA9A] cursor-pointer sm:w-auto"
              >
                <MessageCircleIcon className="h-4 w-4" />
                <span>Send via WhatsApp</span>
              </button>
              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex w-full items-center justify-center gap-2 border border-white/20 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:border-[#BF994A] hover:text-[#FAEA9A] sm:w-auto"
              >
                <PhoneIcon className="h-3.5 w-3.5 text-[#BF994A]" />
                <span>Call Directly</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
