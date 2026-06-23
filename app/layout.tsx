import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "./seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "eTefter | Dnevni pregled poslova i naplate",
    template: "%s | eTefter",
  },
  description:
    "eTefter drži poslove, klijente, dugovanja, uplate i troškove u jednom preglednom toku za male timove.",
  keywords: [
    "eTefter",
    "evidencija poslova",
    "evidencija klijenata",
    "dugovanja",
    "naplata",
    "PDF račun",
    "aplikacija za majstore",
    "servisna aplikacija",
  ],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "productivity",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "eTefter | Dnevni pregled poslova i naplate",
    description:
      "Poslovi, klijenti, dugovanja, uplate i troškovi u jednom preglednom toku za male timove.",
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "sr_RS",
    alternateLocale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        alt: "eTefter aplikacija za evidenciju poslova, klijenata i naplate.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eTefter | Dnevni pregled poslova i naplate",
    description:
      "Poslovi, klijenti, dugovanja, uplate i troškovi u jednom preglednom toku za male timove.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
