import { router } from "expo-router";
import { Text, View } from "react-native";

import { DateTile } from "@/components/admin";
import { Card, Icon, StatusBadge } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { convertTimeHandler } from "@/helpers";
import { monthShort } from "@/lib/dates";
import { fonts, makeStyles } from "@/theme";
import { apiName } from "@/lib/languages";

/** RequestCard (Admin08): date tile, client, service; opens the reservation detail to approve/reject. */
const RequirementComponentItem = ({ item }) => {
  const s = useStyles();
  const { localization } = useLocalization();

  const goToScreen = () => {
    router.push({
      pathname: "/(reservation_notification)/",
      params: {
        itemId: item?.id,
        user: item?.user?.name,
        note: item?.description,
        requirement: "true",
      },
    });
  };

  const service =
    (apiName(item?.name, localization.code)) +
    (item?.otherServices?.length > 0 ? " + " + localization.SERVICES.plus : "");

  return (
    <Card onPress={goToScreen} style={s.card}>
      <DateTile
        month={monthShort(item.startTime, localization.code)}
        day={new Date(item.startTime).getDate()}
        time={convertTimeHandler(item.startTime)}
      />
      <View style={s.body}>
        <Text style={s.name} numberOfLines={1}>
          {item?.reservation?.user || localization.HOME.unknownUser}
        </Text>
        <Text style={s.meta} numberOfLines={2}>
          {service}
        </Text>
        <View style={s.badge}>
          <StatusBadge status="pending" label={localization.STATUS.pending} />
        </View>
      </View>
      <Icon name="chevronRight" size="sm" color="inkMuted" />
    </Card>
  );
};

const useStyles = makeStyles((colors) => ({
  card: { flexDirection: "row", alignItems: "center", gap: 12 },
  body: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.ink },
  meta: { fontFamily: fonts.sans, fontSize: 13, color: colors.inkMuted, marginTop: 2 },
  badge: { marginTop: 8 },
}));

export default RequirementComponentItem;
