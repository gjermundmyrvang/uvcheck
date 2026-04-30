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

const getLatest = (entries: WeatherEntry[]): WeatherEntry => entries[0];

const getPeak = (entries: WeatherEntry[]): WeatherEntry =>
  entries.reduce((prev, curr) =>
    curr.data.instant.details.ultraviolet_index_clear_sky >
    prev.data.instant.details.ultraviolet_index_clear_sky
      ? curr
      : prev,
  );

const getTodayEntries = (entries: WeatherEntry[]): WeatherEntry[] => {
  const todayString = new Date(entries[0].time).toDateString();
  return entries.filter((e) => new Date(e.time).toDateString() === todayString);
};

const getUV = (entry: WeatherEntry): number =>
  entry.data.instant.details.ultraviolet_index_clear_sky;

export const parseWeatherData = (entries: WeatherEntry[]): UV => {
  const latest = getLatest(entries);
  const peak = getPeak(entries);
  const todayPeak = getPeak(getTodayEntries(entries));

  return {
    current: getUV(latest),
    currentDate: new Date(latest.time),
    peak: getUV(peak),
    peakTime: new Date(peak.time),
    todayPeak: getUV(todayPeak),
    todayPeakTime: new Date(todayPeak.time),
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
