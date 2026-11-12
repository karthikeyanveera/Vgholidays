import { packages } from "./packages";
import { TourPackage } from "./types";

export interface SeasonInfo {
  id: "winter" | "summer" | "monsoon" | "autumn";
  name: string;
  months: string;
  headline: string;
  climateNote: string;
  recommendedPackageIds: string[];
  weatherTip: string;
}

export const seasonsData: SeasonInfo[] = [
  {
    id: "winter",
    name: "Winter Splendour",
    months: "November to February",
    headline: "Crisp mountain snow, sunlit desert palaces & balmy beaches",
    climateNote: "Pleasant 18°C–26°C across Rajasthan, South India & Goa; powdery snow in Himachal and Kashmir.",
    recommendedPackageIds: ["pkg-jaipur-heritage", "pkg-kerala-backwater", "pkg-goa-sun-sand", "pkg-andaman-island"],
    weatherTip: "Peak season for wildlife safaris in Kaziranga, desert camping in Jaisalmer, and houseboat cruising in Alleppey.",
  },
  {
    id: "summer",
    name: "Himalayan Summer Escapes",
    months: "March to June",
    headline: "Cool pine valleys, cedar houseboats & open high passes",
    climateNote: "Escape plains heat with fresh 12°C–22°C mountain breezes in Kashmir, Himachal, and Nilgiri tea hills.",
    recommendedPackageIds: ["pkg-kashmir-paradise", "pkg-manali-escape", "pkg-ooty-coonoor", "pkg-ladakh-high-passes"],
    weatherTip: "The Rohtang Pass, Atal Tunnel, and Gulmarg Gondola operate at peak visibility during these months.",
  },
  {
    id: "monsoon",
    name: "Monsoon & Lush Wilderness",
    months: "July to August",
    headline: "Verdant tea horizons, roaring waterfalls & Ayurveda wellness",
    climateNote: "Traditional Ayurvedic rejuvenating weather in Kerala; misty rain-washed plantations in Western Ghats.",
    recommendedPackageIds: ["pkg-kerala-backwater", "pkg-ooty-coonoor"],
    weatherTip: "Ideal for travelers seeking quiet unhurried luxury stays, Ayurvedic massages, and dramatic cloudscapes.",
  },
  {
    id: "autumn",
    name: "Autumn Golden Radiance",
    months: "September to October",
    headline: "Crystal clear Himalayan skies, post-monsoon emerald valleys & festive cheer",
    climateNote: "Crisp blue skies and clear visibility across both Northern mountains and Southern backwaters.",
    recommendedPackageIds: ["pkg-kashmir-paradise", "pkg-ladakh-high-passes", "pkg-kerala-backwater", "pkg-jaipur-heritage"],
    weatherTip: "Golden Chinar leaves transform Srinagar; ideal trekking and sightseeing weather with low humidity.",
  },
];

export function getCurrentSeason(): SeasonInfo {
  const month = new Date().getMonth(); // 0 = Jan, 11 = Dec
  if (month >= 10 || month <= 1) {
    // Nov, Dec, Jan, Feb
    return seasonsData[0];
  } else if (month >= 2 && month <= 5) {
    // Mar, Apr, May, Jun
    return seasonsData[1];
  } else if (month >= 6 && month <= 7) {
    // Jul, Aug
    return seasonsData[2];
  } else {
    // Sep, Oct
    return seasonsData[3];
  }
}

export function getPackagesForSeason(seasonId: string): TourPackage[] {
  const season = seasonsData.find((s) => s.id === seasonId) || seasonsData[0];
  return packages.filter((p) => season.recommendedPackageIds.includes(p.id));
}
