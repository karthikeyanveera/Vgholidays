# VG Holidays – Premium Indian Travel Agency Website

A complete, modern, high-converting, and responsive domestic travel agency website built for **VG Holidays**, showcasing authentic Indian tourist photography, editorial design, rich micro-animations, and client-side travel tools.

---

## 🌟 Key Highlights & Features

- **Brand Identity & Aesthetic**: Custom luxury editorial palette featuring Golden Yellow (`#F5B700`), Cream (`#FFF3C4`), Dark Brown (`#2B2410`), and Warm Background (`#FFFDF5`), paired with Google **Fraunces** serif typography for expressive headings and **DM Sans** for legible body text.
- **Authentic Indian Photography**: 100% verified, high-resolution location-specific photographs covering Kashmir, Manali, Ladakh, Shimla, Rishikesh, Jaipur, Udaipur, Jaisalmer, Kerala Backwaters, Munnar, Ooty, Coorg, Hampi, Kanyakumari, Darjeeling, Meghalaya, Sikkim, Kaziranga, Goa, Andaman, Varkala, and Lakshadweep.
- **Floating Pill Navigation**: Glassmorphic sticky navbar with active highlight transitions, dark &quot;Enquire Now&quot; button, quick wishlist counter badge, compare tool drawer, and mobile menu.
- **Cinematic Hero**: Word-by-word heading reveal (&quot;Discover every shade of India.&quot;), slow background zoom, staggered action buttons, location badge, and a rotating Incredible India sun seal.
- **Destination Marquee**: Infinite smooth marquee strip featuring popular tourist circuits with hover-pause and reduced-motion compatibility.
- **Interactive Regional Explorer**: Tabbed regional explorer (North India, Rajasthan, South India, East &amp; North-East, Beaches) with smooth Framer Motion transitions.
- **Horizontal Storytelling Experience**: Horizontal sliding photo-journal showcasing Kashmir, Ladakh, Kerala, Jaipur, Goa, and Meghalaya.
- **Smart Trip Finder**: Instant client-side package matcher by region, budget (INR), group size, duration, and travel style without login.
- **8 Signature Tour Packages**:
  1. Manali Escape – 5D / 4N
  2. Kerala Backwater Experience – 6D / 5N
  3. Jaipur Heritage Tour – 3D / 2N
  4. Goa Beach Holiday – 4D / 3N
  5. Kashmir Valley Tour – 6D / 5N
  6. Ooty &amp; Coonoor Retreat – 4D / 3N
  7. Ladakh Adventure – 7D / 6N
  8. Andaman Island Escape – 6D / 5N
- **Dynamic Package Detail Routes (`/packages/[slug]`)**: Day-by-day expandable itinerary, photo gallery switcher, accommodation, transportation, inclusions/exclusions, activities, package FAQs, and sticky booking card.
- **Six Kinds of Holiday Themes**: Arch-shaped photographic cards for Hills, Beaches, Heritage, Wildlife, Honeymoon, and Family.
- **Package Comparison Tool**: Compare up to 3 itineraries side-by-side with easy removal and mobile responsiveness.
- **Wishlist System**: `localStorage`-persisted heart-based wishlist drawer working seamlessly with zero authentication.
- **Special Offers**: Transparent perks for Early Bird, Family Holidays, Honeymooners, and Seasonal bookings with one-click promo copy.
- **Travel Inspiration Gallery**: Asymmetric masonry grid with full-screen lightbox modal and keyboard navigation (`Left`, `Right`, `Esc`).
- **Interactive India Map**: Scalable vector map with plotted interactive pins opening instant destination cards.
- **WhatsApp Concierge &amp; Validation**: Built with React Hook Form and Zod, validating 10-digit Indian numbers and generating preformatted WhatsApp messages via `wa.me`.
- **SEO &amp; Deployment**: Comprehensive OpenGraph, Twitter card, `sitemap.ts`, `robots.ts`, and Schema.org `TravelAgency` JSON-LD.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion &amp; GSAP ScrollTrigger
- **Icons**: Lucide React
- **Forms &amp; Validation**: React Hook Form + Zod
- **Image Optimization**: Next.js `next/image`

