import Link from "next/link";

type Locale = "sr" | "en";

const footerCopy = {
  sr: {
    features: "Karakteristike",
    privacy: "Privatnost",
    terms: "Uslovi korišćenja",
    links: {
      features: "/features",
      privacy: "/privacy",
      terms: "/terms",
    },
  },
  en: {
    features: "Features",
    privacy: "Privacy",
    terms: "Terms of use",
    links: {
      features: "/en/features",
      privacy: "/en/privacy",
      terms: "/en/terms",
    },
  },
} as const;

export function SiteFooter({ locale = "sr" }: { locale?: Locale }) {
  const copy = footerCopy[locale];

  return (
    <>
      <div aria-hidden="true" className="footer-separator" />

      <footer className="bg-[#101116] px-5 py-8 text-xs text-[#7E7E86] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>eTefter © 2026.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href={copy.links.features}
              className="transition-colors hover:text-[#F5F5F7]"
            >
              {copy.features}
            </Link>
            <Link
              href={copy.links.privacy}
              className="transition-colors hover:text-[#F5F5F7]"
            >
              {copy.privacy}
            </Link>
            <Link
              href={copy.links.terms}
              className="transition-colors hover:text-[#F5F5F7]"
            >
              {copy.terms}
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
