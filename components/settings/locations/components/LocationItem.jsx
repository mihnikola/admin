import { Text, View } from "react-native";

import { Card, Icon } from "@/components/ui";
import { fonts, makeStyles, radii } from "@/theme";

/** Location row (Admin26): pin tile + address; deactivated ones dimmed. */
const LocationItem = ({ item, startEditing }) => {
  const s = useStyles();
  const off = item.active === 0;
  return (
    <Card onPress={() => startEditing(item.id)} style={[s.row, off && s.off]}>
      <View style={s.tile}>
        <Icon name="locationDot" size="sm" />
      </View>
      <Text style={s.address} numberOfLines={2}>
        {item.address}
      </Text>
      <Icon name="chevronRight" size="sm" color="inkMuted" />
    </Card>
  );
};

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  off: { opacity: 0.5 },
  tile: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceSunken,
    alignItems: "center",
    justifyContent: "center",
  },
  address: { flex: 1, fontFamily: fonts.sansSemiBold, fontSize: 15, color: colors.ink },
}));

export default LocationItem;
