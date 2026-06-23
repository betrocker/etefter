import type { Metadata } from "next";
import { createPageMetadata } from "../../seo";
import { FeaturesPage } from "../../features-content";

export const metadata: Metadata = createPageMetadata({
  title: "Features and gestures | eTefter",
  description:
    "Discover Quick Find, calendar scheduling, swipe actions, job tracking, client records and outstanding payments in the eTefter app.",
  path: "/en/features",
  locale: "en",
  alternatePath: "/features",
});

export default function EnglishFeaturesPage() {
  return <FeaturesPage locale="en" />;
}
