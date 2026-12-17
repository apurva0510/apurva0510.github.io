export type Continent = "Asia" | "Europe" | "North America" | "Australia" | "Africa";

export type Place = {
  id: string;
  name: string;
  continent: Continent;
  country: string;
  detail: string;
  lat: number;
  lon: number;
  stops?: string[];
  hub?: string;
};

type RawLocation = {
  name: string;
  continent: Continent;
  country: string;
  detail: string;
  lat: number;
  lon: number;
  stops?: string[];
  hub?: string;
};

const rawLocations: RawLocation[] = [
  // Asia
  { name: "Singapore", continent: "Asia", country: "Singapore", detail: "Singapore", lat: 1.3521, lon: 103.8198, hub: "IB Diploma Programme" },
  { name: "Kuala Lumpur", continent: "Asia", country: "Malaysia", detail: "Kuala Lumpur", lat: 3.1390, lon: 101.6869 },
  { name: "Langkawi Island", continent: "Asia", country: "Malaysia", detail: "Langkawi", lat: 6.3500, lon: 99.8000 },
  { name: "Bangkok & Pattaya", continent: "Asia", country: "Thailand", detail: "Bangkok & Pattaya", lat: 13.7563, lon: 100.5018, stops: ["Bangkok", "Pattaya"] },
  { name: "Phuket & Krabi", continent: "Asia", country: "Thailand", detail: "Phuket & Krabi", lat: 7.9834, lon: 98.6493, stops: ["Phuket", "Krabi"] },
  { name: "Bali", continent: "Asia", country: "Indonesia", detail: "Bali", lat: -8.3405, lon: 115.0920 },
  { name: "Batam", continent: "Asia", country: "Indonesia", detail: "Batam", lat: 1.1301, lon: 104.0529 },
  { name: "Delhi NCR", continent: "Asia", country: "India", detail: "Delhi NCR", lat: 28.6139, lon: 77.2090 },
  { name: "Goa", continent: "Asia", country: "India", detail: "Goa", lat: 15.2993, lon: 74.1240 },
  { name: "Kerala", continent: "Asia", country: "India", detail: "Kerala", lat: 10.8505, lon: 76.2711 },
  { name: "Jammu & Kashmir", continent: "Asia", country: "India", detail: "Jammu & Kashmir", lat: 34.0837, lon: 74.7973 },
  { name: "Rajasthan", continent: "Asia", country: "India", detail: "Rajasthan", lat: 26.9124, lon: 75.7873 },
  { name: "Himachal Pradesh", continent: "Asia", country: "India", detail: "Himachal Pradesh", lat: 31.1048, lon: 77.1734 },
  { name: "Uttarakhand", continent: "Asia", country: "India", detail: "Uttarakhand", lat: 30.3165, lon: 78.0322 },
  { name: "Uttar Pradesh", continent: "Asia", country: "India", detail: "Uttar Pradesh", lat: 26.8467, lon: 80.9462 },
  { name: "Siem Reap", continent: "Asia", country: "Cambodia", detail: "Siem Reap", lat: 13.3633, lon: 103.8564 },
  { name: "Hanoi", continent: "Asia", country: "Vietnam", detail: "Hanoi", lat: 21.0278, lon: 105.8342 },
  { name: "Ho Chi Minh City", continent: "Asia", country: "Vietnam", detail: "Ho Chi Minh City", lat: 10.8231, lon: 106.6297 },
  { name: "Halong Bay", continent: "Asia", country: "Vietnam", detail: "Ha Long Bay", lat: 20.9101, lon: 107.1839 },
  { name: "Maldives", continent: "Asia", country: "Maldives", detail: "Maldives", lat: 3.2028, lon: 73.2207 },
  { name: "Dubai & Abu Dhabi", continent: "Asia", country: "UAE", detail: "Dubai & Abu Dhabi", lat: 25.0000, lon: 55.0000, stops: ["Dubai", "Abu Dhabi"] },
  { name: "Jeju Island", continent: "Asia", country: "South Korea", detail: "Jeju Island", lat: 33.4996, lon: 126.5312 },
  { name: "Seoul & DMZ", continent: "Asia", country: "South Korea", detail: "Seoul & Korean DMZ", lat: 37.5665, lon: 126.9780, stops: ["Seoul", "DMZ"] },
  { name: "Tokyo & Mt Fuji", continent: "Asia", country: "Japan", detail: "Tokyo & Mount Fuji", lat: 35.6762, lon: 139.6503, stops: ["Tokyo", "Mt Fuji"] },
  { name: "Osaka & Kyoto", continent: "Asia", country: "Japan", detail: "Osaka & Kyoto", lat: 34.8527, lon: 135.6352, stops: ["Osaka", "Kyoto"] },

  // Europe
  { name: "Rome", continent: "Europe", country: "Italy", detail: "Rome", lat: 41.9028, lon: 12.4964 },
  { name: "Florence & Pisa", continent: "Europe", country: "Italy", detail: "Florence & Pisa", lat: 43.7696, lon: 11.2558, stops: ["Florence", "Pisa"] },
  {
    name: "Naples & Amalfi Coast",
    continent: "Europe",
    country: "Italy",
    detail: "Naples, Mount Vesuvius, Pompeii & Amalfi Coast",
    lat: 40.7642,
    lon: 14.4460,
    stops: ["Naples", "Mt Vesuvius", "Pompeii", "Amalfi Coast"]
  },
  { name: "Venice", continent: "Europe", country: "Italy", detail: "Venice", lat: 45.4408, lon: 12.3155 },
  {
    name: "Zürich & Lucerne",
    continent: "Europe",
    country: "Switzerland",
    detail: "Zurich, Lucerne & Mount Titlis",
    lat: 47.0667,
    lon: 8.4296,
    stops: ["Zürich", "Lucerne", "Mt Titlis"]
  },
  {
    name: "Bern & Jungfrau",
    continent: "Europe",
    country: "Switzerland",
    detail: "Bern & Mount Jungfrau",
    lat: 46.7424,
    lon: 7.7049,
    stops: ["Bern", "Mt Jungfrau"]
  },
  { name: "Munich", continent: "Europe", country: "Germany", detail: "Munich", lat: 48.1351, lon: 11.5820 },
  { name: "Frankfurt", continent: "Europe", country: "Germany", detail: "Frankfurt", lat: 50.1109, lon: 8.6821 },
  { name: "London", continent: "Europe", country: "UK", detail: "London", lat: 51.5072, lon: -0.1276 },
  { name: "Scotland", continent: "Europe", country: "UK", detail: "Scotland", lat: 56.4907, lon: -4.2026 },
  { name: "Paris", continent: "Europe", country: "France", detail: "Paris", lat: 48.8566, lon: 2.3522 },
  { name: "Amsterdam", continent: "Europe", country: "Netherlands", detail: "Amsterdam", lat: 52.3676, lon: 4.9041 },
  { name: "Brussels", continent: "Europe", country: "Belgium", detail: "Brussels", lat: 50.8503, lon: 4.3517 },

  // Africa
  { name: "Johannesburg", continent: "Africa", country: "South Africa", detail: "Johannesburg", lat: -26.2041, lon: 28.0473 },
  { name: "Cape Town", continent: "Africa", country: "South Africa", detail: "Cape Town", lat: -33.9249, lon: 18.4241 },
  { name: "George", continent: "Africa", country: "South Africa", detail: "George", lat: -33.9648, lon: 22.4590 },

  // Australia
  { name: "Sydney", continent: "Australia", country: "Australia", detail: "Sydney", lat: -33.8688, lon: 151.2093 },
  { name: "Melbourne", continent: "Australia", country: "Australia", detail: "Melbourne", lat: -37.8136, lon: 144.9631 },
  { name: "Gold Coast", continent: "Australia", country: "Australia", detail: "Gold Coast", lat: -28.0167, lon: 153.4000 },
  { name: "Hobart & Bruny Island", continent: "Australia", country: "Australia", detail: "Hobart & Bruny Island", lat: -43.0500, lon: 147.3136, stops: ["Hobart", "Bruny Island"] },
  { name: "Launceston", continent: "Australia", country: "Australia", detail: "Launceston", lat: -41.4332, lon: 147.1441 },

  // North America
  { name: "New York & North Jersey", continent: "North America", country: "United States", detail: "New York City & Oakland, NJ", lat: 40.7128, lon: -74.0060, stops: ["New York", "Oakland, NJ"] },
  { name: "Washington DC & NoVA", continent: "North America", country: "United States", detail: "Washington, DC & Herndon, VA", lat: 38.9072, lon: -77.0369, stops: ["Washington DC", "Herndon"] },
  { name: "East Lansing", continent: "North America", country: "United States", detail: "East Lansing, Michigan", lat: 42.7369, lon: -84.4839, hub: "Michigan State University" },
  { name: "Detroit", continent: "North America", country: "United States", detail: "Detroit, Michigan", lat: 42.3314, lon: -83.0458 },
  { name: "Chicago", continent: "North America", country: "United States", detail: "Chicago, Illinois", lat: 41.8781, lon: -87.6298 },
  { name: "San Francisco", continent: "North America", country: "United States", detail: "San Francisco, California", lat: 37.7749, lon: -122.4194, hub: "Bay Area / Tesla" },
  { name: "Bakersfield", continent: "North America", country: "United States", detail: "Bakersfield, California", lat: 35.3733, lon: -119.0187 },
  {
    name: "Monterey Bay & Big Sur",
    continent: "North America",
    country: "United States",
    detail: "Santa Cruz, Hollister, Monterey & Big Sur, CA",
    lat: 36.6743,
    lon: -121.7838,
    stops: ["Santa Cruz", "Hollister", "Monterey", "Big Sur"]
  },
  { name: "Los Angeles", continent: "North America", country: "United States", detail: "Los Angeles, California", lat: 34.0522, lon: -118.2437 },
  { name: "San Diego", continent: "North America", country: "United States", detail: "San Diego, California", lat: 32.7157, lon: -117.1611 },
  { name: "Las Vegas", continent: "North America", country: "United States", detail: "Las Vegas, Nevada", lat: 36.1699, lon: -115.1398 }
];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const places: Place[] = rawLocations.map((location) => ({
  id: `${slugify(location.country)}-${slugify(location.name)}`,
  ...location
}));

export const totalStopCount = places.reduce((sum, place) => sum + (place.stops?.length ?? 1), 0);

export const continents: Continent[] = ["Asia", "Europe", "North America", "Australia", "Africa"];
