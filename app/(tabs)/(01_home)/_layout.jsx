import { Stack } from "expo-router";

export default function RootLayoutHome() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "" }} />
      <Stack.Screen name="locations" options={{ title: "" }} />
      <Stack.Screen name="absence" options={{ title: "" }} />
    </Stack>
  );
}
