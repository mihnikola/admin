import { ExpoConfig, ConfigContext } from "@expo/config";

const APP_VERSION = '1.2.0';

/**
 * Brand (look) of this build: `EXPO_PUBLIC_BRAND=atelier npx expo start` / EAS env. Default gentleman.
 * The app reads it from `extra.brand` (theme/brands). Splash backgrounds = the brand's bg tokens.
 */
const BRAND = process.env.EXPO_PUBLIC_BRAND === "atelier" ? "atelier" : "gentleman";
const SPLASH_BG = {
  gentleman: { light: "#F5F4F1", dark: "#0F0F0F" },
  atelier: { light: "#FBF6F1", dark: "#1A1215" },
}[BRAND];

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "Barber Admin",
  slug: "fta-barber-admin-app",
  version: APP_VERSION,
  orientation: "portrait",
  icon: "./assets/images/admin.png",
  scheme: "adminbarberdemo",
  userInterfaceStyle: "automatic",
  ios: {
    supportsTablet: true,
    bundleIdentifier: "fta.admin.app",
    googleServicesFile:
      process.env.GOOGLE_SERVICES_PLIST || "./firebase/GoogleService-Info.plist",
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    googleServicesFile:
      process.env.GOOGLE_SERVICES_JSON || "./firebase/google-services.json",
    package: "fta.admin.app",
  },
  plugins: [
    "@react-native-firebase/app",
    "@react-native-firebase/messaging",
    "expo-router",
    [
      "expo-splash-screen",
      {
        "image": "./assets/images/admin.png",
        "resizeMode": "contain",
        "backgroundColor": SPLASH_BG.light,
        "dark": {
          "backgroundColor": SPLASH_BG.dark,
          "image": "./assets/images/admin.png",
        },
        "imageWidth": 200,

      },
    ],
    [
      "expo-notifications",
      {
        icon: "./assets/images/notification-icon.png",
        // Ovde možeš dodati i sound ako želiš defaultni zvuk:
        // "sounds": ["./assets/notification-sound.wav"]
      }
    ],
    [
      "expo-build-properties",
      {
        ios: {
          // Firebase Apple SDK is SPM-only. Static frameworks embed a copy of
          // those packages in each RNFB pod and fail pod install with duplicate symbols.
          useFrameworks: "dynamic",
        },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    brand: BRAND,
    eas: {
      projectId: "fcd5681e-4fac-41b4-9334-d272ee972954",
    },
    API_KEY_MAP: "AIzaSyD5_HYUYyAb5m7n4bih0WSKyQCYsBOAK9w",
  },
  owner: "fusion-tech-agency",
  updates: {
    url: "https://u.expo.dev/fcd5681e-4fac-41b4-9334-d272ee972954",
  },
  runtimeVersion: APP_VERSION,
});
