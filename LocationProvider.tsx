import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { createContext, useContext, useEffect, useState } from "react";

type LocationContextProps = {
  location: Location.LocationObject | null;
  loading: boolean;
  place: string | null;
};

const LocationContext = createContext<LocationContextProps | null>(null);

export default function LocationProvider({
  children,
}: React.PropsWithChildren) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null,
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [place, setPlace] = useState<string | null>(null);

  useEffect(() => {
    async function getCurrentLocation() {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setErrorMsg("Permission to access location was denied");
          setLoading(false);
          return;
        }

        const data = await Location.getCurrentPositionAsync({});
        setLocation(data);
        const reverseGeo = await Location.reverseGeocodeAsync({
          latitude: data.coords.latitude,
          longitude: data.coords.longitude,
        });

        if (reverseGeo.length > 0) {
          setPlace(reverseGeo[0].city || reverseGeo[0].region || "Unknown");
        }
        setLoading(false);
      } catch (e) {
        console.log(e);
        setErrorMsg(
          "Could not get location, make sure you give the app access to location data",
        );
        setLoading(false);
      }
    }

    getCurrentLocation();
  }, []);

  useEffect(() => {
    if (errorMsg) {
      router.replace({
        pathname: "/error-screen",
        params: { message: errorMsg },
      });
    }
  }, [errorMsg, router]);

  return (
    <LocationContext.Provider value={{ location, loading, place }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx)
    throw new Error("useLocation must be used within a LocationProvider");
  return ctx;
}
