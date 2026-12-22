import { Text, View } from "react-native";

import { Card, Icon, Pressable, Radio } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fonts, makeStyles } from "@/theme";
import { apiName } from "@/lib/languages";

/** Category row (Admin21): select radio + name, edit button. */
const CategoryItem = ({ item, checkHandler, startEditing, selectedItem }) => {
  const s = useStyles();
  const { localization } = useLocalization();
  const selected = selectedItem?._id === item?._id;
  return (
    <Card onPress={() => checkHandler(item)} style={[s.row, selected && s.on]}>
      <Radio selected={selected} />
      <View style={s.body}>
        <Text style={s.name}>{apiName(item.name, localization.code)}</Text>
      </View>
      <Pressable onPress={() => startEditing(item)} hitSlop={12} accessibilityLabel="Edit">
        <Icon name="pencil" size="sm" color="inkMuted" />
      </Pressable>
    </Card>
  );
};

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", alignItems: "center", gap: 12, borderWidth: 1.5, borderColor: colors.transparent },
  on: { borderColor: colors.primary },
  body: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.ink },
}));

export default CategoryItem;
