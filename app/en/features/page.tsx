import type { Metadata } from "next";
import { FeaturesPage } from "../../features-content";

export const metadata: Metadata = {
  title: "Features and gestures | eTefter",
  description: "Discover Quick Find, navigation, swipe, selection and the other features in the eTefter app.",
};

export default function EnglishFeaturesPage() {
  return <FeaturesPage locale="en" />;
}