---

## 📂 Project Structure

```
├── app/
│   ├── about/
│   │   └── page.tsx              # Dedicated About Us page
│   ├── contact/
│   │   └── page.tsx              # Contact info & Enquiry Desk
│   ├── destinations/
│   │   └── page.tsx              # Full destinations catalog with filters
│   ├── packages/
│   │   ├── page.tsx              # All packages catalog with search & sort
│   │   └── [slug]/
│   │       └── page.tsx          # Dynamic package detail routes
│   ├── globals.css               # Editorial CSS, scrollbars & animations
│   ├── layout.tsx                # App root layout, fonts, JSON-LD, Context
│   ├── page.tsx                  # Complete homepage experience
│   ├── robots.ts                 # Dynamic robots.txt
│   └── sitemap.ts                # Dynamic sitemap.xml
│
├── components/
│   ├── About.tsx                 # About overview section
│   ├── DestinationExplorer.tsx   # Regional tabs & dynamic showcase
│   ├── DestinationMarquee.tsx    # Smooth infinite ticker
│   ├── EnquiryForm.tsx           # Zod-validated WhatsApp enquiry form
│   ├── FAQ.tsx                   # Animated accordion FAQ
│   ├── Footer.tsx                # Multi-column brand footer
│   ├── Hero.tsx                  # Cinematic hero with rotating sun seal
│   ├── HolidayThemes.tsx         # 6 Arch-shaped holiday theme cards
│   ├── HorizontalDestinations.tsx# Horizontal scrolling storytelling
│   ├── IndiaMap.tsx              # Interactive map explorer with pins
│   ├── Navbar.tsx                # Floating rounded pill navbar
│   ├── PackageCard.tsx           # Magazine-style hanging card component
│   ├── PackageComparison.tsx     # 3-way package comparison modal
│   ├── PackageDetails.tsx        # Dynamic itinerary details view
│   ├── PopularPackages.tsx       # 8 signature packages grid
│   ├── SpecialOffers.tsx         # Curated promotions & promo codes
│   ├── Testimonials.tsx          # Animated review slider
│   ├── TravelGallery.tsx         # Masonry grid with keyboard lightbox
│   ├── TripFinder.tsx            # Interactive smart trip matcher
│   ├── WhatsAppButton.tsx        # Floating persistent WhatsApp button
│   ├── WhyChooseUs.tsx           # Trust & value proposition cards
│   └── Wishlist.tsx              # LocalStorage slide-over drawer
│
├── context/
│   └── TravelContext.tsx         # State management for wishlist & compare
│
├── data/
│   ├── destinations.ts           # 23 authentic Indian destinations
│   ├── faq.ts                    # Customer questions and answers
│   ├── gallery.ts                # Masonry travel gallery images & captions
│   ├── offers.ts                 # Special offers & promotional perks
│   ├── packages.ts               # 8 signature packages with itineraries
│   ├── testimonials.ts           # Verified guest review records
│   ├── themes.ts                 # Six holiday travel themes
│   └── types.ts                  # Central TypeScript definitions
│
├── public/
│   └── images/                   # Local folder structure for image overrides
│       ├── destinations/
│       ├── gallery/
│       ├── hero/
│       ├── packages/
│       ├── testimonials/
│       └── themes/
│
├── .env.example                  # Environment variables template
├── next.config.ts                # Next.js image domain configuration
├── tailwind.config.ts            # Brand colors, fonts, and keyframes
└── tsconfig.json                 # TypeScript compiler options
```

---

## 🚀 Getting Started

### 1. Installation

Install all required dependencies:

```bash
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and configure your business WhatsApp number (without `+` or spaces):

```bash
cp .env.example .env.local
```

Example in `.env.local`:
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```

