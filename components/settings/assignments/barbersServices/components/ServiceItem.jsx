import { Image, Text, View } from "react-native";

import { Card, Icon, MetaRow } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { formatDuration, formatPrice } from "@/lib/format";
import { fonts, makeStyles, radii } from "@/theme";
import { apiName } from "@/lib/languages";

/** PickRow (Admin11/24): service thumb, name, duration · price, check when assigned. */
const ServiceItem = ({ item, toggleService }) => {
  const s = useStyles();
  const { localization } = useLocalization();

  return (
    <Card onPress={() => toggleService(item)} style={[s.row, item.assigned && s.rowOn]}>
      {item.image ? <Image source={{ uri: item.image }} style={s.thumb} /> : <View style={s.thumb} />}
      <View style={s.body}>
        <Text style={s.name} numberOfLines={2}>
          {apiName(item.name, localization.code)}
        </Text>
        <MetaRow icon="clock">
          {formatDuration(item.duration)} · {formatPrice(item.price)}
        </MetaRow>
      </View>
      {item.assigned !== undefined ? (
        <Icon name={item.assigned ? "check" : "circle"} size="md" color={item.assigned ? "ink" : "lineStrong"} />
      ) : (
        <Icon name="chevronRight" size="sm" color="inkMuted" />
      )}
    </Card>
  );
};

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", alignItems: "center", gap: 12, borderWidth: 1.5, borderColor: colors.transparent },
  rowOn: { borderColor: colors.primary },
  thumb: { width: 56, height: 56, borderRadius: radii.md, backgroundColor: colors.surfaceSunken },
  body: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.ink },
}));

export default ServiceItem;
