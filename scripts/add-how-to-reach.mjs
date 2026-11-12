import fs from 'fs';
import path from 'path';

const howToReachData = {
  "manali": {
    airport: { name: "Bhuntar Kullu-Manali Airport", code: "KUU", distance: "50 km", approxTime: "~1.5 to 2 hrs" },
    railway: { name: "Chandigarh Junction", code: "CDG", distance: "310 km", approxTime: "~7 to 8 hrs" },
    road: { route: "NH 21 / Kiratpur-Nerchowk Expressway via Mandi & Kullu", condition: "Paved 4-lane expressway and mountain highway", approxTime: "~7 hrs from Chandigarh" },
    sourceNote: "Approximate drive times subject to weather and seasonal Rohtang traffic."
  },
  "kashmir": {
    airport: { name: "Sheikh ul-Alam International Airport, Srinagar", code: "SXR", distance: "14 km", approxTime: "~30 mins to Dal Lake" },
    railway: { name: "Jammu Tawi Railway Station", code: "JAT", distance: "260 km", approxTime: "~5.5 hrs via Banihal Tunnel" },
    road: { route: "NH 44 via Chenani-Nashri and Qazigund Tunnel", condition: "Modern multi-lane all-weather highway", approxTime: "~5 hrs from Jammu" },
    sourceNote: "Approximate times. Verify road status during heavy snowfall."
  },
  "ladakh": {
    airport: { name: "Kushok Bakula Rimpochee Airport, Leh", code: "IXL", distance: "4 km", approxTime: "~15 mins to Leh Main Market" },
    railway: { name: "Jammu Tawi Railway Station", code: "JAT", distance: "700 km", approxTime: "Multi-day transit via Srinagar" },
    road: { route: "Manali-Leh Highway (NH 3) or Srinagar-Leh Highway (NH 1)", condition: "High-altitude mountain passes (May to Oct only)", approxTime: "~2 days scenic transit" },
    sourceNote: "Approximate seasonal access. Mandatory 48-hr acclimatization recommended."
  },
  "shimla": {
    airport: { name: "Shimla Jubbarhatti Airport / Chandigarh IXC", code: "SLV", distance: "22 km / 120 km", approxTime: "~1 hr / ~3.5 hrs" },
    railway: { name: "Kalka Railway Station (connects to UNESCO Toy Train)", code: "KLK", distance: "90 km", approxTime: "~2.5 hrs by car, 5 hrs by Toy Train" },
    road: { route: "Himalayan Expressway (NH 5) via Kalka & Solan", condition: "Smooth 4-lane divided highway", approxTime: "~3.5 hrs from Chandigarh" },
    sourceNote: "Approximate travel times."
  },
  "rishikesh": {
    airport: { name: "Dehradun Jolly Grant Airport", code: "DED", distance: "21 km", approxTime: "~35 mins" },
    railway: { name: "Yog Nagari Rishikesh / Haridwar Junction", code: "YNRK", distance: "4 km / 25 km", approxTime: "~15 mins / ~45 mins" },
    road: { route: "Delhi-Meerut Expressway & NH 58 via Haridwar", condition: "Fast multi-lane expressway", approxTime: "~4.5 hrs from Delhi NCR" },
    sourceNote: "Approximate travel times."
  },
  "jaipur": {
    airport: { name: "Jaipur International Airport, Sanganer", code: "JAI", distance: "13 km", approxTime: "~25 mins to City Centre" },
    railway: { name: "Jaipur Junction Railway Station", code: "JP", distance: "3 km", approxTime: "~10 mins (Daily Vande Bharat & Shatabdi)" },
    road: { route: "Delhi-Mumbai Expressway (NE4) or NH 48", condition: "World-class 8-lane expressway", approxTime: "~3.5 hrs from Delhi" },
    sourceNote: "Approximate highway driving time."
  },
  "udaipur": {
    airport: { name: "Maharana Pratap Airport, Dabok", code: "UDR", distance: "22 km", approxTime: "~40 mins to Lake Pichola" },
    railway: { name: "Udaipur City Railway Station", code: "UDZ", distance: "3 km", approxTime: "~10 mins" },
    road: { route: "NH 48 / NH 58 connecting Jaipur & Ahmedabad", condition: "Smooth 4-lane divided corridor", approxTime: "~4.5 hrs from Ahmedabad, 6 hrs from Jaipur" },
    sourceNote: "Approximate times."
  },
  "jaisalmer": {
    airport: { name: "Jaisalmer Airport / Jodhpur Airport", code: "JSA", distance: "15 km / 285 km", approxTime: "~25 mins / ~4.5 hrs" },
    railway: { name: "Jaisalmer Railway Station", code: "JSM", distance: "2 km", approxTime: "~5 mins to Fort" },
    road: { route: "NH 11 via Jodhpur & Pokhran", condition: "Scenic paved desert highway", approxTime: "~4.5 hrs from Jodhpur" },
    sourceNote: "Approximate drive times."
  },
  "jodhpur": {
    airport: { name: "Jodhpur Civil Airport", code: "JDH", distance: "5 km", approxTime: "~15 mins" },
    railway: { name: "Jodhpur Junction", code: "JU", distance: "2 km", approxTime: "~10 mins to Mehrangarh" },
    road: { route: "NH 62 & NH 25 connecting Jaipur & Udaipur", condition: "Paved 4-lane highway", approxTime: "~5.5 hrs from Jaipur" },
    sourceNote: "Approximate times."
  },
  "kerala-alleppey": {
    airport: { name: "Cochin International Airport", code: "COK", distance: "85 km", approxTime: "~2.5 hrs" },
    railway: { name: "Alappuzha Railway Station", code: "ALLP", distance: "4 km", approxTime: "~10 mins to Finishing Point Jetty" },
    road: { route: "NH 66 Coastal Highway connecting Kochi & Alleppey", condition: "Paved coastal highway", approxTime: "~1.5 hrs from Kochi" },
    sourceNote: "Approximate road transit times."
  },
  "munnar": {
    airport: { name: "Cochin International Airport", code: "COK", distance: "110 km", approxTime: "~3.5 to 4 hrs" },
    railway: { name: "Aluva Railway Station / Ernakulam Junction", code: "AWY", distance: "110 km / 130 km", approxTime: "~3.5 to 4 hrs" },
    road: { route: "Kochi-Dhanushkodi National Highway (NH 85)", condition: "Scenic mountain ghat road via waterfalls", approxTime: "~3.5 hrs from Kochi" },
    sourceNote: "Approximate ghat road times."
  },
  "ooty": {
    airport: { name: "Coimbatore International Airport", code: "CJB", distance: "88 km", approxTime: "~3 hrs" },
    railway: { name: "Mettupalayam (connects to Nilgiri Toy Train)", code: "MTP", distance: "52 km", approxTime: "~1.5 hrs by car / 4.5 hrs by Toy Train" },
    road: { route: "NH 181 via Mettupalayam or Mysore-Bandipur route", condition: "Lush forest ghat road (36 hairpin bends)", approxTime: "~3 hrs from Coimbatore / 6 hrs from Bangalore" },
    sourceNote: "Approximate times. Note night traffic ban in Bandipur/Mudumalai."
  },
  "coorg": {
    airport: { name: "Kannur International Airport / Mangalore IXE", code: "CNN", distance: "90 km / 140 km", approxTime: "~2.5 hrs / ~3.5 hrs" },
    railway: { name: "Mysore Junction", code: "MYS", distance: "120 km", approxTime: "~2.5 hrs" },
    road: { route: "Bangalore-Mysore Expressway & NH 275", condition: "Fast expressway + coffee plantation highway", approxTime: "~5.5 hrs from Bangalore" },
    sourceNote: "Approximate drive times."
  },
  "hampi": {
    airport: { name: "Jindal Vijayanagar Toranagallu / Hubballi HBX", code: "VDY", distance: "38 km / 140 km", approxTime: "~50 mins / ~3 hrs" },
    railway: { name: "Hosapete Junction Railway Station", code: "HPT", distance: "13 km", approxTime: "~20 mins to Temple Zone" },
    road: { route: "NH 50 & NH 67 connecting Bangalore & Hubballi", condition: "Paved 4-lane corridor", approxTime: "~6 hrs from Bangalore" },
    sourceNote: "Approximate road times."
  },
  "kanyakumari": {
    airport: { name: "Trivandrum International Airport", code: "TRV", distance: "90 km", approxTime: "~2.5 hrs" },
    railway: { name: "Kanyakumari Railway Station", code: "CAPE", distance: "1 km", approxTime: "~5 mins to Sunrise View Point" },
    road: { route: "NH 44 (North-South Corridor terminus) & NH 66", condition: "Multi-lane coastal highway", approxTime: "~2.5 hrs from Trivandrum" },
    sourceNote: "Approximate travel times."
  },
  "darjeeling": {
    airport: { name: "Bagdogra Airport, Siliguri", code: "IXB", distance: "70 km", approxTime: "~3 hrs" },
    railway: { name: "New Jalpaiguri Junction (NJP)", code: "NJP", distance: "73 km", approxTime: "~3.5 hrs by road / 7 hrs by DHR Toy Train" },
    road: { route: "Rohini Road or Hill Cart Road (NH 110)", condition: "Scenic pine forest mountain ascent", approxTime: "~3 hrs from Siliguri" },
    sourceNote: "Approximate mountain drive times."
  },
  "meghalaya": {
    airport: { name: "Umroi Airport Shillong / Guwahati GAU", code: "SHL", distance: "30 km / 120 km", approxTime: "~1 hr / ~3 hrs" },
    railway: { name: "Guwahati Railway Station", code: "GHY", distance: "100 km", approxTime: "~2.5 to 3 hrs" },
    road: { route: "Guwahati-Shillong 4-Lane Expressway (NH 6)", condition: "Smooth 4-lane scenic expressway via Umiam Lake", approxTime: "~2.5 hrs from Guwahati" },
    sourceNote: "Approximate transit times."
  },
  "sikkim": {
    airport: { name: "Pakyong Airport / Bagdogra Airport IXB", code: "PYG", distance: "30 km / 125 km", approxTime: "~1.5 hrs / ~4.5 hrs" },
    railway: { name: "New Jalpaiguri Junction", code: "NJP", distance: "120 km", approxTime: "~4.5 hrs" },
    road: { route: "NH 10 along the scenic Teesta River Valley", condition: "Mountain highway with border checkpost at Rangpo", approxTime: "~4.5 hrs from Siliguri" },
    sourceNote: "Approximate drive times. Subject to monsoon conditions."
  },
  "kaziranga": {
    airport: { name: "Jorhat Airport / Guwahati Airport GAU", code: "JRH", distance: "95 km / 220 km", approxTime: "~2 hrs / ~4.5 hrs" },
    railway: { name: "Furkating Junction / Jakhalabandha", code: "FKG", distance: "75 km / 45 km", approxTime: "~1.5 hrs / ~1 hr" },
    road: { route: "Asian Highway 1 / NH 715 parallel to Brahmaputra", condition: "Scenic paved highway", approxTime: "~4.5 hrs from Guwahati" },
    sourceNote: "Approximate road times."
  },
  "goa": {
    airport: { name: "Manohar Airport Mopa (GOX) / Dabolim (GOI)", code: "GOX", distance: "30 km (North) / 25 km (South)", approxTime: "~40 mins" },
    railway: { name: "Madgaon (MAO) / Thivim (THVM)", code: "MAO", distance: "Centrally located", approxTime: "~20 to 30 mins" },
    road: { route: "NH 66 Coastal Corridor & NH 748 via Chorla Ghats", condition: "Modern multi-lane highway", approxTime: "~10 hrs from Mumbai / 11 hrs from Bangalore" },
    sourceNote: "Approximate transit times."
  },
  "andaman": {
    airport: { name: "Veer Savarkar International Airport, Port Blair", code: "IXZ", distance: "3 km", approxTime: "~10 mins to city hotels" },
    railway: { name: "No Railway Access", code: "N/A", distance: "Island Territory", approxTime: "Access strictly by commercial flights" },
    road: { route: "Andaman Trunk Road (NH 4) & Inter-island Catamarans", condition: "High-speed Makruzz/Green Ocean catamarans to Havelock & Neil", approxTime: "~1.5 to 2 hrs by sea" },
    sourceNote: "Approximate catamaran times. Strict flight or ship access only."
  },
  "varkala": {
    airport: { name: "Trivandrum International Airport", code: "TRV", distance: "45 km", approxTime: "~1 hr 15 mins" },
    railway: { name: "Varkala Sivagiri Railway Station", code: "VAK", distance: "3 km", approxTime: "~10 mins to North Cliff" },
    road: { route: "NH 66 Coastal Highway via Attingal", condition: "Paved coastal road", approxTime: "~1.2 hrs from Trivandrum" },
    sourceNote: "Approximate transit times."
  },
  "lakshadweep": {
    airport: { name: "Agatti Island Airport (ATR flights from Kochi)", code: "AGX", distance: "Island runway", approxTime: "~1 hr 20 mins flight from Kochi" },
    railway: { name: "No Railway Access (Mainland: Ernakulam ERS)", code: "N/A", distance: "400 km off mainland", approxTime: "Connect via Kochi flights" },
    road: { route: "Inter-island Speedboats & Government Passenger Ferries", condition: "Lagoon waters and coral boat transfers", approxTime: "~45 mins to Bangaram Atoll" },
    sourceNote: "Approximate boat times. Mandatory Lakshadweep entry permit required."
  }
};

const destFilePath = path.resolve('data/destinations.ts');
let content = fs.readFileSync(destFilePath, 'utf8');

// For each destination in destinations.ts, insert howToReach before the closing brace of that destination
for (const [destId, howToReach] of Object.entries(howToReachData)) {
  const targetIdPattern = new RegExp(`(id:\\s*"${destId}",[\\s\\S]*?)(rating:\\s*[0-9.]+,\\s*reviewCount:\\s*\\d+,)`, 'm');
  const match = content.match(targetIdPattern);
  if (match) {
    const formattedHowToReach = `\n    howToReach: ${JSON.stringify(howToReach, null, 6).replace(/\\n/g, '\n    ')},`;
    content = content.replace(targetIdPattern, `$1$2${formattedHowToReach}`);
    console.log(`Added howToReach for destination: ${destId}`);
  } else {
    console.warn(`Could not find destination pattern for: ${destId}`);
  }
}

fs.writeFileSync(destFilePath, content, 'utf8');
console.log('Successfully updated destinations.ts with howToReach data!');
