import { Text, View } from "react-native";

import { Avatar, Card, Icon } from "@/components/ui";
import { fonts, makeStyles } from "@/theme";

/** PersonRow with check (Admin29): toggles a team member on the location. */
export default function BarberItem({ item, toggleBarber }) {
  const s = useStyles();
  const on = item.flag === "T";
  return (
    <Card onPress={() => toggleBarber(item)} style={[s.row, on && s.on]}>
      <Avatar uri={item.image} name={item.name} size="sm" />
      <View style={s.body}>
        <Text style={s.name} numberOfLines={1}>
          {item.name}
        </Text>
        {item.seniority?.title ? <Text style={s.meta}>{item.seniority.title}</Text> : null}
      </View>
      <Icon name={on ? "check" : "circle"} size="md" color={on ? "ink" : "lineStrong"} />
    </Card>
  );
}

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", alignItems: "center", gap: 12, borderWidth: 1.5, borderColor: colors.transparent },
  on: { borderColor: colors.primary },
  body: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.ink },
  meta: { fontFamily: fonts.sans, fontSize: 13, color: colors.inkMuted, marginTop: 2 },
}));
