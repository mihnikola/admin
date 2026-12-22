import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SubHeader } from "@/components/admin";
import { Button, Screen } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fonts, makeStyles } from "@/theme";

/** Remove / deactivate a location: explanation + danger action. */
function LocationRemove() {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const { type } = useLocalSearchParams();
  const isDelete = type === "delete";

  const removeLocationHandler = () => {};

  return (
    <Screen>
      <SubHeader
        title={isDelete ? localization.SETTINGS.removeLocation : localization.SETTINGS.deactivateLocation}
      />
      <ScrollView contentContainerStyle={s.content}>
        <Text style={s.lead}>
          {isDelete ? localization.SETTINGS.infoPrimaryLocation : localization.SETTINGS.infoPrimaryDeactivateLocation}
        </Text>
        {isDelete ? <Text style={s.text}>{localization.SETTINGS.infoSecondaryLocation}</Text> : null}
      </ScrollView>
      <View style={[s.footer, { paddingBottom: 16 + insets.bottom }]}>
        <Button
          variant="danger"
          title={isDelete ? localization.PLACES.deleteBtn : localization.PLACES.deactivateBtn}
          onPress={removeLocationHandler}
        />
      </View>
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  content: { padding: 16, gap: 12 },
  lead: { fontFamily: fonts.sansMedium, fontSize: 16, lineHeight: 23, color: colors.ink },
  text: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: colors.inkMuted },
  footer: { paddingHorizontal: 16, paddingTop: 8 },
}));

export default LocationRemove;
