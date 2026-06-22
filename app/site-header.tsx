"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.denis.tefter";

export function SiteHeader({ locale = "sr" }: { locale?: "sr" | "en" }) {
  const [hasBackdrop, setHasBackdrop] = useState(false);
  const isEnglish = locale === "en";
  const navItems = isEnglish
    ? [
        { label: "Features", href: "/en/features" },
        { label: "Pricing", href: "#pricing" },
        { label: "About", href: "#about" },
      ]
    : [
        { label: "Karakteristike", href: "/features" },
        { label: "Cena", href: "#cena" },
        { label: "O aplikaciji", href: "#o-aplikaciji" },
      ];

  useEffect(() => {
    const updateBackdrop = () => {
      setHasBackdrop(window.scrollY > 10);
    };

    updateBackdrop();
    window.addEventListener("scroll", updateBackdrop, { passive: true });

    return () => window.removeEventListener("scroll", updateBackdrop);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-5 py-4 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 sm:px-8 ${
        hasBackdrop
          ? "border-b border-white/[0.07] bg-[#15161C]/82 shadow-[0_12px_40px_rgba(0,0,0,0.2)] backdrop-blur-2xl"
          : "border-b border-transparent bg-transparent backdrop-blur-none"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-5">
        <Link
          href={isEnglish ? "/en" : "/"}
          className="flex items-center gap-2.5 text-[18px] font-semibold leading-none text-[#F5F5F7]"
          aria-label={isEnglish ? "eTefter home" : "eTefter početna"}
        >
          <span className="relative size-7 overflow-hidden rounded-[7px]">
            <Image
              src="/etefter-logo-3d.png"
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
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-200 hover:text-[#F5F5F7]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={isEnglish ? "/" : "/en"}
            hrefLang={isEnglish ? "sr" : "en"}
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-white/12 px-2.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#A8A8AF] transition hover:border-white/25 hover:text-white"
            aria-label={isEnglish ? "Prebaci na srpski" : "Switch to English"}
          >
            {isEnglish ? "SR" : "EN"}
          </Link>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shine-button inline-flex min-h-9 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-[#1B1D26] transition duration-200 hover:bg-[#F5F5F7] sm:px-5"
          >
            {isEnglish ? "Try for free" : "Probaj besplatno"}
          </a>
        </div>
      </nav>
    </header>
  );
}
