import type { Metadata } from "next";
import { Nunito, Playfair_Display } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Chatbot from "@/components/chatbot";

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pyunli.org"),
  title: {
    default: "Pyunli NGO | Together for Better Villages and Brighter Futures",
    template: "%s | Pyunli NGO",
  },
  description:
    "Pyunli is a nonprofit from Uttarakhand, India working in child education, women empowerment, rural development, environmental awareness, and Himalayan village support.",
  keywords: [
    "Pyunli",
    "NGO Uttarakhand",
    "child education NGO",
    "women empowerment NGO",
    "rural development India",
    "Himalayan village support",
  ],
  openGraph: {
    title: "Pyunli NGO",
    description:
      "Working with communities in Uttarakhand for education, dignity, and resilient Himalayan villages.",
    url: "https://pyunli.org",
    siteName: "Pyunli",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pyunli NGO",
    description: "A heartfelt nonprofit initiative from Uttarakhand, India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full text-[#5d4b1f]">
        <div className="relative flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <Chatbot />
        </div>
      </body>
    </html>
  );
}
