import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { ChoiceSheet, PageHead, SectionHead } from "@/components/admin";
import { Avatar, ConfirmDialog, Icon, ListGroup, ListRow, Pressable, Screen, Skeleton } from "@/components/ui";
import { fonts, makeStyles, useTheme } from "@/theme";
import useSettings from "../hooks/useSettings";

/** Više (Admin18): profile, grouped settings, logout. */
export default function SettingsComponent() {
  const s = useStyles();
  const {
    localization,
    isLogout,
    settingsOptions,
    fetchUserData,
    editProfileBarber,
    logoutConfirmHandler,
    logoutCancelHandler,
    handlePress,
    isLoading,
    userData,
  } = useSettings();
  const { mode, setMode } = useTheme();
  const [themeSheet, setThemeSheet] = useState(false);
  // tolerate a locale object without THEME (e.g. kept in state across a Fast Refresh)
  const themeText = localization?.SETTINGS?.THEME ?? {};
  const themeModes = [{ _id: "system" }, { _id: "light" }, { _id: "dark" }];

  useEffect(() => {
    fetchUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Screen>
      <ScrollView contentContainerStyle={s.content}>
        <PageHead title={localization.TABS.MORE} />

        {isLoading === "fetchUserData" && !userData ? (
          <View style={s.profile}>
            <Skeleton width={56} height={56} radius={28} />
            <View style={[s.fill, { gap: 8 }]}>
              <Skeleton width="60%" height={18} />
              <Skeleton width="80%" height={12} />
            </View>
          </View>
        ) : (
          <Pressable onPress={editProfileBarber} style={s.profile}>
            <Avatar uri={userData?.image} name={userData?.name} size="md" />
            <View style={s.fill}>
              <Text style={s.name} numberOfLines={1}>
                {userData?.name}
              </Text>
              {userData?.email ? (
                <Text style={s.email} numberOfLines={1}>
                  {userData.email}
                </Text>
              ) : null}
            </View>
            <Icon name="pencil" size="sm" color="inkMuted" />
          </Pressable>
        )}

        {settingsOptions.map((section) => (
          <View key={section.id}>
            <SectionHead title={section.title} />
            <ListGroup>
              {section.items.map((item) => (
                <ListRow key={item.id} icon={item.icon} label={item.title} onPress={() => handlePress(item.route)} />
              ))}
              {section.id === "app" ? (
                <ListRow
                  icon="theme"
                  label={themeText.title}
                  value={themeText[mode]}
                  onPress={() => setThemeSheet(true)}
                />
              ) : null}
            </ListGroup>
          </View>
        ))}

        <ListGroup style={s.logout}>
          <ListRow icon="logout" label={localization.SETTINGS.LOGOUT.title} danger onPress={() => handlePress("logout")} />
        </ListGroup>
      </ScrollView>

      <ChoiceSheet
        visible={themeSheet}
        onClose={() => setThemeSheet(false)}
        title={themeText.title}
        items={themeModes}
        selectedId={mode}
        getLabel={(o) => themeText[o._id] ?? o._id}
        onSelect={(o) => setMode(o._id)}
        okText={localization.BUTTONS.ok}
      />

      <ConfirmDialog
        isOpen={isLogout}
        onClose={logoutCancelHandler}
        onConfirm={logoutConfirmHandler}
        title={localization.SETTINGS.LOGOUT.question}
        confirmText={localization.SETTINGS.LOGOUT.title}
        cancelText={localization.SETTINGS.LOGOUT.cancel}
        destructive
      />
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  content: { paddingBottom: 32 },
  fill: { flex: 1, minWidth: 0 },
  profile: { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 16, paddingVertical: 12 },
  name: { fontFamily: fonts.sansSemiBold, fontSize: 18, color: colors.ink },
  email: { fontFamily: fonts.sans, fontSize: 14, color: colors.inkMuted, marginTop: 2 },
  logout: { marginTop: 24 },
}));
