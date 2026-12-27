import type { Metadata } from "next";
import { DM_Sans, Kalam, Rozha_One } from "next/font/google";
import "./globals.css";

// Same text face as the main fest site.
const body = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
});

// Wedding-card lettering. Has real Devanagari, so शगुन is set, not faked.
const display = Rozha_One({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--font-display",
});

// Whatever the visitor writes. Also covers names typed in Hindi.
const pen = Kalam({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--font-pen",
});

export const metadata: Metadata = {
  title: "Shagun | Odyssey’27",
  description:
    "Every wedding has a shagun ka lifafa. This one goes to people who need it.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${pen.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