### 3. Local Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build

To verify and produce an optimized production build:

```bash
npm run build
npm run start
```

---

## 🧭 Phase 8: Advanced Travel Features

Phase 8 elevates VG Holidays with comprehensive traveller-focused tools, offline capabilities, and authentic trip planning workflows:

### 1. Package Customizer (`data/addons.ts`)
- Interactive add-ons on every package detail page (luxury vehicle upgrade, private station transfers, extra night stays, candlelight dinners, adventure permits, professional vacation photographer).
- Real-time animated price calculator with breakdown and legal disclaimer (*"Indicative price. Final price depends on dates and availability"*).
- Pre-formats customized add-on quotes into WhatsApp enquiries.

### 2. Indian Traveller Preference Filters & Tags
- Filter packages by dietary and accessibility needs:
  - `Pure Veg friendly`
  - `Jain food available`
  - `Senior-citizen friendly`
  - `Kid-friendly`
  - `Pet-friendly`
  - `Wheelchair accessible`
  - `Low-altitude`
  - Fitness levels: `Easy`, `Moderate`, `Challenging`.
- Tag badges across package cards, featured cards, and package detail views, with an explicit `Confirm with VG Holidays` flag for unverified claims.

### 3. Travel Essentials and Permits Guide (`data/essentials.ts`)
- Pre-travel dossier for sensitive regions (Ladakh Inner Line Permit, Sikkim PAP, Andaman RAP, Meghalaya, Manali Rohtang pass regulations).
- Covers altitude acclimation guidelines, post-paid SIM coverage (Jio/Airtel/BSNL rules), cash & ATM availability in high-altitude terrain, and climate-specific packing notes.
- Mandatory legal notice: *"Rules change. Please verify with official sources before travel."*

### 4. Interactive Route Map (`data/routes.ts`)
- Interactive Leaflet & OpenStreetMap routing map embedded on package detail pages.
- Dynamically imported with `ssr: false` to ensure zero hydration issues.
- Pinpoints verified Survey of India & OpenStreetMap coordinates for every stop along the daily itinerary.
- Displays animated polyline paths and an active stop highlight indicator with mobile collapsible view.

### 5. How To Reach Guide (`data/destinations.ts`)
- Transit guide on all 23 destinations and package detail pages.
- Details nearest functional airport (IATA code), nearest major railway station, and scenic road highway access with approximate driving times.

### 6. Instagram-Style Destination Stories (`data/stories.ts`)
- Homepage story bar with circular destination avatars (Kashmir, Jaipur, Kerala, Ladakh, Andaman).
- Fullscreen immersive story viewer with progress bars, tap navigation (left 30% back, right 70% forward), swipe-down to dismiss, hold to pause, keyboard shortcuts, and `prefers-reduced-motion` compliance.

### 7. Group & Corporate Tours (`/group-tours`)
- Dedicated inquiry page for corporate offsites, family reunions, and college group tours.
- Interactive multi-parameter builder (group size, accommodation style, meal plan, conference halls, team-building activities).
- Formats structured WhatsApp briefing for group desks.

### 8. Package Brochure Print / Save as PDF
- Branded editorial `@media print` styling on package detail pages.
- Automatically strips navigation, floating CTAs, and interactive widgets to format clean multi-page travel dossiers complete with legal disclaimers and emergency helpline contacts.

### 9. Form Autosave & Smart Prefill
- Hydration-safe `localStorage` draft persistence for name, phone, and email across sessions.
- URL query parameter prefill support (`?destination=...&package=...&travelType=...`).
- Includes clear device privacy disclosure and a one-click *"Clear saved details"* control.

### 10. "Plan Together" Share Link
- Share curated itineraries with friends, family, or travel companions via unique URL parameters (`?shared=...`).
- Shows interactive *"Shortlisted by a travel partner"* banner with one-click *"Save to My Wishlist"* and formatted WhatsApp group voting polls.

