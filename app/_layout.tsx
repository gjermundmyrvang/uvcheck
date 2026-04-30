import LocationProvider from "@/LocationProvider";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <LocationProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="error-screen"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </LocationProvider>
  );
}
