import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import { TravelProvider } from "@/context/TravelContext";
import { AuthProvider } from "@/context/AuthContext";
import { SiteConfigProvider } from "@/context/SiteConfigContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { LazyLayoutOverlays } from "@/components/LayoutExtras";
import { getPublishedPackageCards } from "@/lib/packages-db";
import { getSiteSettings } from "@/lib/site-db";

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
  metadataBase: new URL("https://vgholidays.in"),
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
        url: "/images/kashmir-dal-lake.jpg",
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
      "/images/kashmir-dal-lake.jpg",
    ],
  },
  manifest: "/manifest.json",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [initialPackages, siteSettings] = await Promise.all([
    getPublishedPackageCards(),
    getSiteSettings(),
  ]);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteSettings.businessName || "VG Holidays",
    image: siteSettings.homepageConfig.heroImage || "/images/kashmir-dal-lake.jpg",
    description:
      "Premium Indian travel agency providing handcrafted domestic holiday packages, personalized itineraries, verified stays, and private transportation across India.",
    url: "https://vgholidays.in",
    email: siteSettings.contactEmail || "vgholidays579@gmail.com",
    telephone: `+${siteSettings.whatsappNumber}`,
    priceRange: "₹₹ - ₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Ground Floor, 9/348/123, SK Complex, Pachapalayam Road, Siruvani Nagar, Near Bus Stop, Pachapalayam",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      postalCode: "641010",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "11.0168",
      longitude: "76.9558",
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
        <SiteConfigProvider initialSettings={siteSettings}>
          <AuthProvider>
            <TravelProvider initialPackages={initialPackages}>
              <Navbar />
              <main className="min-h-screen">{children}</main>
              <Footer />
              <WhatsAppButton />
              <LazyLayoutOverlays />
            </TravelProvider>
          </AuthProvider>
        </SiteConfigProvider>
      </body>
    </html>
  );
}

