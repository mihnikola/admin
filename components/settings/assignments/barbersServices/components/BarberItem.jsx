import { Text } from "react-native";

import { Avatar, ListItem } from "@/components/ui";
import { fonts, makeStyles } from "@/theme";

/** PersonRow: team member → their services. */
export default function BarberItem({ id, item, assignmentHandler }) {
  const s = useStyles();
  return (
    <ListItem
      title={item.name}
      leading={<Avatar uri={item.image} name={item.name} size="sm" />}
      onPress={id ? undefined : () => assignmentHandler(item)}
    >
      {item.seniority?.title ? <Text style={s.meta}>{item.seniority.title}</Text> : null}
    </ListItem>
  );
}

const useStyles = makeStyles((colors) => ({
  meta: { fontFamily: fonts.sans, fontSize: 13, color: colors.inkMuted, marginTop: 2 },
}));
