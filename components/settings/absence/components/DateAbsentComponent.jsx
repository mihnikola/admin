import { Text } from "react-native";

import { DateSheet } from "@/components/admin";
import { Icon, Pressable } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fullDateLabel } from "@/lib/dates";
import { usePickStyles } from "./TimeAbsentComponent";

/** Date field of an absence (Admin14): opens the design's month calendar sheet (iOS and Android). */
function DateAbsentComponent({ setShowDate, date, showDate, onDateChange, placeholder }) {
  const s = usePickStyles();
  const { localization } = useLocalization();
  const datePart = date ? fullDateLabel(date, localization.code) : "";

  return (
    <>
      <Pressable style={[s.pick, { flex: 1 }]} onPress={() => setShowDate(true)}>
        <Icon name="calendar" size="xs" color="inkMuted" />
        <Text style={[s.text, !datePart && s.ph]} numberOfLines={1}>
          {datePart || placeholder}
        </Text>
      </Pressable>
      <DateSheet
        visible={!!showDate}
        onClose={() => setShowDate(false)}
        value={date}
        minDate={new Date()}
        title={placeholder}
        onConfirm={(selected) => onDateChange({ type: "set" }, selected)}
      />
    </>
  );
}

export default DateAbsentComponent;
