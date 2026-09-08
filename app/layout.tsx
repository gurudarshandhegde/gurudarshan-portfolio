import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gurudarshan D Hegde | SEO Expert in Bangalore | AEO & GEO",
  description:
    "Gurudarshan D Hegde is an SEO Expert in Bangalore with 3+ years of experience in SEO, AEO & GEO, helping brands improve search visibility and rankings.",
  alternates: {
    canonical: "https://gurudarshan-d-hegde.vercel.app/",
  },
  icons: {
    icon: "/logo-mark.svg",
  },
  other: {
    "google-site-verification": "fRD9JFm6BkfePQ-Zu-JzQXq4EdzlR9lzJtyw_XmSjtw",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
