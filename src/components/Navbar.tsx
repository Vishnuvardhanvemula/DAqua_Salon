"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SALON_INFO } from "@/data/salon";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Visit Us", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidHeader = scrolled || pathname !== "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? "bg-[#0D0D0D]/95 backdrop-blur-md border-b border-white/10 py-3"
          : "bg-gradient-to-b from-black/75 via-black/35 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#C8A45D]/40 bg-black/70 p-0.5 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/logo_BGremoved.png"
              alt={SALON_INFO.name}
              fill
              sizes="44px"
              className="object-contain"
              priority
            />
          </div>
          <div className="block">
            <p className="font-editorial text-base sm:text-lg tracking-wide text-[#FAF8F5] leading-none">
              D&apos;s Aqua
            </p>
            <p className="mt-0.5 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#E7D3A4]">
              Beauty Salon For Women
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href.split("#")[0];
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs uppercase tracking-[0.2em] transition-colors ${
                  isActive
                    ? "text-[#E5CF9B]"
                    : "text-[#FAF8F5]/85 hover:text-[#E5CF9B]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href={SALON_INFO.phoneHref}
            className="flex items-center gap-2 text-xs tracking-wider text-[#FAF8F5]/80 transition-colors hover:text-[#E5CF9B]"
          >
            <PhoneIcon className="w-3.5 h-3.5 text-[#C8A45D]" />
            <span>{SALON_INFO.phoneDisplay}</span>
          </a>
          <Link
            href="/contact"
            className="border border-[#C8A45D] bg-[#C8A45D]/15 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF8F5] transition-all hover:bg-[#C8A45D] hover:text-[#111111]"
          >
            Book Appointment
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden rounded-md p-2 text-[#FAF8F5] hover:bg-white/10"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#111111]/98 px-6 py-6 backdrop-blur-lg">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/10 pb-3 text-xs uppercase tracking-[0.2em] text-[#FAF8F5]/90"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-3">
              <a
                href={SALON_INFO.phoneHref}
                className="flex items-center justify-center gap-2 border border-white/20 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF8F5]"
              >
                <PhoneIcon className="w-3.5 h-3.5 text-[#C8A45D]" />
                <span>{SALON_INFO.phoneDisplay}</span>
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="bg-[#C8A45D] py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#111111]"
              >
                Book Appointment
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
