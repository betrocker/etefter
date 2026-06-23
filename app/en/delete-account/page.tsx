import type { Metadata } from "next";
import { EnglishLegalPage, type LegalSection } from "../legal-page";
import { createPageMetadata } from "../../seo";

const DELETE_REQUEST_URL = "mailto:podrska@etefter.app?subject=eTefter%20account%20deletion%20request&body=Hello%2C%0A%0AI%20would%20like%20to%20delete%20my%20eTefter%20account%20and%20associated%20data.%0A%0AAccount%20email%3A%20%0AUsername%20(optional)%3A%20%0A%0AThank%20you.";

export const metadata: Metadata = createPageMetadata({
  title: "Delete account | eTefter",
  description: "Instructions for requesting deletion of an eTefter account and its associated data.",
  path: "/en/delete-account",
  locale: "en",
  alternatePath: "/delete-account",
});

const sections: LegalSection[] = [
  {
    title: "1. How to request account deletion",
    paragraphs: [<>Send a request from the email address linked to your eTefter account to <a href="mailto:podrska@etefter.app" className="text-[#B9C3FF] underline decoration-[#A7B5FF]/35 underline-offset-4 transition-colors hover:text-white">podrska@etefter.app</a>.</>, "Include the following information:"],
    list: ["email subject: “eTefter account deletion request”", "the email address linked to the account", "your username, if available"],
    action: { href: DELETE_REQUEST_URL, label: "Send deletion request" },
  },
  {
    title: "2. Identity verification",
    paragraphs: ["To protect your account, we may ask for additional confirmation that the request was submitted by the account owner. Never send your password, payment card details or other sensitive information by email."],
  },
  {
    title: "3. Data that will be deleted",
    paragraphs: ["Once the request is confirmed, data associated with the account will be deleted, including:"],
    list: ["user account and profile information", "client and contact information", "jobs, statuses, notes and invoice items", "payment, expense and outstanding balance records", "before and after photos and the company logo", "company information and other files stored with the account"],
  },
  {
    title: "4. Data that may be temporarily retained",
    paragraphs: ["Limited data may be retained where necessary to comply with legal obligations, prevent abuse, resolve disputes or protect system security.", "Such data is kept only to the extent necessary and for the period required by applicable law or a legitimate security purpose, after which it is deleted or anonymized."],
  },
  {
    title: "5. Request processing time",
    paragraphs: ["After account ownership is successfully confirmed, we will process the request as soon as reasonably possible and no later than 30 days. You will receive an email when the process is complete."],
  },
  {
    title: "6. Google Play subscription",
    paragraphs: ["Deleting your eTefter account does not automatically cancel an active subscription. If you have a subscription, cancel it separately through your Google Play account before or after submitting the deletion request."],
  },
  {
    title: "7. Deleting individual records",
    paragraphs: ["If you do not want to delete your entire account, you can remove individual clients, jobs, payments, expenses, photos and other records directly within the app."],
  },
  { title: "8. Contact", contact: true },
];

export default function EnglishDeleteAccountPage() {
  return (
    <EnglishLegalPage
      title="Delete your account and data"
      subtitle="This page explains how to request permanent deletion of your eTefter account and the data associated with it."
      intro={[
        <><strong className="font-semibold text-[#E4E4E8]">Last updated:</strong> March 21, 2026.</>,
        "Account deletion is permanent. Once the process is complete, the account and data covered by the request cannot be restored.",
      ]}
      sections={sections}
      serbianHref="/delete-account"
    />
  );
}
