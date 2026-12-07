import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useRootNavigationState } from "expo-router";
import React, { useEffect } from "react";
import { View } from "react-native";
import {
  setBackgroundMessageHandler,
  getMessaging,
} from "@react-native-firebase/messaging";
import BrandLogo from "@/components/layout/BrandLogo";
import { useTheme } from "@/theme";

// Obavezno staviti na sam vrh fajla, van bilo koje komponente
setBackgroundMessageHandler(getMessaging(), async (remoteMessage) => {
  console.log("🌙 Message handled in the background!", remoteMessage);
});
const SplashScreen = () => {
  const navigationState = useRootNavigationState();
  const { colors } = useTheme();

  useEffect(() => {
    if (!navigationState?.key) return;

    const checkToken = async () => {
      const token = await AsyncStorage.getItem("token");
      router.replace(token ? "/(tabs)/(01_home)" : "/(z_auth)");
    };

    checkToken();
  }, [navigationState]);

  return (
    <View style={{ backgroundColor: colors.bg, flex: 1, alignItems: "center", justifyContent: "center" }}>
      <BrandLogo height={160} />
    </View>
  );
};

export default SplashScreen;
