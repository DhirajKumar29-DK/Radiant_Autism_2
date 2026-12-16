import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";
import JsonLd from "@/components/JsonLd";
import { getSiteNavigationRecord } from "@/lib/page-visibility";

const plusJakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-plus-jakarta",
  weight: "300 800",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://radiant-autism.vercel.app";

export const viewport: Viewport = {
  themeColor: "#233F8C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Radiant Autism Center | ABA & Skill Therapy",
    template: "%s | Radiant Autism Center",
  },
  description:
    "OAP covered & RBA supervised Autism Center providing ABA therapy, speech therapy, occupational therapy & early intervention in Ontario.",
  keywords: [
    "Autism Center",
    "ABA Therapy",
    "IBI Therapy",
    "Speech Therapy",
    "Occupational Therapy",
    "OAP Covered Services",
    "RBA Supervised",
    "Behavior Consultation",
    "Early Intervention Social Groups",
    "Autism Therapy Ontario",
  ],
  authors: [{ name: "Radiant Autism Center", url: siteUrl }],
  creator: "Radiant Autism Center",
  publisher: "Radiant Autism Center",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Radiant Autism Center | ABA & Skill Therapy",
    description:
      "OAP covered & RBA supervised Autism Center providing ABA therapy, speech therapy, occupational therapy & early intervention in Ontario.",
    siteName: "Radiant Autism Center",
    images: [
      {
        url: "/hero_child_therapy.jpg",
        width: 1200,
        height: 630,
        alt: "Radiant Autism Center Child Therapy Session",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Radiant Autism Center | ABA & Skill Therapy",
    description:
      "OAP covered & RBA supervised Autism Center providing ABA therapy, speech therapy, occupational therapy & early intervention in Ontario.",
    images: ["/hero_child_therapy.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let initialNavLinks: { name: string; path: string }[] | undefined;

  try {
    const navRecord = await getSiteNavigationRecord();
    if (navRecord?.navItemsJson) {
      const parsed = JSON.parse(navRecord.navItemsJson);
      if (Array.isArray(parsed)) {
        initialNavLinks = parsed
          .filter((item: any) => item.isVisible !== false && (item.path || item.href))
          .map((item: any) => ({
            name: String(item.name || item.label || "Link"),
            path: String(item.path || item.href || "/"),
          }));
      }
    }
  } catch {
    // Fallback handled inside Navbar
  }

  return (
    <html lang="en" className={plusJakarta.variable}>
      <head>
        <JsonLd />
      </head>
      <body className="font-sans bg-slate-50 text-slate-900 antialiased selection:bg-sky-500 selection:text-white min-h-screen flex flex-col">
        <AppShell initialNavLinks={initialNavLinks}>{children}</AppShell>
      </body>
    </html>
  );
}
