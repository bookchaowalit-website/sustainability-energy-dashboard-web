import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { socialCard } from "../lib/social-card";

// The font variable sits on <html>: the Dashboard shell tokens live on :root and read it from there.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const SOCIAL_CARD = socialCard("https://energy.bookchaowalit.com");

export const metadata: Metadata = {
  title: "Energy | Bookchaowalit",
  description: "A sample building's hourly electricity load: peak, total, quietest hour and three sites. Synthetic readings, no meter.",
  openGraph: { type: "website", url: "/", title: "Energy | Bookchaowalit", description: "A sample building's hourly electricity load: peak, total, quietest hour and three sites. Synthetic readings, no meter.", ...SOCIAL_CARD.openGraph },
  twitter: SOCIAL_CARD.twitter,
  metadataBase: new URL("https://energy.bookchaowalit.com"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