### 11. Seasonal Spotlight & Announcement Bar (`data/seasons.ts`)
- Dynamic top announcement strip highlighting current season recommendations and promotional departures.
- Homepage spotlight curating the top destinations for Winter, Summer, Monsoon, and Autumn.

### 12. Installable PWA with Offline Wishlist
- Web App Manifest (`public/manifest.json`) with standalone display mode and brand theme color `#F5B700`.
- Custom Service Worker (`public/sw.js`) precaching core shell routes and caching visited package itineraries.
- Real-time offline indicator banner (`components/OfflineBanner.tsx`) when connection drops.
- Offline copy badges on cached package pages and offline inquiry draft queue.
- Dismissible PWA installation prompt (`components/PwaInstallPrompt.tsx`).

### 13. Share Your Experience Portal (`components/ShareExperienceModal.tsx`)
- Review submission modal accessible from Customer Testimonials and Contact Desk.
- Collects verified traveler ratings (1–5 stars), travel month/year, memorable highlights, reviews, and optional photos.
- Dispatches formatted WhatsApp and email submissions with moderation disclosure: *"Submissions are reviewed by our team before appearing on the site."*

---

## ✏️ Customization & Content Management

All package details, destinations, offers, and FAQs are managed in centralized TypeScript data files under `data/`:

- **Edit Add-ons & Live Rates**: Open `data/addons.ts` to edit per-package upgrades, private vehicle options, and prices.
- **Edit Travel Essentials & Permits**: Open `data/essentials.ts` to update Inner Line Permit requirements, telecom advice, or packing guides.
- **Edit Itinerary Route Coordinates**: Open `data/routes.ts` to adjust latitude/longitude coordinates and stop sequences for package maps.
- **Edit Destination Stories**: Open `data/stories.ts` to configure slide images, captions, and photographer credits.
- **Edit Seasonal Recommendations**: Open `data/seasons.ts` to adjust month-to-season mappings and featured packages.
- **Edit Transit & How to Reach**: Open `data/destinations.ts` to adjust nearest airport, railway station, or highway access.
- **Edit Packages**: Open `data/packages.ts` to adjust prices in INR, day-by-day itineraries, inclusions, exclusions, and preference tags.

---

## 🌐 Vercel Deployment

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Import the project into [Vercel](https://vercel.com).
3. Configure PostgreSQL (`DATABASE_URL` with Neon pooled URL + `?sslmode=require`), `AUTH_SECRET`, `ADMIN_PHONE`, and `NEXT_PUBLIC_WHATSAPP_NUMBER`.
4. Deploy! Next.js App Router will generate static and dynamic routes automatically.

---

## 🔒 Security Advisories to Review Before Launch

The following 3 breaking major-version dependency advisories from `npm audit` were intentionally deferred so Next 15, Prisma 6, and Zod 3 remain stable on the current codebase (mitigated with strict Zod `.max(...)` bounds on user inputs; review major upgrades before production launch):

1. **`next` (`15.5.29` → `16.x`)** — bundled `postcss <= 8.5.22` (`GHSA-qx2v-qp2m-jg93`, `GHSA-6g55-p6wh-862q`, `GHSA-fxqj-rqcc-2cmp`, `GHSA-r28c-9q8g-f849`).
2. **`prisma` (`6.19.3` → `7.x`)** — dev/CLI transitive dependencies `deepmerge-ts` (`GHSA-ggr8-5vv4-36mx`) and `effect` (`GHSA-7589-6fvf-x4pw`) under `@prisma/config`.
3. **`zod` (`3.25.x` → `4.x`)** — `zod < 4.6.6` constrained-collection memory exhaustion advisory (`GHSA-mrhx-c7xc-m3w5`). All API/form schemas enforce explicit array `.max(...)` and string `.max(...)` bounds.

---

## 📄 License

VG Holidays © All rights reserved. Handcrafted Indian Domestic Travel.

