import type { Metadata } from "next";
import { createPageMetadata } from "../seo";
import { FeaturesPage } from "../features-content";

export const metadata: Metadata = createPageMetadata({
  title: "Funkcionalnosti i gestovi | eTefter",
  description:
    "Upoznajte Quick Find, kalendar, brzo zakazivanje, swipe akcije, evidenciju poslova, klijenata i dugovanja u eTefter aplikaciji.",
  path: "/features",
  locale: "sr",
  alternatePath: "/en/features",
});

export default function SerbianFeaturesPage() {
  return <FeaturesPage locale="sr" />;
}
