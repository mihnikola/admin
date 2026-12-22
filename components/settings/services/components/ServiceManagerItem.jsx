import { Image, Text, View } from "react-native";

import { Card, Icon, MetaRow } from "@/components/ui";
import { formatDuration, formatPrice } from "@/lib/format";
import { fonts, makeStyles, radii } from "@/theme";

/** Service row (Admin19): thumb, name, duration · price, edit chevron. */
const ServiceManagerItem = ({ startEditing, item }) => {
  const s = useStyles();
  return (
    <Card onPress={() => startEditing(item)} style={s.row}>
      {item.image ? <Image source={{ uri: item.image }} style={s.thumb} /> : <View style={s.thumb} />}
      <View style={s.body}>
        <Text style={s.name} numberOfLines={2}>
          {item.name}
        </Text>
        <MetaRow icon="clock">
          {formatDuration(Number(item.duration) || 0)} · {formatPrice(Number(item.price) || 0)}
        </MetaRow>
      </View>
      <Icon name="chevronRight" size="sm" color="inkMuted" />
    </Card>
  );
};

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  thumb: { width: 56, height: 56, borderRadius: radii.md, backgroundColor: colors.surfaceSunken },
  body: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.ink },
}));

export default ServiceManagerItem;
