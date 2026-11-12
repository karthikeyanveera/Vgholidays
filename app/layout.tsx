import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import { TravelProvider } from "@/context/TravelContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import WishlistDrawer from "@/components/Wishlist";
import PackageComparisonModal from "@/components/PackageComparison";
import AnnouncementBar from "@/components/AnnouncementBar";
import OfflineBanner from "@/components/OfflineBanner";
import PwaInstallPrompt from "@/components/PwaInstallPrompt";
import PwaRegister from "@/components/PwaRegister";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VG Holidays | Discover Every Shade of India – Premium Tour Packages",
  description:
    "Handcrafted domestic holiday packages across India. Experience Manali snow peaks, serene Kerala houseboats, royal Rajasthan palaces, Kashmir shikaras, and Andaman beaches with VG Holidays.",
  keywords: [
    "VG Holidays",
    "India travel packages",
    "luxury tour operator India",
    "Manali tour packages",
    "Kerala backwaters houseboat",
    "Kashmir honeymoon package",
    "Jaipur royal heritage tour",
    "Andaman island vacation",
    "Goa holiday packages",
    "domestic tours India",
  ],
  authors: [{ name: "VG Holidays" }],
  openGraph: {
    title: "VG Holidays – Discover Every Shade of India",
    description:
      "Handcrafted Indian domestic tours. Authentic stays, private transportation, and unforgettable memories from Kashmir to Kanyakumari.",
    url: "https://vgholidays.in",
    siteName: "VG Holidays",
    images: [
      {
        url: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "VG Holidays – Premium Indian Travel",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VG Holidays | Discover Every Shade of India",
    description:
      "Handcrafted Indian holiday packages. Explore hills, beaches, heritage forts, and tranquil backwaters.",
    images: [
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "VG Holidays",
    image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80",
    description:
      "Premium Indian travel agency providing handcrafted domestic holiday packages, personalized itineraries, verified stays, and private transportation across India.",
    url: "https://vgholidays.in",
    telephone: "+91-9876543210",
    priceRange: "₹₹ - ₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "VG Holidays Suite 402, Tourism Plaza",
      addressLocality: "New Delhi",
      postalCode: "110001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "28.6139",
      longitude: "77.2090",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    areaServed: "India",
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-brand-bg text-brand-brown selection:bg-brand-yellow selection:text-brand-brown">
        <TravelProvider>
          <OfflineBanner />
          <AnnouncementBar />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppButton />
          <WishlistDrawer />
          <PackageComparisonModal />
          <PwaInstallPrompt />
          <PwaRegister />
        </TravelProvider>
      </body>
    </html>
  );
}

