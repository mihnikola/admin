import AppInitialized from "@/components/wrapper/AppInitialized";
import NoInternetModal from "@/shared-components/InternetModal";
import useInternetGuard from "@/services/useInternetGuard";
import { useFonts } from "expo-font";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider as NavigationThemeProvider } from "expo-router";
import { useMemo } from "react";

import { fontAssets, ThemeProvider, useTheme } from "@/theme";

/**
 * Legacy font aliases, kept only while screens still use `fontFamily: "OldStandard-*"`.
 * They always pointed at Barlow Condensed. Remove once every screen uses `typeScale` / `fonts`.
 */
const legacyFonts = {
  "OldStandard-Regular": require("@/assets/fonts/BarlowCondensed-Regular.ttf"),
  "OldStandard-Bold": require("@/assets/fonts/BarlowCondensed-Bold.ttf"),
  "OldStandard-Italic": require("@/assets/fonts/BarlowCondensed-Italic.ttf"),
};

/** Theme first: everything below (incl. the root stack) reads colors from it. */
export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootStack />
    </ThemeProvider>
  );
}

function RootStack() {
  const { colors, scheme } = useTheme();
  const isConnected = useInternetGuard();
  const [loaded, error] = useFonts({ ...fontAssets, ...legacyFonts });

  const navigationTheme = useMemo(() => {
    const base = scheme === "dark" ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        background: colors.bg,
        card: colors.surface,
        text: colors.ink,
        border: colors.line,
        primary: colors.accent,
      },
    };
  }, [colors, scheme]);

  if (!loaded && !error) {
    return null;
  }
  return (
    <NavigationThemeProvider value={navigationTheme}>
      <AppInitialized>
        <NoInternetModal visible={!isConnected} />

        <Stack
          screenOptions={{
            headerShown: false,
            headerStyle: { backgroundColor: colors.bg },
            headerTintColor: colors.ink,
            contentStyle: { backgroundColor: colors.bg },
          }}
        >
          <Stack.Screen name="index" options={{ title: "", headerShown: false, animation: "none" }} />
          <Stack.Screen name="introScreen" options={{ title: "", headerShown: true }} />
          {/* animation none: no black flash while redirecting into the tabs */}
          <Stack.Screen name="(tabs)" options={{ title: "", headerShown: false, animation: "none" }} />
          <Stack.Screen name="(z_auth)" options={{ title: "", headerShown: false }} />
        </Stack>
      </AppInitialized>
    </NavigationThemeProvider>
  );
}
