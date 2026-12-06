import { useLocalization } from "@/contexts/LocalizationContext";
import { useAuth } from "@/contexts/AuthContext";
import { useHomeData } from "@/contexts/HomeDataContext";
import { SplashScreen, Tabs } from "expo-router";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { fonts, makeStyles, radii, useTheme } from "@/theme";
import { Icon, type IconName } from "@/components/ui";

/**
 * Content height above the bottom safe area (pill 30 + gap 4 + label 16 + paddings), same as the
 * client app: React Navigation's default 49pt clips the label under the pill.
 */
const TAB_BAR_CONTENT_HEIGHT = 64;

/** Tab icon in the design-system nav pill (`ds-nav__pill`): accent on accentSoft when active. */
function TabIcon({ name, focused, badge }: { name: IconName; focused: boolean; badge?: number }) {
  const styles = useStyles();
  return (
    <View style={[styles.pill, focused && styles.pillActive]}>
      <Icon name={name} size="md" color={focused ? "accent" : "inkMuted"} />
      {!!badge && badge > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge > 99 ? "99+" : badge}</Text>
        </View>
      )}
    </View>
  );
}

/** AdminNav: Danas · Kalendar · Zahtevi · Klijenti · Više. */
export default function TabLayout() {
  const { colors } = useTheme();
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const { requirementsLength } = useHomeData();
  const { userData, fetchUserData, isToken } = useAuth();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  // approval type lives on the employee (statusCheck.status 1 = automatic, backend sets status 0)
  useEffect(() => {
    if (isToken && !userData) fetchUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isToken]);
  const hideRequests = userData?.statusCheck?.status === 1 && !requirementsLength;

  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.ink,
          tabBarInactiveTintColor: colors.inkMuted,
          tabBarStyle: [styles.bar, { height: TAB_BAR_CONTENT_HEIGHT + insets.bottom, paddingBottom: insets.bottom }],
          tabBarItemStyle: styles.item,
          tabBarLabelStyle: styles.label,
          animation: "fade",
          transitionSpec: { animation: "timing", config: { duration: 150 } },
          // plain Pressable: no Android ripple / press dimming (design has only the active pill)
          tabBarButton: ({ ref: _ref, android_ripple: _r, pressColor: _p, pressOpacity: _o, hoverEffect: _h, href: _href, ...rest }) => (
            <Pressable {...rest} />
          ),
        }}
      >
        <Tabs.Screen
          name="(01_home)"
          options={{
            title: localization.TABS.TODAY,
            tabBarIcon: ({ focused }) => <TabIcon name="home" focused={focused} />,
          }}
        />
        <Tabs.Screen
          name="(calendar)"
          options={{
            title: localization.TABS.CALENDAR,
            tabBarIcon: ({ focused }) => <TabIcon name="calendar" focused={focused} />,
          }}
        />
        <Tabs.Screen
          name="(requests)"
          options={{
            title: localization.TABS.REQUESTS,
            tabBarIcon: ({ focused }) => <TabIcon name="inbox" focused={focused} badge={requirementsLength} />,
            // automatic approval and nothing left pending → no Zahtevi tab
            ...(hideRequests ? { href: null, tabBarButton: () => null, tabBarItemStyle: { display: "none" } } : null),
          }}
        />
        <Tabs.Screen
          name="(02_clients)"
          options={{
            title: localization.TABS.CLIENTS,
            tabBarIcon: ({ focused }) => <TabIcon name="contacts" focused={focused} />,
          }}
        />
        <Tabs.Screen
          name="(03_settings)"
          options={{
            title: localization.TABS.MORE,
            tabBarIcon: ({ focused }) => <TabIcon name="menu" focused={focused} />,
          }}
        />
      </Tabs>
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  container: { flex: 1, backgroundColor: colors.bg },
  // ds-nav: surface, hairline on top. Height (including the bottom inset) is set in TabLayout.
  bar: { backgroundColor: colors.surface, borderTopColor: colors.line, borderTopWidth: 1 },
  item: { paddingVertical: 2 },
  label: { fontFamily: fonts.sansMedium, fontSize: 12, lineHeight: 16, marginTop: 4 },
  pill: { width: 56, height: 30, borderRadius: radii.pill, alignItems: "center", justifyContent: "center" },
  pillActive: { backgroundColor: colors.accentSoft },
  // ds-nav__badge: accent with onPrimary number, top-right of the pill
  badge: {
    position: "absolute",
    top: -4,
    right: 6,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { fontFamily: fonts.sansSemiBold, fontSize: 11, lineHeight: 14, color: colors.onPrimary },
}));
