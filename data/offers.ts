import { SpecialOffer } from "./types";

export const specialOffers: SpecialOffer[] = [
  {
    id: "offer-early-bird",
    title: "Early Bird Advance Booking",
    badge: "Advance Advantage",
    discount: "Flat 12% OFF",
    description:
      "Plan your getaway 45 days in advance and enjoy exclusive discounted tariffs on handpicked premium boutique resorts.",
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1000&q=80",
    validUntil: "Valid for bookings made 45+ days before departure",
    promoCode: "EARLYBIRD12",
    perks: [
      "Complimentary room upgrade subject to availability",
      "Flexible zero-cancellation fee up to 14 days prior",
      "Dedicated trip coordinator on WhatsApp",
    ],
  },
  {
    id: "offer-family",
    title: "Family Holiday Special Package",
    badge: "Family Saver",
    discount: "Kids Stay & Dine Free",
    description:
      "Complimentary stay and buffet breakfast for children under 8 years, plus upgraded spacious family-friendly vehicles.",
    image:
      "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1000&q=80",
    validUntil: "Valid on all 4+ nights domestic family bookings",
    promoCode: "FAMHOLIDAY",
    perks: [
      "Free stay for up to 2 children below 8 years",
      "Complimentary upgraded Innova Crysta vehicle",
      "Tailored kid-friendly meal options included",
    ],
  },
  {
    id: "offer-honeymoon",
    title: "Honeymoon Special Inclusions",
    badge: "Romance Curated",
    discount: "Complimentary Romantic Upgrades",
    description:
      "Book any premium couple holiday and receive an exclusive candlelit dinner setup, flower decorations, and cake.",
    image:
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1000&q=80",
    validUntil: "Applicable on all Kashmir, Kerala & Andaman packages",
    promoCode: "VGLOVE",
    perks: [
      "1x Candlelight dinner with special chef menu",
      "Floral bed decor & honeymoon cake on arrival",
      "Private sunset Shikara / boat ride inclusion",
    ],
  },
  {
    id: "offer-seasonal",
    title: "Seasonal Mountain & Beach Escape",
    badge: "Limited Season",
    discount: "Up to ₹5,000 Off per booking",
    description:
      "Exclusive seasonal discounts on selected summer mountain routes and post-monsoon coastal circuits.",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80",
    validUntil: "Valid for travel during current travel season",
    promoCode: "SEASONVG",
    perks: [
      "₹3,000 off on 5-night tours / ₹5,000 off on 7+ night tours",
      "Complimentary adventure activity voucher",
      "Personalized local souvenir gift pack",
    ],
  },
];

