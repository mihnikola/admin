import { forwardRef } from "react";
import { Text, TextInput, View } from "react-native";

import { Icon } from "@/components/ui";
import { fonts, makeStyles, useTheme } from "@/theme";

const ICONS = { user: "person", at: "email", phone: "phone", lock: "eye" };

/** Staff form row with input (`ds-fr`); phone rows get the +381 prefix. */
const BarbersInput = forwardRef((props, ref) => {
  const s = useStyles();
  const { colors } = useTheme();
  const { icon, label, error, dataDetectorTypes, ...rest } = props;
  return (
    <View style={[s.row, error && s.error]}>
      <Icon name={ICONS[icon] ?? "pencil"} size="sm" color="inkMuted" />
      <View style={s.body}>
        <Text style={s.label}>{label}</Text>
        <View style={s.line}>
          {dataDetectorTypes ? <Text style={s.prefix}>+381</Text> : null}
          <TextInput {...rest} ref={ref} style={s.input} placeholderTextColor={colors.inkFaint} />
        </View>
        {error ? <Text style={s.errorText}>{error}</Text> : null}
      </View>
    </View>
  );
});
BarbersInput.displayName = "BarbersInput";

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
  line: { flexDirection: "row", alignItems: "center", gap: 6 },
  prefix: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.inkMuted },
  input: { flex: 1, fontFamily: fonts.sans, fontSize: 16, color: colors.ink, paddingVertical: 2, marginTop: 2 },
  errorText: { fontFamily: fonts.sans, fontSize: 12, color: colors.danger, marginTop: 2 },
}));

export default BarbersInput;
