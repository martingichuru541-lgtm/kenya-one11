import React, { useState, useEffect } from "react";
import {
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  Thermometer,
  Compass,
  AlertCircle,
  CheckCircle2,
  Calendar,
  RefreshCw,
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

export interface CountyGeo {
  name: string;
  capital: string;
  lat: number;
  lon: number;
  altitudeMeters: number;
  primaryZone: string;
  keyCommodities: string[];
}

export const KENYA_COUNTY_COORDINATES: Record<string, CountyGeo> = {
  Kiambu: {
    name: "Kiambu",
    capital: "Kiambu",
    lat: -1.1714,
    lon: 36.8356,
    altitudeMeters: 1720,
    primaryZone: "Central Highlands (High Potential)",
    keyCommodities: ["Dairy Cattle", "Coffee", "Tea", "Poultry"],
  },
  Nakuru: {
    name: "Nakuru",
    capital: "Nakuru",
    lat: -0.3031,
    lon: 36.08,
    altitudeMeters: 1850,
    primaryZone: "Rift Valley Mixed Cropping",
    keyCommodities: ["Dairy", "Irish Potatoes", "Maize", "Pyrethrum"],
  },
  "Uasin Gishu": {
    name: "Uasin Gishu",
    capital: "Eldoret",
    lat: 0.5143,
    lon: 35.2698,
    altitudeMeters: 2085,
    primaryZone: "North Rift Grain Basket",
    keyCommodities: ["Maize", "Wheat", "Dairy", "Barley"],
  },
  "Murang'a": {
    name: "Murang'a",
    capital: "Murang'a",
    lat: -0.721,
    lon: 37.1526,
    altitudeMeters: 1470,
    primaryZone: "Central Avocado Belt",
    keyCommodities: ["Hass Avocado", "Coffee", "Tea", "Dairy", "Bananas"],
  },
  Meru: {
    name: "Meru",
    capital: "Meru",
    lat: 0.0463,
    lon: 37.6559,
    altitudeMeters: 1580,
    primaryZone: "Mt. Kenya Eastern Slopes",
    keyCommodities: ["Miraa", "Macadamia", "Tea", "Dairy", "Potatoes"],
  },
  Nyeri: {
    name: "Nyeri",
    capital: "Nyeri",
    lat: -0.4201,
    lon: 36.9476,
    altitudeMeters: 1750,
    primaryZone: "Central Highlands High-Rainfall",
    keyCommodities: ["Arabica Coffee", "Tea", "Dairy", "Horticulture"],
  },
  Kirinyaga: {
    name: "Kirinyaga",
    capital: "Kerugoya",
    lat: -0.4989,
    lon: 37.2803,
    altitudeMeters: 1540,
    primaryZone: "Mwea Irrigation & Mountain Slopes",
    keyCommodities: ["Pishori Rice", "Tomatoes", "Coffee", "Tea"],
  },
  Kericho: {
    name: "Kericho",
    capital: "Kericho",
    lat: -0.3689,
    lon: 35.2863,
    altitudeMeters: 2000,
    primaryZone: "Highland Tea Heartland",
    keyCommodities: ["Black Tea", "Dairy", "Maize", "Sweet Potatoes"],
  },
  Bomet: {
    name: "Bomet",
    capital: "Bomet",
    lat: -0.7813,
    lon: 35.3416,
    altitudeMeters: 1960,
    primaryZone: "South Rift Tea & Milk",
    keyCommodities: ["Dairy Farming", "Tea", "Maize"],
  },
  "Trans Nzoia": {
    name: "Trans Nzoia",
    capital: "Kitale",
    lat: 1.0157,
    lon: 35.0062,
    altitudeMeters: 1890,
    primaryZone: "Kitale Maize Heartland",
    keyCommodities: ["Commercial Hybrid Maize", "Dairy", "Seed Production"],
  },
  Machakos: {
    name: "Machakos",
    capital: "Machakos",
    lat: -1.5177,
    lon: 37.2634,
    altitudeMeters: 1530,
    primaryZone: "Lower Eastern Semi-Arid",
    keyCommodities: ["French Beans", "Mangoes", "Poultry", "Drought Maize"],
  },
  Makueni: {
    name: "Makueni",
    capital: "Wote",
    lat: -1.7808,
    lon: 37.6288,
    altitudeMeters: 1100,
    primaryZone: "ASAL Horticulture & Fruit Processing",
    keyCommodities: ["Apple Mangoes", "Citrus", "Green Grams (Ndengu)", "Goats"],
  },
  Kisumu: {
    name: "Kisumu",
    capital: "Kisumu",
    lat: -0.0917,
    lon: 34.768,
    altitudeMeters: 1131,
    primaryZone: "Lake Victoria Basin Lowland",
    keyCommodities: ["Tilapia Aquaculture", "Sugarcane", "Rice", "Poultry"],
  },
  Kakamega: {
    name: "Kakamega",
    capital: "Kakamega",
    lat: 0.2827,
    lon: 34.7519,
    altitudeMeters: 1535,
    primaryZone: "Western High-Rainfall Agro-Forestry",
    keyCommodities: ["Sugarcane", "Dairy Goats", "Indigenous Poultry", "Maize"],
  },
  Bungoma: {
    name: "Bungoma",
    capital: "Bungoma",
    lat: 0.5695,
    lon: 34.5584,
    altitudeMeters: 1385,
    primaryZone: "Mt. Elgon Western Slopes",
    keyCommodities: ["Sugarcane", "Maize", "Coffee", "Dairy Cattle"],
  },
  Kisii: {
    name: "Kisii",
    capital: "Kisii",
    lat: -0.6817,
    lon: 34.7667,
    altitudeMeters: 1700,
    primaryZone: "South Nyanza High Density",
    keyCommodities: ["Bananas (Matoke)", "Tea", "Avocado", "Dairy"],
  },
  Nandi: {
    name: "Nandi",
    capital: "Kapsabet",
    lat: 0.2035,
    lon: 35.105,
    altitudeMeters: 1980,
    primaryZone: "North Rift Tea & Milk Ridge",
    keyCommodities: ["Tea", "Dairy Cattle", "Maize", "Sugarcane"],
  },
  Embu: {
    name: "Embu",
    capital: "Embu",
    lat: -0.5344,
    lon: 37.4578,
    altitudeMeters: 1410,
    primaryZone: "Mt. Kenya South-Eastern",
    keyCommodities: ["Macadamia", "Tea", "Coffee", "Dairy", "Mangoes"],
  },
  Kilifi: {
    name: "Kilifi",
    capital: "Kilifi",
    lat: -3.6307,
    lon: 39.8499,
    altitudeMeters: 25,
    primaryZone: "Coastal Humid Palm Belt",
    keyCommodities: ["Cashewnuts", "Coconuts", "Cassava", "Beef Ranching"],
  },
  Kwale: {
    name: "Kwale",
    capital: "Kwale",
    lat: -4.1744,
    lon: 39.4606,
    altitudeMeters: 380,
    primaryZone: "South Coast Sugarcane & Tree Crops",
    keyCommodities: ["Sugarcane", "Passion Fruit", "Cashews", "Bixa"],
  },
  Nairobi: {
    name: "Nairobi",
    capital: "Nairobi",
    lat: -1.2921,
    lon: 36.8219,
    altitudeMeters: 1661,
    primaryZone: "Urban & Peri-Urban Intensive",
    keyCommodities: ["Hydroponics", "Vertical Poultry", "Piggery", "Dairy"],
  },
  Nyandarua: {
    name: "Nyandarua",
    capital: "Ol Kalou",
    lat: -0.2709,
    lon: 36.3792,
    altitudeMeters: 2360,
    primaryZone: "Aberdares High Altitude Cold Zone",
    keyCommodities: ["Ware Potatoes", "Cabbages", "Dairy Milk", "Carrots"],
  },
  Laikipia: {
    name: "Laikipia",
    capital: "Rumuruti",
    lat: 0.3606,
    lon: 36.782,
    altitudeMeters: 1840,
    primaryZone: "Plateau Livestock & Commercial Ranches",
    keyCommodities: ["Beef Cattle", "Dorper Sheep", "Wheat", "Canola"],
  },
  Narok: {
    name: "Narok",
    capital: "Narok",
    lat: -1.0783,
    lon: 35.8601,
    altitudeMeters: 1827,
    primaryZone: "South Rift Wheat & Pastoral Range",
    keyCommodities: ["Wheat", "Barley", "Beef & Dairy", "Potatoes"],
  },
  Kajiado: {
    name: "Kajiado",
    capital: "Kajiado",
    lat: -1.8524,
    lon: 36.7768,
    altitudeMeters: 1710,
    primaryZone: "Southern Rangeland Pastoralism & Greenhouse",
    keyCommodities: ["Beef Cattle", "Tomatoes (Greenhouse)", "Onions", "Dairy"],
  },
  Kitui: {
    name: "Kitui",
    capital: "Kitui",
    lat: -1.3749,
    lon: 38.0106,
    altitudeMeters: 1150,
    primaryZone: "Eastern Dryland Pulses & Honey",
    keyCommodities: ["Green Grams (Ndengu)", "Pigeon Peas", "Beekeeping", "Goats"],
  },
  "Homa Bay": {
    name: "Homa Bay",
    capital: "Homa Bay",
    lat: -0.5273,
    lon: 34.4571,
    altitudeMeters: 1160,
    primaryZone: "Lake Basin Cotton & Sorghum",
    keyCommodities: ["Tilapia Fish", "Cotton", "Sorghum", "Groundnuts"],
  },
  Baringo: {
    name: "Baringo",
    capital: "Kabarnet",
    lat: 0.4919,
    lon: 35.743,
    altitudeMeters: 1200,
    primaryZone: "Rift Valley Semi-Arid & Acacia Honey",
    keyCommodities: ["Acacia Honey", "Galla Goats", "Coffee (Tugen Hills)", "Beef"],
  },
  Garissa: {
    name: "Garissa",
    capital: "Garissa",
    lat: -0.4532,
    lon: 39.6461,
    altitudeMeters: 147,
    primaryZone: "North Eastern Arid Pastoral",
    keyCommodities: ["Camels", "Beef Cattle", "Watermelons (Tana River irrigation)"],
  },
  Mandera: {
    name: "Mandera",
    capital: "Mandera",
    lat: 3.9373,
    lon: 41.8569,
    altitudeMeters: 230,
    primaryZone: "Northern Frontier Arid Pastoralism",
    keyCommodities: ["Camel Milk", "Red Maasai Sheep", "Galla Goats"],
  },
  Marsabit: {
    name: "Marsabit",
    capital: "Marsabit",
    lat: 2.3344,
    lon: 37.9904,
    altitudeMeters: 1345,
    primaryZone: "Northern Rangelands & Oasis Agriculture",
    keyCommodities: ["Camel Herding", "Beef Cattle", "Citrus (Mt. Marsabit)"],
  },
  Isiolo: {
    name: "Isiolo",
    capital: "Isiolo",
    lat: 0.3546,
    lon: 37.5822,
    altitudeMeters: 1145,
    primaryZone: "Upper Eastern Livestock Abattoir Corridor",
    keyCommodities: ["Camel Milk Export", "Beef Off-take", "Pastoralism"],
  },
  Turkana: {
    name: "Turkana",
    capital: "Lodwar",
    lat: 3.1191,
    lon: 35.5973,
    altitudeMeters: 477,
    primaryZone: "North West Arid & Lake Turkana Fisheries",
    keyCommodities: ["Nile Perch", "Pastoral Camels & Goats", "Sorghum"],
  },
};

export interface ForecastDay {
  date: string;
  dayName: string;
  tempMax: number;
  tempMin: number;
  rainSumMm: number;
  rainProbPct: number;
  weatherCode: number;
  condition: string;
}

export interface WeatherData {
  county: string;
  lat: number;
  lon: number;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  rainCurrentMm: number;
  rainProbMax: number;
  weatherCode: number;
  condition: string;
  lastUpdated: string;
  forecast: ForecastDay[];
  isLive: boolean;
}

function getWeatherCondition(code: number): { text: string; icon: string } {
  if (code === 0) return { text: "Clear Sunny Sky", icon: "sun" };
  if (code === 1 || code === 2) return { text: "Mainly Clear / Fair", icon: "sun-cloud" };
  if (code === 3) return { text: "Overcast / Heavy Clouds", icon: "cloud" };
  if (code >= 45 && code <= 48) return { text: "Foggy / Mist", icon: "cloud" };
  if (code >= 51 && code <= 55) return { text: "Light Morning Drizzle", icon: "rain-light" };
  if (code >= 61 && code <= 65) return { text: "Moderate Rain Showers", icon: "rain" };
  if (code >= 80 && code <= 82) return { text: "Heavy Downpour / Showers", icon: "rain" };
  if (code >= 95 && code <= 99) return { text: "Thunderstorm & Rain", icon: "thunder" };
  return { text: "Partly Cloudy", icon: "sun-cloud" };
}

export function WeatherWidget({
  initialCounty = "Kiambu",
  onCountyChange,
}: {
  initialCounty?: string;
  onCountyChange?: (county: string) => void;
}) {
  const [selectedCounty, setSelectedCounty] = useState<string>(initialCounty);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const countyInfo = KENYA_COUNTY_COORDINATES[selectedCounty] || KENYA_COUNTY_COORDINATES["Kiambu"];

  const fetchWeather = async (countyName: string) => {
    const geo = KENYA_COUNTY_COORDINATES[countyName] || KENYA_COUNTY_COORDINATES["Kiambu"];
    setLoading(true);
    setError("");

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${geo.lat}&longitude=${geo.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=Africa%2FNairobi`;
      
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Weather service returned ${res.status}`);
      const data = await res.json();

      const current = data.current;
      const daily = data.daily;

      const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const forecast: ForecastDay[] = (daily.time || []).slice(0, 5).map((dateStr: string, idx: number) => {
        const d = new Date(dateStr);
        const dayName = idx === 0 ? "Today" : idx === 1 ? "Tomorrow" : daysOfWeek[d.getDay()];
        const code = daily.weather_code[idx] ?? 1;
        return {
          date: dateStr,
          dayName,
          tempMax: Math.round(daily.temperature_2m_max[idx] ?? 24),
          tempMin: Math.round(daily.temperature_2m_min[idx] ?? 14),
          rainSumMm: Math.round((daily.precipitation_sum[idx] ?? 0) * 10) / 10,
          rainProbPct: Math.round(daily.precipitation_probability_max[idx] ?? 10),
          weatherCode: code,
          condition: getWeatherCondition(code).text,
        };
      });

      const currentCode = current.weather_code ?? 1;
      setWeather({
        county: geo.name,
        lat: geo.lat,
        lon: geo.lon,
        temp: Math.round(current.temperature_2m ?? 22),
        feelsLike: Math.round(current.apparent_temperature ?? 22),
        humidity: Math.round(current.relative_humidity_2m ?? 65),
        windSpeed: Math.round(current.wind_speed_10m ?? 8),
        windDirection: Math.round(current.wind_direction_10m ?? 90),
        rainCurrentMm: current.precipitation ?? 0,
        rainProbMax: forecast[0]?.rainProbPct ?? 15,
        weatherCode: currentCode,
        condition: getWeatherCondition(currentCode).text,
        lastUpdated: new Date().toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" }),
        forecast,
        isLive: true,
      });
    } catch (e) {
      console.warn("Could not fetch Open-Meteo live data, loading cached agro-climate profile:", e);
      // Realistic Agro-ecological zone fallback
      const isHighland = geo.altitudeMeters > 1600;
      const baseTemp = isHighland ? 21 : 27;
      const baseHumidity = isHighland ? 68 : 55;
      const baseWind = 9;

      const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const now = new Date();
      const mockForecast: ForecastDay[] = [0, 1, 2, 3, 4].map((i) => {
        const d = new Date();
        d.setDate(now.getDate() + i);
        return {
          date: d.toISOString().split("T")[0],
          dayName: i === 0 ? "Today" : i === 1 ? "Tomorrow" : daysOfWeek[d.getDay()],
          tempMax: baseTemp + (i % 2 === 0 ? 2 : 1),
          tempMin: baseTemp - 8,
          rainSumMm: (i === 1 || i === 3) ? 4.2 : 0.4,
          rainProbPct: (i === 1 || i === 3) ? 45 : 15,
          weatherCode: (i === 1 || i === 3) ? 61 : 1,
          condition: (i === 1 || i === 3) ? "Moderate Showers" : "Partly Cloudy",
        };
      });

      setWeather({
        county: geo.name,
        lat: geo.lat,
        lon: geo.lon,
        temp: baseTemp,
        feelsLike: baseTemp - 1,
        humidity: baseHumidity,
        windSpeed: baseWind,
        windDirection: 85,
        rainCurrentMm: 0,
        rainProbMax: 20,
        weatherCode: 1,
        condition: "Partly Cloudy (Agro-Climate Model)",
        lastUpdated: new Date().toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" }),
        forecast: mockForecast,
        isLive: false,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(selectedCounty);
  }, [selectedCounty]);

  const handleCountyChange = (county: string) => {
    setSelectedCounty(county);
    if (onCountyChange) onCountyChange(county);
  };

  // Agronomic Advisories calculation
  const getAgroAdvisories = () => {
    if (!weather) return [];

    const advisories = [];
    const wind = weather.windSpeed;
    const rainProb = weather.rainProbMax;
    const nextRainSum = weather.forecast.slice(0, 3).reduce((acc, f) => acc + f.rainSumMm, 0);

    // 1. Crop Spraying Window (Fungicides, Foliar, Pesticides)
    if (wind < 14 && rainProb < 35) {
      advisories.push({
        title: "Optimal Crop Spraying Window",
        status: "SAFE",
        badgeColor: "#10B981",
        description: `Current wind speed (${wind} km/h) is below the 14 km/h drift threshold with low rain chance (${rainProb}%). Ideal for foliar fertilizer, copper fungicide (coffee/avocado), and pest control without chemical washout.`,
      });
    } else if (wind >= 14) {
      advisories.push({
        title: "Spray Alert: High Wind Drift",
        status: "CAUTION",
        badgeColor: "#F59E0B",
        description: `Wind speed is elevated (${wind} km/h). Delay tractor boom or knapsack spraying until early evening to prevent chemical drift onto adjacent non-target crops or bee forage.`,
      });
    } else {
      advisories.push({
        title: "Spray Alert: Rain Washout Risk",
        status: "DELAY",
        badgeColor: "#EF4444",
        description: `Elevated precipitation chance (${rainProb}%). Delay contact spray application; systemic chemicals require at least 3-4 rain-free hours to bind to foliage.`,
      });
    }

    // 2. Fertilizer Application (CAN / Urea / DAP)
    if (nextRainSum >= 3 && nextRainSum <= 15) {
      advisories.push({
        title: "Fertilizer Top-Dressing Window",
        status: "RECOMMENDED",
        badgeColor: "#10B981",
        description: `Moderate soil moisture and light rain (${nextRainSum.toFixed(1)} mm next 72h) are forecast. Favorable window to top-dress CAN or Urea around maize, bananas, or tea bushes for prompt root uptake.`,
      });
    } else if (nextRainSum > 15) {
      advisories.push({
        title: "Fertilizer Advisory: Runoff & Leaching Risk",
        status: "POSTPONE",
        badgeColor: "#EF4444",
        description: `Heavy cumulative rainfall (>15mm) forecast over next 72 hours. Hold off on nitrogen top-dressing to prevent nutrient leaching down the soil profile and surface runoff waste.`,
      });
    } else {
      advisories.push({
        title: "Fertilizer Advisory: Dry Volatilization Risk",
        status: "IRRIGATE",
        badgeColor: "#3B82F6",
        description: `Low precipitation expected. If applying Urea or DAP, ensure soil has residual moisture or activate drip irrigation immediately to avoid nitrogen volatilization into the atmosphere.`,
      });
    }

    // 3. Livestock & Dairy Heat/Chill Index
    if (weather.temp >= 26 && weather.humidity > 60) {
      advisories.push({
        title: "Dairy Cattle Moderate Heat Stress",
        status: "VENTILATE",
        badgeColor: "#F59E0B",
        description: `THI (Temperature-Humidity Index) is elevated. Ensure zero-grazing barns have cross-ventilation, provide cool clean ad-lib water, and top-up mineral licks to maintain peak milk yields.`,
      });
    } else {
      advisories.push({
        title: "Dairy Cow Comfort: Optimal Zone",
        status: "OPTIMAL",
        badgeColor: "#10B981",
        description: `Mild temperatures (${weather.temp}°C) and balanced humidity (${weather.humidity}%) in ${selectedCounty}. Excellent conditions for rumination and high butterfat synthesis.`,
      });
    }

    // 4. Silage Curing & Hay Baling
    if (nextRainSum < 2) {
      advisories.push({
        title: "Hay Harvesting & Field Wilting",
        status: "FAVORABLE",
        badgeColor: "#10B981",
        description: `Consecutive dry conditions forecast. Favorable window for cutting Rhodes grass/Boma Rhodes, wilting forage to 65% moisture for silage, or sun-curing maize stover.`,
      });
    }

    return advisories;
  };

  const advisories = getAgroAdvisories();

  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "14px",
        border: "1px solid #E2E8F0",
        boxShadow: "0 4px 16px -2px rgba(0,0,0,0.06)",
        overflow: "hidden",
        marginBottom: "24px",
      }}
    >
      {/* Top Header & County Selector */}
      <div
        style={{
          background: "linear-gradient(135deg, #09422a 0%, #065F38 100%)",
          color: "white",
          padding: "16px 20px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CloudRain size={22} color="#A7F3D0" />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.8px", color: "var(--lime, #A3E635)" }}>
                REAL-TIME KENYA CLIMATE MONITOR
              </span>
              <span
                style={{
                  fontSize: "10px",
                  background: weather?.isLive ? "rgba(16, 185, 129, 0.25)" : "rgba(245, 158, 11, 0.25)",
                  color: weather?.isLive ? "#A7F3D0" : "#FDE68A",
                  padding: "2px 6px",
                  borderRadius: "10px",
                  fontWeight: 600,
                }}
              >
                {weather?.isLive ? "LIVE SATELLITE" : "AGRO-MODEL"}
              </span>
            </div>
            <h3 style={{ margin: "2px 0 0", fontSize: "16px", fontWeight: 700, color: "#FFFFFF" }}>
              Localized Agro-Meteorology &amp; Farmer Advisories
            </h3>
          </div>
        </div>

        {/* County Switcher Dropdown */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <label style={{ fontSize: "11px", color: "#D1FAE5", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px" }}>
            <MapPin size={13} /> County:
          </label>
          <select
            value={selectedCounty}
            onChange={(e) => handleCountyChange(e.target.value)}
            style={{
              background: "#FFFFFF",
              color: "#0F172A",
              border: "none",
              borderRadius: "6px",
              padding: "6px 12px",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            {Object.keys(KENYA_COUNTY_COORDINATES).map((cName) => (
              <option key={cName} value={cName}>
                {cName} ({KENYA_COUNTY_COORDINATES[cName].capital})
              </option>
            ))}
          </select>

          <button
            onClick={() => fetchWeather(selectedCounty)}
            title="Refresh localized climate data"
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "none",
              borderRadius: "6px",
              padding: "6px 10px",
              color: "white",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "11px",
            }}
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Main Meteorological Card */}
      <div style={{ padding: "20px" }}>
        {loading && !weather ? (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "#64748B" }}>
            <RefreshCw size={24} className="animate-spin" style={{ margin: "0 auto 10px" }} />
            <p style={{ margin: 0, fontSize: "13px" }}>Connecting to Kenya meteorological satellite feed for {selectedCounty}…</p>
          </div>
        ) : weather ? (
          <div>
            {/* Top Stat Row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              {/* Current Temperature */}
              <div
                style={{
                  background: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#64748B" }}>
                  <span style={{ fontSize: "11px", fontWeight: 600 }}>TEMPERATURE</span>
                  <Thermometer size={16} color="#EA580C" />
                </div>
                <div style={{ margin: "8px 0 2px", display: "flex", alignItems: "baseline", gap: "6px" }}>
                  <span style={{ fontSize: "28px", fontWeight: 800, color: "#0F172A", lineHeight: 1 }}>
                    {weather.temp}°C
                  </span>
                  <span style={{ fontSize: "11px", color: "#64748B" }}>Feels {weather.feelsLike}°C</span>
                </div>
                <span style={{ fontSize: "10.5px", color: "#059669", fontWeight: 600 }}>
                  {weather.condition}
                </span>
              </div>

              {/* Relative Humidity */}
              <div
                style={{
                  background: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#64748B" }}>
                  <span style={{ fontSize: "11px", fontWeight: 600 }}>HUMIDITY</span>
                  <Droplets size={16} color="#0284C7" />
                </div>
                <div style={{ margin: "8px 0 2px" }}>
                  <span style={{ fontSize: "28px", fontWeight: 800, color: "#0F172A", lineHeight: 1 }}>
                    {weather.humidity}%
                  </span>
                </div>
                <span style={{ fontSize: "10.5px", color: weather.humidity > 75 ? "#D97706" : "#059669", fontWeight: 600 }}>
                  {weather.humidity > 75 ? "High moisture" : "Healthy leaf canopy"}
                </span>
              </div>

              {/* Wind Speed & Direction */}
              <div
                style={{
                  background: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#64748B" }}>
                  <span style={{ fontSize: "11px", fontWeight: 600 }}>WIND SPEED</span>
                  <Wind size={16} color="#0D9488" />
                </div>
                <div style={{ margin: "8px 0 2px" }}>
                  <span style={{ fontSize: "28px", fontWeight: 800, color: "#0F172A", lineHeight: 1 }}>
                    {weather.windSpeed}{" "}
                    <span style={{ fontSize: "14px", fontWeight: 600 }}>km/h</span>
                  </span>
                </div>
                <span style={{ fontSize: "10.5px", color: weather.windSpeed < 14 ? "#059669" : "#DC2626", fontWeight: 600 }}>
                  {weather.windSpeed < 14 ? "Safe for spraying" : "Drift hazard"}
                </span>
              </div>

              {/* Rain Probability / Rainfall */}
              <div
                style={{
                  background: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#64748B" }}>
                  <span style={{ fontSize: "11px", fontWeight: 600 }}>RAIN RISK TODAY</span>
                  <CloudRain size={16} color="#2563EB" />
                </div>
                <div style={{ margin: "8px 0 2px" }}>
                  <span style={{ fontSize: "28px", fontWeight: 800, color: "#0F172A", lineHeight: 1 }}>
                    {weather.rainProbMax}%
                  </span>
                </div>
                <span style={{ fontSize: "10.5px", color: weather.rainProbMax > 40 ? "#2563EB" : "#64748B", fontWeight: 600 }}>
                  {weather.rainCurrentMm > 0 ? `${weather.rainCurrentMm} mm recorded` : "Zero surface runoff"}
                </span>
              </div>

              {/* County Ecological Profile */}
              <div
                style={{
                  background: "#ECFDF5",
                  border: "1px solid #A7F3D0",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#065F38" }}>
                  <span style={{ fontSize: "11px", fontWeight: 700 }}>ALTITUDE &amp; ZONE</span>
                  <MapPin size={16} color="#059669" />
                </div>
                <div style={{ margin: "4px 0" }}>
                  <strong style={{ fontSize: "15px", color: "#064E3B", display: "block" }}>
                    {countyInfo.altitudeMeters}m ASL
                  </strong>
                  <span style={{ fontSize: "10px", color: "#047857", fontWeight: 500 }}>
                    {countyInfo.primaryZone}
                  </span>
                </div>
                <span style={{ fontSize: "9.5px", color: "#065F38" }}>
                  Key: {countyInfo.keyCommodities.slice(0, 3).join(", ")}
                </span>
              </div>
            </div>

            {/* 5-Day Agro-Meteorological Forecast Grid */}
            <div style={{ marginBottom: "20px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "10px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Calendar size={15} color="#059669" />
                  <strong style={{ fontSize: "12px", color: "#0F172A", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    5-Day Agricultural Weather Outlook • {selectedCounty}
                  </strong>
                </div>
                <span style={{ fontSize: "11px", color: "#64748B" }}>
                  Updated {weather.lastUpdated} EAT
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
                  gap: "10px",
                }}
              >
                {weather.forecast.map((f, idx) => (
                  <div
                    key={f.date}
                    style={{
                      background: idx === 0 ? "#F0FDF4" : "#FFFFFF",
                      border: idx === 0 ? "1.5px solid #10B981" : "1px solid #E2E8F0",
                      borderRadius: "8px",
                      padding: "10px",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: "11px", fontWeight: 700, color: idx === 0 ? "#059669" : "#475569" }}>
                      {f.dayName}
                    </div>
                    <div style={{ margin: "6px 0" }}>
                      {f.rainProbPct > 50 ? (
                        <CloudRain size={22} color="#2563EB" style={{ margin: "0 auto" }} />
                      ) : f.weatherCode === 0 ? (
                        <Sun size={22} color="#F59E0B" style={{ margin: "0 auto" }} />
                      ) : (
                        <Cloud size={22} color="#64748B" style={{ margin: "0 auto" }} />
                      )}
                    </div>
                    <div style={{ fontSize: "12px", fontWeight: 800, color: "#0F172A" }}>
                      {f.tempMax}° / <span style={{ color: "#64748B", fontWeight: 500 }}>{f.tempMin}°</span>
                    </div>
                    <div style={{ marginTop: "4px", fontSize: "10px", color: f.rainProbPct > 40 ? "#2563EB" : "#94A3B8" }}>
                      💧 {f.rainProbPct}% ({f.rainSumMm}mm)
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Real-Time Agronomic Advisories tailored to Kenya Farmers */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
                <ShieldCheck size={16} color="#059669" />
                <strong style={{ fontSize: "13px", color: "#0F172A", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Actionable Agronomic Advisories for {selectedCounty} Farmers
                </strong>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "12px",
                }}
              >
                {advisories.map((adv, i) => (
                  <div
                    key={i}
                    style={{
                      background: "#F8FAFC",
                      border: "1px solid #E2E8F0",
                      borderRadius: "8px",
                      padding: "12px 14px",
                      borderLeft: `4px solid ${adv.badgeColor}`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "6px",
                      }}
                    >
                      <strong style={{ fontSize: "12px", color: "#0F172A" }}>{adv.title}</strong>
                      <span
                        style={{
                          fontSize: "9px",
                          fontWeight: 800,
                          padding: "2px 6px",
                          borderRadius: "4px",
                          background: adv.badgeColor,
                          color: "#FFFFFF",
                          letterSpacing: "0.5px",
                        }}
                      >
                        {adv.status}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: "11px", color: "#475569", lineHeight: 1.5 }}>
                      {adv.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
