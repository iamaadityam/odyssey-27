import type { Metadata } from "next";
import { Caveat, DM_Sans } from "next/font/google";
import "./site.css";

// The two faces the fest site already loads.
const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans",
});
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Shagun | Odyssey’27",
  description:
    "Every wedding has a shagun envelope. This one goes to people who need it.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${dmSans.variable} ${caveat.variable}`}>
      <body className={dmSans.className}>{children}</body>
    </html>
  );
}
