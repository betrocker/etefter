import type { Metadata } from "next";
import { EnglishLegalPage, type LegalSection } from "../legal-page";
import { createPageMetadata } from "../../seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy | eTefter",
  description: "Learn what data eTefter uses, why it is used and how it is processed.",
  path: "/en/privacy",
  locale: "en",
  alternatePath: "/privacy",
});

const sections: LegalSection[] = [
  {
    title: "1. Data the app collects",
    paragraphs: ["The app may store the following information entered by the user:"],
    list: [
      "account information", "username", "email address", "client information",
      "client first and last name", "phone number", "address", "notes", "job information",
      "job title and description", "job date and status", "price, expenses, payments and outstanding balances",
      "invoice items", "before and after photos", "company information", "company name", "company logo",
      "address, phone number, tax ID, registration number and bank account number",
    ],
  },
  {
    title: "2. How data is used",
    paragraphs: ["Data is used solely to provide the app's features, including:"],
    list: ["viewing and managing clients", "managing jobs and statuses", "tracking payments, expenses and outstanding balances", "generating PDF invoices", "displaying and storing job photos", "sending local reminders for scheduled jobs"],
  },
  {
    title: "3. Camera and photo library",
    paragraphs: ["The app may use the following device features:", "eTefter uses these permissions only when the user chooses to add a photo or company logo."],
    list: ["camera, to take before and after photos", "photo library, to select existing photos and a company logo"],
  },
  {
    title: "4. Notifications",
    paragraphs: ["The app may send local reminders related to jobs and scheduled appointments. Notifications are used only for app functionality and can be disabled in device settings."],
  },
  {
    title: "5. Data sharing and access",
    paragraphs: ["User data is not sold to third parties.", "Data is used only to operate the app and the services required for it to function.", "The app may use external services for:"],
    list: ["user authentication", "data and file storage", "subscription and in-app purchase processing"],
  },
  {
    title: "6. Data storage",
    paragraphs: ["Data may be stored locally on the device and/or in secure cloud services that enable the app to function.", "The user is responsible for the accuracy of the information entered into the app."],
  },
  {
    title: "7. Security",
    paragraphs: ["eTefter takes reasonable measures to protect user data, but no system for transmitting or storing data can be guaranteed to be completely secure."],
  },
  {
    title: "8. Data deletion",
    paragraphs: ["Users can delete individual records within the app.", "For additional questions about personal data and its removal, users can contact support."],
  },
  {
    title: "9. Children",
    paragraphs: ["The app is not intended for children under 13 and does not knowingly collect their data."],
  },
  {
    title: "10. Changes to this Privacy Policy",
    paragraphs: ["This policy may be updated from time to time. Continued use of the app after a change constitutes acceptance of the updated policy."],
  },
  { title: "11. Contact", contact: true },
];

export default function EnglishPrivacyPage() {
  return (
    <EnglishLegalPage
      title="Privacy Policy"
      subtitle="This page explains what data the eTefter app uses, why it is used and how it is processed while you use the app."
      intro={[
        <><strong className="font-semibold text-[#E4E4E8]">Last updated:</strong> March 21, 2026.</>,
        "The eTefter app helps users manage clients, jobs, payments, outstanding balances, before and after photos, company information and PDF invoices.",
        "By using the app, you agree to this Privacy Policy.",
      ]}
      sections={sections}
      serbianHref="/privacy"
    />
  );
}
