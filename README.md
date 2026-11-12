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

## ✏️ Customization & Content Management

All package details, destinations, offers, and FAQs are managed in centralized TypeScript data files under `data/`:

- **Edit Packages**: Open `data/packages.ts` to adjust prices in INR, day-by-day itineraries, inclusions, exclusions, and hotel details.
- **Edit Destinations**: Open `data/destinations.ts` to add or update tourist locations, state names, coordinates, and best seasons.
- **Replace Photographs**: Update the image URLs in `data/destinations.ts` or `data/packages.ts`, or save your local images inside `public/images/` and reference `/images/...`.
- **Edit Offers**: Open `data/offers.ts` to customize seasonal discount codes and guest benefits.

---

## 🌐 Vercel Deployment

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Import the project into [Vercel](https://vercel.com).
3. In the project settings, add the environment variable:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `YOUR_INDIAN_PHONE_NUMBER`
4. Deploy! Next.js App Router will generate static and dynamic routes automatically.

---

## 📄 License

VG Holidays © All rights reserved. Handcrafted Indian Domestic Travel.

