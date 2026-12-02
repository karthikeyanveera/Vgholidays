export interface TravelEssential {
  destinationId: string;
  title: string;
  permits: {
    required: boolean;
    name: string;
    details: string;
    idAccepted: string[];
    sourceAuthority: string;
  };
  altitude?: {
    elevation: string;
    advice: string;
    sourceAuthority: string;
  };
  network: {
    recommendedCarriers: string[];
    simRule: string;
    upiAndConnectivity: string;
    sourceAuthority: string;
  };
  cashAndAtm: {
    availability: string;
    cashAdvice: string;
  };
  clothingAndGear: {
    layers: string;
    footwear: string;
    mustHave: string[];
  };
  disclaimer: string;
}

export const travelEssentials: Record<string, TravelEssential> = {
  ladakh: {
    destinationId: "ladakh",
    title: "Ladakh High-Altitude Travel Essentials",
    permits: {
      required: true,
      name: "Inner Line Permit (ILP) / Environment Fee",
      details:
        "Mandatory for all domestic tourists visiting Pangong Tso, Nubra Valley, Khardung La, and Chang La. Issued via the official LAHDC Leh portal (lahdclehpermit.in). Our team handles this permit for all guests.",
      idAccepted: ["Aadhaar Card", "Voter ID Card", "Passport", "Driving License"],
      sourceAuthority: "District Magistrate Office, Leh & Ladakh Tourism Department",
    },
    altitude: {
      elevation: "3,500m to 5,359m (11,500 ft to 17,582 ft)",
      advice:
        "Mandatory 48-hour rest upon arrival in Leh. Do not plan excursions on Day 1. Stay hydrated, avoid alcohol, and carry preventative medication (Diamox) strictly upon personal physician advice.",
      sourceAuthority: "Sonam Norboo Memorial (SNM) Hospital Advisory, Leh",
    },
    network: {
      recommendedCarriers: ["Airtel (Postpaid)", "Jio (Postpaid)", "BSNL (Postpaid)"],
      simRule:
        "Prepaid SIM cards issued outside Jammu & Kashmir / Ladakh DO NOT WORK due to Ministry of Communications telecom regulations. Only Postpaid SIMs or local prepaid SIMs work.",
      upiAndConnectivity:
        "UPI works in Leh Town hotels and cafes. Nubra Valley and Pangong have extremely limited or zero data; do not depend on digital payments.",
      sourceAuthority: "Department of Telecommunications (DoT) J&K & Ladakh Regulations",
    },
    cashAndAtm: {
      availability: "ATMs operate reliably only in Leh Market (SBI, J&K Bank, HDFC).",
      cashAdvice:
        "Withdraw sufficient Indian Rupees in Leh before heading to Nubra Valley, Pangong, or Tso Moriri for souvenirs, snacks, and personal pony/camel rides.",
    },
    clothingAndGear: {
      layers: "Windproof and thermal 3-layer system: thermal inners, fleece hoodie, and down jacket (temperatures drop below freezing at night even in June).",
      footwear: "Sturdy trekking or hiking shoes with good ankle support.",
      mustHave: ["UV400 Category 3 sunglasses", "SPF 50+ Sunscreen", "Moisturizing lip balm", "Reusable insulated water flask"],
    },
    disclaimer:
      "Rules change. Please verify with official sources before travel. Permits and route access are subject to Border Roads Organisation (BRO) clearance.",
  },

  kashmir: {
    destinationId: "kashmir",
    title: "Kashmir Valley Travel & Transit Essentials",
    permits: {
      required: false,
      name: "Government Photo Identification",
      details:
        "No special permit is required for Indian nationals visiting Srinagar, Gulmarg, Pahalgam, or Sonamarg. Any valid government photo ID is mandatory at airport security and all hotel check-ins.",
      idAccepted: ["Aadhaar Card", "Voter ID", "Passport", "Driving License"],
      sourceAuthority: "Jammu & Kashmir Tourism Department",
    },
    altitude: {
      elevation: "1,585m to 3,950m (Gulmarg Apharwat Peak)",
      advice:
        "Srinagar and Pahalgam have mild elevation. Gulmarg Phase 2 reaches 3,950m; dress warmly and take slow breaths if ascending via Gondola.",
      sourceAuthority: "Gulmarg Development Authority (GDA)",
    },
    network: {
      recommendedCarriers: ["Jio (Postpaid)", "Airtel (Postpaid)", "BSNL (Postpaid)"],
      simRule:
        "Outstation prepaid SIMs are barred in Jammu & Kashmir under national security regulations. Ensure your phone number is converted to Postpaid prior to boarding your flight.",
      upiAndConnectivity:
        "UPI and 5G connectivity are widespread throughout Srinagar, Gulmarg, and Pahalgam towns.",
      sourceAuthority: "Department of Telecommunications (DoT) Circulars",
    },
    cashAndAtm: {
      availability: "Multiple ATMs in Srinagar, Pahalgam market, and Tangmarg.",
      cashAdvice:
        "Carry cash for local pony rides, Shikara tips, sledging, and traditional Kashmiri shawls/dry fruits.",
    },
    clothingAndGear: {
      layers: "Woollen jackets, gloves, and thermals for winter/spring. Light woollens or cardigans for summer evenings.",
      footwear: "Comfortable waterproof walking shoes. Snow boots available for rent locally in Gulmarg during snow season.",
      mustHave: ["Rain poncho or umbrella", "Camera power bank (batteries drain faster in cold weather)", "Sun protection"],
    },
    disclaimer:
      "Rules change. Please verify with official sources before travel. Gondola tickets are strictly subject to weather and slot verification.",
  },

  andaman: {
    destinationId: "andaman",
    title: "Andaman & Nicobar Island Travel Essentials",
    permits: {
      required: false,
      name: "Government Photo ID (No Passport Needed for Indians)",
      details:
        "Indian citizens do not require a passport, visa, or Restricted Area Permit (RAP) to visit Port Blair, Havelock (Swaraj Dweep), or Neil (Shaheed Dweep). Tribal reserve areas remain strictly prohibited.",
      idAccepted: ["Aadhaar Card", "Voter ID Card", "Passport", "Driving License"],
      sourceAuthority: "Directorate of Tourism, Andaman & Nicobar Administration (andamantourism.gov.in)",
    },
    altitude: {
      elevation: "Sea level (0m to 300m)",
      advice: "Tropical coastal climate with high humidity. Stay hydrated and drink bottled or filtered water.",
      sourceAuthority: "Port Blair Health Department",
    },
    network: {
      recommendedCarriers: ["Airtel", "BSNL", "Jio"],
      simRule:
        "Normal Indian prepaid and postpaid SIM cards work seamlessly in Port Blair and Havelock thanks to the undersea Chennai-Andaman optical fibre cable (CANI-OFC).",
      upiAndConnectivity:
        "UPI payments work at most beach restaurants in Havelock and Port Blair, though high-speed data can fluctuate on secluded beaches.",
      sourceAuthority: "A&N Telecom Regulatory Advisory",
    },
    cashAndAtm: {
      availability: "Adequate ATMs in Port Blair. Limited ATMs on Havelock (near jetty) and Neil Island.",
      cashAdvice:
        "Keep at least ₹3,000 to ₹5,000 in cash per couple for local auto-rickshaws, beach lockers, and quick watersport photos.",
    },
    clothingAndGear: {
      layers: "Breathable cottons, linen shirts, beach dresses, and quick-dry swimwear.",
      footwear: "Water shoes or flip-flops for coral beaches; walking sandals.",
      mustHave: ["Reef-safe sunscreen", "Waterproof dry bag for boat journeys", "Snorkel goggles (if personal)", "Sunglasses"],
    },
    disclaimer:
      "Rules change. Please verify with official sources before travel. Ferry schedules are subject to sea weather warnings issued by the Indian Meteorological Department (IMD).",
  },

  sikkim: {
    destinationId: "sikkim",
    title: "Sikkim Eastern Himalaya Travel & Permit Guide",
    permits: {
      required: true,
      name: "Protected Area Permit (PAP) / Restricted Area Permit",
      details:
        "Mandatory for all tourists visiting Tsomgo Lake, Baba Mandir, Nathu La Pass, Lachung, Lachen, and Yumthang Valley. Requires 2 passport photos and Voter ID/Passport/Aadhaar. Arranged through registered Sikkim tour operators.",
      idAccepted: ["Voter ID Card", "Passport", "Aadhaar Card (verify checkpoint rule)"],
      sourceAuthority: "Home Department, Government of Sikkim (sikkimtourism.gov.in)",
    },
    altitude: {
      elevation: "1,650m (Gangtok) to 4,310m (Nathu La Pass)",
      advice:
        "North Sikkim (Yumthang & Gurudongmar) involves high elevations. Children under 5 and seniors with cardiac ailments are advised to consult their doctor before visiting Gurudongmar (17,800 ft).",
      sourceAuthority: "STDC Health & Safety Guidelines",
    },
    network: {
      recommendedCarriers: ["Airtel", "Jio", "BSNL"],
      simRule: "Both prepaid and postpaid SIMs from all Indian states function in Gangtok and Namchi.",
      upiAndConnectivity: "UPI widely accepted in Gangtok. Cash mandatory in North Sikkim valleys.",
      sourceAuthority: "Sikkim State Telecom Circle",
    },
    cashAndAtm: {
      availability: "Plentiful ATMs along MG Marg Gangtok. Very rare in North Sikkim.",
      cashAdvice: "Withdraw sufficient cash in Gangtok before proceeding on 2N/3D North Sikkim tours.",
    },
    clothingAndGear: {
      layers: "Thermal inners, fleece jacket, and waterproof outer shell. Heavy gloves for snow points.",
      footwear: "Water-resistant grip shoes for walking on wet mountain stones.",
      mustHave: ["Photocopies of photo ID + 4 passport photos", "Lip balm", "Motion sickness pills for winding roads"],
    },
    disclaimer:
      "Rules change. Please verify with official sources before travel. Nathu La Pass is closed to civilians on Mondays and Tuesdays.",
  },

  meghalaya: {
    destinationId: "meghalaya",
    title: "Meghalaya Abode of Clouds Travel Essentials",
    permits: {
      required: false,
      name: "Meghalaya Tourism Registration",
      details:
        "Indian tourists do not require an Inner Line Permit. The Government of Meghalaya requests visitors to generate an e-invite through the Meghalaya Tourism App for seamless checkpost entry.",
      idAccepted: ["Aadhaar Card", "Voter ID Card", "Driving License"],
      sourceAuthority: "Department of Tourism, Government of Meghalaya (meghalayatourism.in)",
    },
    altitude: {
      elevation: "1,496m (Shillong) to 1,430m (Cherrapunji)",
      advice: "Pleasant temperate plateau weather. No altitude acclimatization needed.",
      sourceAuthority: "Meghalaya Tourism",
    },
    network: {
      recommendedCarriers: ["Airtel", "Jio"],
      simRule: "Standard all-India prepaid and postpaid SIM cards work normally across the state.",
      upiAndConnectivity: "UPI accepted across Shillong cafes and Cherrapunji resorts.",
      sourceAuthority: "DoT North East LSA",
    },
    cashAndAtm: {
      availability: "ATMs available in Shillong, Sohra (Cherrapunji), and Jowai.",
      cashAdvice: "Carry cash for local Khasi village entry tickets, bridge maintenance contributions, and bamboo guides.",
    },
    clothingAndGear: {
      layers: "Light cottons with light jackets for evenings. High-grade rainwear during monsoon months (May-Sept).",
      footwear: "Anti-slip sports or trekking shoes with deep treads for descending stone steps to double decker root bridges.",
      mustHave: ["Compact umbrella / raincoat", "Waterproof backpack cover", "Mosquito repellent"],
    },
    disclaimer:
      "Rules change. Please verify with official sources before travel. Root bridge treks require moderate physical stamina (3,000+ stone steps).",
  },

  manali: {
    destinationId: "manali",
    title: "Manali & Rohtang Pass Travel Essentials",
    permits: {
      required: true,
      name: "NGT Rohtang Pass Permit / Atal Tunnel Clearance",
      details:
        "The National Green Tribunal (NGT) restricts vehicle numbers visiting Rohtang Pass daily. Permits are issued online via the Kullu Administration portal. Traveling through Atal Tunnel towards Sissu does not require the Rohtang permit.",
      idAccepted: ["Aadhaar Card", "Voter ID", "Driving License"],
      sourceAuthority: "District Administration Kullu & Himachal Tourism (hpkullu.nic.in)",
    },
    altitude: {
      elevation: "2,050m (Manali town) to 3,978m (Rohtang Pass)",
      advice: "Manali town is comfortable. Dress warmly when heading to Rohtang Pass or Sissu.",
      sourceAuthority: "HPTDC Safety Guidelines",
    },
    network: {
      recommendedCarriers: ["Airtel", "Jio", "BSNL"],
      simRule: "Standard all-India prepaid and postpaid SIM cards work throughout Himachal Pradesh.",
      upiAndConnectivity: "UPI widely accepted across Old Manali and Mall Road.",
      sourceAuthority: "DoT Himachal Pradesh Circle",
    },
    cashAndAtm: {
      availability: "Numerous ATMs on Mall Road and Tibetan Market.",
      cashAdvice: "Keep cash handy for paragliding pilots, river rafting counters, and local street stalls.",
    },
    clothingAndGear: {
      layers: "Heavy woollens and down jacket for winter/spring. Light jackets and sweaters for summer nights.",
      footwear: "Comfortable sneakers or ankle-high boots.",
      mustHave: ["Sunglasses for snow glare", "Moisturizer", "Warm beanie/cap"],
    },
    disclaimer:
      "Rules change. Please verify with official sources before travel. Rohtang Pass remains closed for maintenance on Tuesdays.",
  },

  sabarimala: {
    destinationId: "sabarimala",
    title: "Sabarimala Pilgrimage & Seasonal Travel Essentials",
    permits: {
      required: true,
      name: "TDB Virtual Queue Darshan Booking & Seasonal Police Pass",
      details:
        "The temple opens primarily during Mandala-Makaravilakku (mid-November to mid-January), Vishu (April), Onam, and the first 5 days of each Malayalam month (Masapooja). Darshan booking rules are set by the Travancore Devaswom Board and the Kerala Police and change each season. Please verify with official sources before travel.",
      idAccepted: ["Aadhaar Card", "Voter ID", "Passport", "Driving License"],
      sourceAuthority:
        "Travancore Devaswom Board (sabarimalaonline.org) & Kerala Police",
    },
    altitude: {
      elevation: "468m (1,535 ft) at Sannidhanam via steep 4.5 km forest climb",
      advice:
        "Although elevation is moderate, the climb from Pamba through Appachimedu and Neelimala is steep. Pace slowly, stay hydrated, and consult a doctor before travel if you have cardiac or respiratory conditions.",
      sourceAuthority: "Kerala Health Services & Periyar Tiger Reserve Advisory",
    },
    network: {
      recommendedCarriers: ["BSNL", "Jio", "Airtel"],
      simRule:
        "All-India prepaid and postpaid SIMs work; BSNL and Jio have dedicated towers at Pamba and Sannidhanam, though congestion occurs during peak Makaravilakku days.",
      upiAndConnectivity:
        "UPI works at Nilakkal and Pamba shops, but mobile data slows inside dense forest stretches.",
      sourceAuthority: "DoT Kerala LSA",
    },
    cashAndAtm: {
      availability:
        "ATMs at Erumely, Pathanamthitta, Nilakkal, and Pamba (high queues during peak season).",
      cashAdvice:
        "Carry sufficient cash for KSRTC Nilakkal–Pamba shuttle fares, Prasad counters, and optional doli/porter charges.",
    },
    clothingAndGear: {
      layers:
        "Traditional black/blue/saffron dhoti or modest cotton attire; carry a light sweater or shawl for misty early mornings at Sannidhanam.",
      footwear:
        "Pilgrims traditionally walk barefoot from Pamba; pack sturdy slip-on footwear for road stops and locker storage at Pamba.",
      mustHave: [
        "Strictly NO single-use plastics (Periyar Tiger Reserve rule)",
        "Reusable steel water bottle & cotton towel",
        "Printed Virtual Queue receipt + original photo ID",
        "Basic blister tape & personal prescriptions",
      ],
    },
    disclaimer:
      "Darshan booking rules are set by the Travancore Devaswom Board and the Kerala Police and change each season. Please verify with official sources before travel.",
  },
};
