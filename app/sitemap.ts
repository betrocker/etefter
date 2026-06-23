import type { MetadataRoute } from "next";
import { SITE_URL } from "./seo";

const lastModified = new Date("2026-06-23");

const routes = [
  { sr: "/", en: "/en", priority: 1 },
  { sr: "/features", en: "/en/features", priority: 0.9 },
  { sr: "/privacy", en: "/en/privacy", priority: 0.5 },
  { sr: "/terms", en: "/en/terms", priority: 0.5 },
  { sr: "/delete-account", en: "/en/delete-account", priority: 0.4 },
] as const;

const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap(({ sr, en, priority }) => [
    {
      url: absoluteUrl(sr),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: {
          "sr-RS": absoluteUrl(sr),
          en: absoluteUrl(en),
          "x-default": absoluteUrl(sr),
        },
      },
    },
    {
      url: absoluteUrl(en),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: {
          "sr-RS": absoluteUrl(sr),
          en: absoluteUrl(en),
          "x-default": absoluteUrl(sr),
        },
      },
    },
  ]);
}
