import type { Metadata, Viewport } from "next";
import { Manrope, Newsreader } from "next/font/google";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jk-hospital-pearl.vercel.app"),
  title: {
    default: "JK Hospital | Specialist Care in Lakshmipura, Bengaluru",
    template: "%s | JK Hospital",
  },
  description:
    "JK Hospital is a 100-bed Level 3 hospital in Lakshmipura, Bengaluru, offering specialist-led care, diagnostics, emergency support and inpatient services.",
  keywords: [
    "JK Hospital",
    "hospital in Lakshmipura",
    "hospital near Hesaraghatta",
    "hospital Bengaluru",
    "emergency care Lakshmipura",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "JK Hospital",
    title: "JK Hospital | Healing hands. Caring hearts.",
    description:
      "A 100-bed Level 3 hospital bringing specialist-led care closer to families in North Bengaluru.",
    images: [
      {
        url: "/images/facilities/exterior.jpg",
        width: 1600,
        height: 900,
        alt: "JK Hospital in Lakshmipura, Bengaluru",
      },
    ],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#093f3b",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${newsreader.variable}`}>{children}</body>
    </html>
  );
}
