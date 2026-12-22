import { ExpoConfig, ConfigContext } from "@expo/config";

const APP_VERSION = '2.0.0';

const BRAND = process.env.EXPO_PUBLIC_BRAND === "atelier" ? "atelier" : "gentleman";
const SPLASH_BG = {
  gentleman: { light: "#F5F4F1", dark: "#0F0F0F" },
  atelier: { light: "#FBF6F1", dark: "#1A1215" },
}[BRAND];

/**
 * App identity per brand. Name: working names until the client's real one ("Atelier Salon" is the
 * salon design's working name). Bundle id / package stays fta.barber.app unless APP_ID is set: the
 * Firebase files (google-services.json, GoogleService-Info.plist) are registered for that id — a
 * salon app with its own id needs its own Firebase app + files (GOOGLE_SERVICES_JSON / ..._PLIST).
 */
const APP_NAME = { gentleman: "Barber Admin", atelier: "Makeup by Kris Admin" }[BRAND];
/** App icon per brand. icon-atelier.png is a placeholder ("A" in Fraunces on plum) until the salon's real artwork. */
const APP_ICON = { gentleman: "./assets/images/adaptive-icon.png", atelier: "./assets/images/icon-atelier.png" }[BRAND];
const APP_ID = process.env.EXPO_PUBLIC_APP_ID || "fta.barber.app";
const SLUG_NAME = process.env.EXPO_PUBLIC_SLUG_NAME || "fta-barber-admin-app";
const SCHEME_NAME = process.env.EXPO_PUBLIC_SCHEME || "adminbarberdemo";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: APP_NAME,
  slug: SLUG_NAME,
  version: APP_VERSION,
  orientation: "portrait",
  icon: APP_ICON,
  scheme: SCHEME_NAME,
  userInterfaceStyle: "automatic",
  ios: {
    supportsTablet: true,
    bundleIdentifier: APP_ID,
    googleServicesFile:
      process.env.GOOGLE_SERVICES_PLIST || "./firebase/GoogleService-Info.plist",
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    googleServicesFile:
    process.env.GOOGLE_SERVICES_JSON || "./firebase/google-services.json",
    package: APP_ID,
  },
  plugins: [
    "@react-native-firebase/app",
    "@react-native-firebase/messaging",
    "expo-router",
    [
      "expo-splash-screen",
      {
        "image": APP_ICON,
        "resizeMode": "contain",
        "backgroundColor": SPLASH_BG.light,
        "dark": {
          "backgroundColor": SPLASH_BG.dark,
          "image": APP_ICON,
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
