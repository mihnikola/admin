import { forwardRef } from "react";
import { Text, TextInput, View } from "react-native";

import { Icon } from "@/components/ui";
import { fonts, makeStyles, useTheme } from "@/theme";

// legacy FontAwesome names used by callers → design-system icons
const ICONS = { scissors: "scissors", money: "price", history: "clock" };

/** Form row with inline input (`ds-fr` + input): icon, small label, value. */
const ServiceInput = forwardRef((props, ref) => {
  const s = useStyles();
  const { colors } = useTheme();
  const { icon, label, error, setValue, onChangeText, keyboardType, ...rest } = props;
  return (
    <View style={[s.row, error && s.error]}>
      <Icon name={ICONS[icon] ?? "pencil"} size="sm" color="inkMuted" />
      <View style={s.body}>
        <Text style={s.label}>{label}</Text>
        <TextInput
          {...rest}
          ref={ref}
          style={s.input}
          keyboardType={keyboardType}
          onChangeText={keyboardType === "numeric" ? onChangeText(setValue, 1000) : onChangeText}
          placeholderTextColor={colors.inkFaint}
        />
      </View>
    </View>
  );
});
ServiceInput.displayName = "ServiceInput";

const useStyles = makeStyles((colors) => ({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 64,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  error: { borderBottomColor: colors.danger },
  body: { flex: 1 },
  label: { fontFamily: fonts.sans, fontSize: 13, color: colors.inkMuted },
  input: { fontFamily: fonts.sans, fontSize: 16, color: colors.ink, paddingVertical: 2, marginTop: 2 },
}));

export default ServiceInput;
