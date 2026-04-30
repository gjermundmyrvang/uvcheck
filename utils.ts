import { LocationObject } from "expo-location";
import { Coord, UV, WeatherEntry } from "./types";

export function formatDate(date: Date): string {
  return date.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export const parseLocationToCoord = (data: LocationObject): Coord => {
  const lat = data.coords.latitude;
  const long = data.coords.longitude;
  return { lat, long };
};

export const parseWeatherData = (entries: WeatherEntry[]): UV => {
  const latest = entries[0];
  const peak = entries.reduce((prev, curr) =>
    curr.data.instant.details.ultraviolet_index_clear_sky >
    prev.data.instant.details.ultraviolet_index_clear_sky
      ? curr
      : prev,
  );
  return {
    current: latest.data.instant.details.ultraviolet_index_clear_sky,
    currentDate: new Date(latest.time),
    peak: peak.data.instant.details.ultraviolet_index_clear_sky,
    peakTime: new Date(peak.time),
  };
};

export const fetchData = async (c: Coord) => {
  try {
    const response = await fetch(
      `https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=${c.lat}&lon=${c.long}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const result = await response.json();
    const timeseries = result["properties"]["timeseries"];
    return timeseries;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};
