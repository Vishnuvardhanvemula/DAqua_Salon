import Image from "next/image";
import Link from "next/link";
import { SALON_INFO } from "@/data/salon";
import { InstagramIcon, MessageCircleIcon, PhoneIcon } from "./Icons";

export function Footer() {
  return (
    <>
      <footer className="border-t border-white/10 bg-[#0B0B0B] pb-24 pt-12 text-[#FAF8F5]/70 lg:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-8">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-black transition-transform group-hover:scale-105">
              <Image
                src="/images/logo_latest.jpeg"
                alt={SALON_INFO.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-editorial text-lg text-[#FAF8F5]">
                {SALON_INFO.name}
              </p>
              <p className="text-xs text-[#FAF8F5]/60">
                {SALON_INFO.tagline} • {SALON_INFO.hours}
              </p>
            </div>
          </Link>

          <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.18em] text-[#FAF8F5]/75">
            <Link href="/" className="hover:text-[#FAEA9A]">
              Home
            </Link>
            <Link href="/services" className="hover:text-[#FAEA9A]">
              Services &amp; Bridal
            </Link>
            <Link href="/blog" className="hover:text-[#FAEA9A]">
              Journal
            </Link>
            <Link href="/contact" className="hover:text-[#FAEA9A]">
              Book &amp; Visit
            </Link>
          </div>

          <div className="text-xs text-[#FAF8F5]/55 sm:text-right">
            <div className="mb-2 flex flex-wrap items-center gap-4 sm:justify-end">
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FAF8F5]/75 hover:text-[#FAEA9A]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#BF994A]" />
                <span>{SALON_INFO.instagramHandle}</span>
              </a>
              <a
                href={SALON_INFO.makeupInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FAF8F5]/75 hover:text-[#FAEA9A]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#BF994A]" />
                <span>{SALON_INFO.makeupInstagramHandle}</span>
              </a>
            </div>
            <p>© 2026 {SALON_INFO.name}. All rights reserved.</p>
            <p className="mt-1">
              Hennur Bagalur Main Rd, Geddalahalli, Bengaluru 560077
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/15 bg-[#111111]/95 backdrop-blur-md lg:hidden">
        <a
          href={SALON_INFO.phoneHref}
          className="flex items-center justify-center gap-2 border-r border-white/10 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF8F5]"
        >
          <PhoneIcon className="h-4 w-4 text-[#BF994A]" />
          <span>Call Salon</span>
        </a>
        <a
          href={`https://wa.me/${SALON_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#BF994A] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]"
        >
          <MessageCircleIcon className="h-4 w-4" />
          <span>WhatsApp Book</span>
        </a>
      </div>
    </>
  );
}
