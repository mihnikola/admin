import { Text } from "react-native";

import { Icon, Pressable } from "@/components/ui";
import { fonts, makeStyles, radii } from "@/theme";

/** Time pill (`ds-pickbtn`): opens the time picker sheet. */
function TimeAbsentComponent({ setShowFromPicker, time, placeholder }) {
  const s = usePickStyles();
  return (
    <Pressable style={s.pick} onPress={() => setShowFromPicker(true)}>
      <Icon name="clock" size="xs" color="inkMuted" />
      <Text style={[s.text, !time && s.ph]}>{time || placeholder}</Text>
    </Pressable>
  );
}

export const usePickStyles = makeStyles((colors) => ({
  pick: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: radii.sm,
    borderWidth: 1.5,
    borderColor: colors.lineStrong,
  },
  text: { fontFamily: fonts.sansSemiBold, fontSize: 15, color: colors.ink, fontVariant: ["tabular-nums"] },
  ph: { color: colors.inkFaint, fontFamily: fonts.sans },
}));

export default TimeAbsentComponent;
