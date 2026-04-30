import * as Linking from "expo-linking";
import * as Location from "expo-location";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { AppState, Button, ScrollView, Text } from "react-native";

export default function ErrorScreen() {
  const router = useRouter();
  const { message } = useLocalSearchParams();
  const openSettings = () => Linking.openSettings();

  useEffect(() => {
    const subscription = AppState.addEventListener("change", async (state) => {
      if (state === "active") {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === "granted") {
          router.replace("/");
        }
      }
    });

    return () => subscription.remove();
  }, [router]);

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>{message}</Text>
      <Button title="Open Settings" onPress={openSettings} />
    </ScrollView>
  );
}
