import type { Metadata } from "next";
import { HomePage } from "../page";

export const metadata: Metadata = {
  title: "eTefter | Jobs, clients and payments in one place",
  description:
    "eTefter keeps clients, jobs, outstanding payments, expenses and invoices in one clear workflow for tradespeople and small teams.",
};

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
