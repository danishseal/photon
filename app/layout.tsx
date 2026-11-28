import type { Metadata } from "next";
import { Azeret_Mono, Inter, Manrope } from "next/font/google";
import "./globals.css";
import "./photon.css";

// The original headings use PolySans (a commercial typeface). Manrope is the
// closest freely licensed variable font by measured text width; swap this one
// declaration if you hold a PolySans licence.
const poly = Manrope({ variable: "--font-poly-face", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter-face", subsets: ["latin"] });
const azeret = Azeret_Mono({ variable: "--font-azeret-face", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Photon | Bring your agents to iMessage, WhatsApp, Telegram, Slack, and beyond",
  description:
    "An enterprise-ready framework that connects your agents to SMS/RCS, iMessage, WhatsApp, Discord, Slack, Telegram, and other interfaces people use every day.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" className={`${poly.variable} ${inter.variable} ${azeret.variable}`}>
      <body>{children}</body>
    </html>
  );
}
