import type { Metadata } from "next";
import { createPageMetadata } from "../seo";
import { HomePage } from "../page";

export const metadata: Metadata = createPageMetadata({
  title: "eTefter | Jobs, clients and payments in one place",
  description:
    "eTefter keeps clients, jobs, outstanding payments, expenses and invoices in one clear workflow for tradespeople and small teams.",
  path: "/en",
  locale: "en",
  alternatePath: "/",
});

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
