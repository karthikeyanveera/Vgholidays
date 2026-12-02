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
    climateNote:
      "Pleasant 18°C–26°C across Rajasthan, South India & Goa; powdery snow in Himachal and Kashmir, plus Sabarimala pilgrimage season.",
    recommendedPackageIds: [
      "pkg-sabarimala-pilgrimage",
      "pkg-jaipur-heritage",
      "pkg-kerala-backwaters",
      "pkg-goa-beach-holiday",
      "pkg-andaman-island",
    ],
    weatherTip:
      "Peak season for Sabarimala Mandala-Makaravilakku yatra, desert camping in Jaisalmer, and houseboat cruising in Alleppey.",
  },
  {
    id: "summer",
    name: "Himalayan Summer Escapes",
    months: "March to June",
    headline: "Cool pine valleys, cedar houseboats & open high passes",
    climateNote:
      "Escape plains heat with fresh 12°C–22°C mountain breezes in Kashmir, Himachal, and Nilgiri tea hills.",
    recommendedPackageIds: [
      "pkg-kashmir-valley",
      "pkg-manali-escape",
      "pkg-ooty-coonoor",
      "pkg-ladakh-adventure",
    ],
    weatherTip:
      "The Rohtang Pass, Atal Tunnel, and Gulmarg Gondola operate at peak visibility during these months.",
  },
  {
    id: "monsoon",
    name: "Monsoon & Lush Wilderness",
    months: "July to August",
    headline: "Verdant tea horizons, roaring waterfalls & Ayurveda wellness",
    climateNote:
      "Traditional Ayurvedic rejuvenating weather in Kerala; misty rain-washed plantations in Western Ghats.",
    recommendedPackageIds: ["pkg-kerala-backwaters", "pkg-ooty-coonoor"],
    weatherTip:
      "Ideal for travelers seeking quiet unhurried luxury stays, Ayurvedic massages, and dramatic cloudscapes.",
  },
  {
    id: "autumn",
    name: "Autumn Golden Radiance",
    months: "September to October",
    headline:
      "Crystal clear Himalayan skies, post-monsoon emerald valleys & festive cheer",
    climateNote:
      "Crisp blue skies and clear visibility across both Northern mountains and Southern backwaters.",
    recommendedPackageIds: [
      "pkg-kashmir-valley",
      "pkg-ladakh-adventure",
      "pkg-kerala-backwaters",
      "pkg-jaipur-heritage",
    ],
    weatherTip:
      "Golden Chinar leaves transform Srinagar; ideal trekking and sightseeing weather with low humidity.",
  },
];

export function getCurrentSeason(): SeasonInfo {
  const month = new Date().getMonth(); // 0 = Jan, 11 = Dec
  if (month >= 10 || month <= 1) {
    return seasonsData[0];
  } else if (month >= 2 && month <= 5) {
    return seasonsData[1];
  } else if (month >= 6 && month <= 7) {
    return seasonsData[2];
  } else {
    return seasonsData[3];
  }
}

export function getPackagesForSeason<T extends { id: string }>(
  seasonId: string,
  allPackages: T[]
): T[] {
  const season = seasonsData.find((s) => s.id === seasonId) || seasonsData[0];
  return allPackages.filter((p) => season.recommendedPackageIds.includes(p.id));
}
