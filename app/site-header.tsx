"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.denis.tefter";

type SiteHeaderProps = {
  locale?: "sr" | "en";
  sectionLinks?: "relative" | "absolute";
  languageHref?: string;
};

export function SiteHeader({
  locale = "sr",
  sectionLinks = "relative",
  languageHref,
}: SiteHeaderProps) {
  const [hasBackdrop, setHasBackdrop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isEnglish = locale === "en";
  const homeHref = isEnglish ? "/en" : "/";
  const sectionHref = (hash: string) =>
    sectionLinks === "absolute" ? `${homeHref}${hash}` : hash;
  const navItems = isEnglish
    ? [
        { label: "Features", href: "/en/features" },
        { label: "Pricing", href: sectionHref("#pricing") },
        { label: "About", href: sectionHref("#about") },
      ]
    : [
        { label: "Karakteristike", href: "/features" },
        { label: "Cena", href: sectionHref("#cena") },
        { label: "O aplikaciji", href: sectionHref("#o-aplikaciji") },
      ];
  const resolvedLanguageHref = languageHref ?? (isEnglish ? "/" : "/en");

  useEffect(() => {
    const updateBackdrop = () => {
      setHasBackdrop(window.scrollY > 10);
    };

    updateBackdrop();
    window.addEventListener("scroll", updateBackdrop, { passive: true });

    return () => window.removeEventListener("scroll", updateBackdrop);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-5 py-4 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 sm:px-8 ${
        hasBackdrop || isMenuOpen
          ? "border-b border-white/[0.07] bg-[#15161C]/82 shadow-[0_12px_40px_rgba(0,0,0,0.2)] backdrop-blur-2xl"
          : "border-b border-transparent bg-transparent backdrop-blur-none"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-5">
        <Link
          href={homeHref}
          className="flex items-center gap-2.5 text-[18px] font-semibold leading-none text-[#F5F5F7]"
          aria-label={isEnglish ? "eTefter home" : "eTefter početna"}
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="relative size-7 overflow-hidden rounded-[7px]">
            <Image
              src="/etefter-logo-3d-512.jpg"
              alt=""
              width={34}
              height={34}
              className="absolute left-1/2 top-1/2 size-[34px] max-w-none -translate-x-1/2 -translate-y-1/2"
            />
          </span>
          <span>eTefter</span>
        </Link>

        <div className="hidden items-center gap-12 text-sm text-[#7E7E86] md:flex lg:gap-16">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors duration-200 hover:text-[#F5F5F7]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={resolvedLanguageHref}
            hrefLang={isEnglish ? "sr" : "en"}
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-white/12 px-2.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#A8A8AF] transition hover:border-white/25 hover:text-white"
            aria-label={isEnglish ? "Prebaci na srpski" : "Switch to English"}
            onClick={() => setIsMenuOpen(false)}
          >
            {isEnglish ? "SR" : "EN"}
          </Link>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shine-button hidden min-h-9 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-[#1B1D26] transition duration-200 hover:bg-[#F5F5F7] sm:inline-flex sm:px-5"
          >
            {isEnglish ? "Try for free" : "Probaj besplatno"}
          </a>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-white/12 text-[#F5F5F7] transition hover:border-white/25 md:hidden"
            aria-label={isEnglish ? "Open menu" : "Otvori meni"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-site-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="relative block size-4">
              <span
                className={`absolute left-0 top-[3px] h-px w-4 bg-current transition duration-200 ${
                  isMenuOpen ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[8px] h-px w-4 bg-current transition duration-200 ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[13px] h-px w-4 bg-current transition duration-200 ${
                  isMenuOpen ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-site-menu"
        className={`mx-auto grid max-w-6xl overflow-hidden transition-[grid-template-rows,opacity,margin-top] duration-250 md:hidden ${
          isMenuOpen
            ? "mt-4 grid-rows-[1fr] opacity-100"
            : "mt-0 grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="rounded-[28px] border border-white/[0.08] bg-[#1B1D26]/95 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.34)]">
            <div className="grid gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-[15px] font-medium text-[#D7D8DE] transition hover:bg-white/[0.06] hover:text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shine-button mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-[#1B1D26] transition duration-200 hover:bg-[#F5F5F7]"
              onClick={() => setIsMenuOpen(false)}
            >
              {isEnglish ? "Try for free" : "Probaj besplatno"}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
