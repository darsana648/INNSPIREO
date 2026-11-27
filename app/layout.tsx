import type { Metadata } from "next";
import { Cormorant, Jost, Mrs_Saint_Delafield } from "next/font/google";

import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { site } from "@/lib/site";

/* The reference theme's font trio. */
const jost = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const script = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Innspireo — Hospitality Management, Staffing & Training in Kochi",
    template: `%s — ${site.name}`,
  },
  description: site.tagline,
  keywords: [
    "hospitality management Kochi",
    "hotel staffing Kerala",
    "hospitality recruitment India",
    "restaurant consultancy Kochi",
    "hospitality training Kerala",
  ],
  openGraph: {
    title: "Innspireo — Hospitality Management, Staffing & Training",
    description: site.tagline,
    type: "website",
    siteName: site.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/*
          Reveals hide their content until JavaScript observes them. Without
          JS that would leave empty sections, so force everything visible.
        */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;clip-path:none!important}.reveal img{transform:none!important}`}</style>
        </noscript>
      </head>
      <body
        className={`${jost.variable} ${cormorant.variable} ${script.variable} antialiased`}
      >
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-gold focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        <ScrollProgress />
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
