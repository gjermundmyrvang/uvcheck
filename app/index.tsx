import { useLocation } from "@/LocationProvider";
import { useTheme } from "@/ThemeProvider";
import { Coord, UV } from "@/types";
import {
  fetchData,
  formatDate,
  parseLocationToCoord,
  parseWeatherData,
} from "@/utils";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import PagerView from "react-native-pager-view";

export default function Index() {
  const theme = useTheme();
  const { location, loading, place } = useLocation();
  const [coords, setCoords] = useState<Coord | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [uvData, setUvData] = useState<UV | null>(null);
  const [loadingUv, setLoadingUv] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    if (location) {
      setCoords(parseLocationToCoord(location));
    }
  }, [location]);

  const loadWeather = useCallback(async () => {
    if (!coords) return;
    setLoadingUv(true);
    const weatherEntries = await fetchData(coords);
    const parsed: UV = parseWeatherData(weatherEntries);
    setUvData(parsed);
    setLoadingUv(false);
  }, [coords]);

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadWeather();
    setRefreshing(false);
  }, [loadWeather]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.background,
        position: "relative",
      }}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentInsetAdjustmentBehavior="automatic"
      >
        {loadingUv ? (
          <View style={{ flexDirection: "row", gap: 4, alignItems: "center" }}>
            <Text>Loading UV Data</Text>
            <ActivityIndicator size={"small"} />
          </View>
        ) : (
          <PagerView
            style={{ width: "100%", height: 400 }}
            onPageSelected={(p) => setCurrentPage(p.nativeEvent.position)}
          >
            <UVCard
              key={1}
              place={place}
              date={uvData?.currentDate}
              uvValue={uvData?.current}
              label="Latest uv index"
              currentPage={currentPage}
            />
            <UVCard
              key={2}
              place={place}
              date={uvData?.todayPeakTime}
              uvValue={uvData?.todayPeak}
              label="Today's Peak (remaining day)"
              currentPage={currentPage}
            />
            <UVCard
              key={3}
              place={place}
              date={uvData?.peakTime}
              uvValue={uvData?.peak}
              label="Next 10-Day Peak"
              currentPage={currentPage}
            />
          </PagerView>
        )}
      </ScrollView>
      <Text
        style={{
          fontSize: 10,
          color: theme.title,
          position: "absolute",
          bottom: 50,
          alignSelf: "center",
          opacity: 0.3,
        }}
      >
        pull to refresh
      </Text>
    </View>
  );
}

interface UVCardProps {
  place: string | null;
  date: Date | undefined;
  uvValue: number | undefined;
  label: string;
  currentPage: number;
}

const UVCard = ({ place, date, uvValue, label, currentPage }: UVCardProps) => {
  const theme = useTheme();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
      }}
    >
      {place && (
        <Text
          style={{
            fontSize: 12,
            color: theme.accent,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {place}
        </Text>
      )}
      <Text
        style={{
          fontSize: 14,
          color: theme.accent,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        {date ? formatDate(date) : "—"}
      </Text>
      <Text
        style={{
          fontSize: 80,
          fontWeight: "bold",
          lineHeight: 88,
          color: theme.title,
        }}
      >
        {uvValue ?? "—"}
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: theme.accent,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        {label}
      </Text>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          gap: 6,
          marginTop: 12,
        }}
      >
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            style={{
              width: currentPage === i ? 40 : 8,
              height: 6,
              borderRadius: 3,
              backgroundColor: currentPage === i ? "#ff5900" : theme.accent,
            }}
          />
        ))}
      </View>
    </View>
  );
};
