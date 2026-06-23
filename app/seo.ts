import type { Metadata } from "next";

export const SITE_URL = "https://etefter.app";
export const SITE_NAME = "eTefter";
export const OG_IMAGE = "/og-image.jpg";

type Locale = "sr" | "en";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  alternatePath: string;
};

const localeMeta = {
  sr: {
    ogLocale: "sr_RS",
    alternateLocale: "en_US",
    imageAlt:
      "eTefter aplikacija za evidenciju poslova, klijenata i naplate.",
  },
  en: {
    ogLocale: "en_US",
    alternateLocale: "sr_RS",
    imageAlt: "eTefter app for jobs, clients and payments.",
  },
} as const;

export function createPageMetadata({
  title,
  description,
  path,
  locale,
  alternatePath,
}: PageMetadataInput): Metadata {
  const text = localeMeta[locale];
  const alternateLocale = locale === "sr" ? "en" : "sr-RS";
  const canonicalLocale = locale === "sr" ? "sr-RS" : "en";

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: path,
      languages: {
        [canonicalLocale]: path,
        [alternateLocale]: alternatePath,
        "x-default": locale === "sr" ? path : alternatePath,
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: text.ogLocale,
      alternateLocale: text.alternateLocale,
      images: [
        {
          url: OG_IMAGE,
          alt: text.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
