import type { Metadata } from "next";
import { FeaturesPage } from "../features-content";

export const metadata: Metadata = {
  title: "Funkcionalnosti i gestovi | eTefter",
  description: "Upoznajte Quick Find, brzu navigaciju, swipe, izbor i ostale funkcionalnosti eTefter aplikacije.",
};

export default function SerbianFeaturesPage() {
  return <FeaturesPage locale="sr" />;
}
