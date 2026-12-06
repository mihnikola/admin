import { Text, TextInput, View } from "react-native";

import { Icon, Pressable } from "@/components/ui";
import { fonts, makeStyles, radii } from "@/theme";

/** Stepper row (`ds-stepper` in Admin31): label, editable number, − / + buttons. */
const LimitComponent = ({ label, value, setValue, onChangeValueLimit }) => {
  const s = useStyles();
  const step = (delta) =>
    setValue((prev) => String(Math.max(0, (parseInt(prev) || 0) + delta)));

  return (
    <View style={s.row}>
      <Text style={s.label}>{label}</Text>
      <View style={s.stepper}>
        <Pressable onPress={() => step(-1)} style={s.btn} hitSlop={6} accessibilityLabel="−">
          <Icon name="minus" size="sm" />
        </Pressable>
        <TextInput
          style={s.value}
          keyboardType="number-pad"
          value={String(value ?? "")}
          onChangeText={onChangeValueLimit(setValue, 4)}
        />
        <Pressable onPress={() => step(1)} style={s.btn} hitSlop={6} accessibilityLabel="+">
          <Icon name="plus" size="sm" />
        </Pressable>
      </View>
    </View>
  );
};

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 64, paddingHorizontal: 16 },
  label: { flex: 1, fontFamily: fonts.sans, fontSize: 16, color: colors.ink },
  stepper: { flexDirection: "row", alignItems: "center", gap: 4 },
  btn: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    borderColor: colors.lineStrong,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    minWidth: 56,
    textAlign: "center",
    fontFamily: fonts.sansSemiBold,
    fontSize: 17,
    color: colors.ink,
    fontVariant: ["tabular-nums"],
    paddingVertical: 4,
  },
}));

export default LimitComponent;
