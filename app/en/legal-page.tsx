import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export type LegalSection = {
  title: string;
  paragraphs?: ReactNode[];
  list?: string[];
  action?: { href: string; label: string };
  contact?: boolean;
};

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5 pl-5 text-[15px] leading-7 text-[#A8A8AF] marker:text-[#A7B5FF] sm:text-base">
      {items.map((item) => <li key={item} className="pl-2">{item}</li>)}
    </ul>
  );
}

export function EnglishLegalPage({
  title,
  subtitle,
  intro,
  sections,
  serbianHref,
}: {
  title: string;
  subtitle: string;
  intro: ReactNode[];
  sections: LegalSection[];
  serbianHref: string;
}) {
  return (
    <main lang="en" className="min-h-screen bg-[#0B0B0F] text-[#F5F5F7]">
      <header className="border-b border-white/[0.07] bg-[#0B0B0F]/85 px-5 py-4 backdrop-blur-xl sm:px-8">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link href="/en" className="flex items-center gap-2.5 text-[18px] font-semibold leading-none" aria-label="eTefter home">
            <span className="relative size-7 overflow-hidden rounded-[7px]">
              <Image src="/etefter-logo-3d.png" alt="" width={34} height={34} className="absolute left-1/2 top-1/2 size-[34px] max-w-none -translate-x-1/2 -translate-y-1/2" />
            </span>
            <span>eTefter</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href={serbianHref} hrefLang="sr" className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#A7B5FF] transition-colors hover:text-white">SR</Link>
            <Link href="/en" className="text-sm text-[#8F919B] transition-colors hover:text-white">← Back home</Link>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[430px] w-[900px] max-w-[110vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(105,124,255,0.16),transparent_66%)]" />
        <div className="relative mx-auto max-w-[780px]">
          <div className="mb-14 sm:mb-18">
            <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#A7B5FF]">eTefter</p>
            <h1 className="mt-5 bg-gradient-to-r from-white to-[#A8A8AF] bg-clip-text text-[42px] font-bold leading-[1.08] tracking-[-0.04em] text-transparent sm:text-[56px]">{title}</h1>
            <p className="mt-6 max-w-[700px] text-base leading-8 text-[#8F919B] sm:text-lg">{subtitle}</p>
          </div>

          <article className="rounded-[28px] border border-white/[0.07] bg-[#111218]/80 px-6 py-8 shadow-[0_30px_100px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] sm:px-10 sm:py-11">
            <div className="mb-10 space-y-4 text-[15px] leading-7 text-[#92949D] sm:text-base sm:leading-8">
              {intro.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            {sections.map((section) => (
              <section key={section.title} className="border-t border-white/[0.07] py-9 first:border-t-0 first:pt-0 sm:py-11">
                <h2 className="bg-gradient-to-r from-white to-[#B8BCC8] bg-clip-text text-[22px] font-semibold tracking-[-0.025em] text-transparent sm:text-[24px]">{section.title}</h2>
                <div className="mt-4 space-y-4 text-[15px] leading-7 text-[#92949D] sm:text-base sm:leading-8">
                  {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  {section.list ? <List items={section.list} /> : null}
                  {section.action ? (
                    <a href={section.action.href} className="shine-button mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#1B1D26] transition hover:bg-[#F5F5F7]">{section.action.label}</a>
                  ) : null}
                  {section.contact ? (
                    <div className="rounded-2xl border border-[#A7B5FF]/15 bg-[#A7B5FF]/[0.055] p-5 sm:p-6">
                      <p className="font-semibold text-[#E4E4E8]">eTefter support</p>
                      <p className="mt-1">Email: <a href="mailto:podrska@etefter.app" className="text-[#B9C3FF] underline decoration-[#A7B5FF]/35 underline-offset-4 transition-colors hover:text-white">podrska@etefter.app</a></p>
                    </div>
                  ) : null}
                </div>
              </section>
            ))}
          </article>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] px-5 py-8 text-xs text-[#7E7E86] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <p>eTefter © 2026.</p>
          <div className="flex gap-6">
            <Link href="/en/privacy" className="transition-colors hover:text-white">Privacy</Link>
            <Link href="/en/terms" className="transition-colors hover:text-white">Terms of use</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
