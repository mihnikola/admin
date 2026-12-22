import { Text, View } from "react-native";

import { DateTile } from "@/components/admin";
import { Card, Icon } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { convertTimeHandler } from "@/helpers";
import { monthShort } from "@/lib/dates";
import { fonts, makeStyles } from "@/theme";

/** Absence row (Admin13): from tile → to tile, description. */
const AbsenceComponentItem = ({ item }) => {
  const s = useStyles();
  const { localization } = useLocalization();
  const tile = (d) => (
    <DateTile month={monthShort(d, localization.code)} day={new Date(d).getDate()} time={convertTimeHandler(d)} />
  );
  return (
    <Card style={s.row}>
      {tile(item.startDate)}
      <Icon name="arrowRight" size="xs" color="inkMuted" />
      {tile(item.endDate)}
      <Text style={s.desc} numberOfLines={3}>
        {item.description || "—"}
      </Text>
    </Card>
  );
};

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  desc: { flex: 1, fontFamily: fonts.sans, fontSize: 14, color: colors.inkMuted, marginLeft: 4 },
}));

export default AbsenceComponentItem;
