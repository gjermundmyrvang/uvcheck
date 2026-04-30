import LocationProvider from "@/LocationProvider";
import { ThemeProvider } from "@/ThemeProvider";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <LocationProvider>
      <ThemeProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen
            name="error-screen"
            options={{
              headerShown: false,
            }}
          />
        </Stack>
      </ThemeProvider>
    </LocationProvider>
  );
}
