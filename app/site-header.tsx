"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.denis.tefter";

const navItems = [
  { label: "Karakteristike", href: "#karakteristike" },
  { label: "Cena", href: "#cena" },
  { label: "O aplikaciji", href: "#o-aplikaciji" },
];

export function SiteHeader() {
  const [hasBackdrop, setHasBackdrop] = useState(false);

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
          ? "border-b border-white/10 bg-[#1B1D26]/76 shadow-[0_12px_40px_rgba(0,0,0,0.24)] backdrop-blur-2xl"
          : "border-b border-transparent bg-transparent backdrop-blur-none"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-5">
        <a
          href="#"
          className="flex items-center gap-2.5 text-[18px] font-semibold leading-none text-[#F5F5F7]"
          aria-label="eTefter početna"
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
        </a>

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

        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shine-button inline-flex min-h-9 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-[#1B1D26] transition duration-200 hover:bg-[#F5F5F7]"
        >
          Probaj besplatno
        </a>
      </nav>
    </header>
  );
}
