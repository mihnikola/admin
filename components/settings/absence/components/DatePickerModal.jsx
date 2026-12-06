import DateTimePicker from "@react-native-community/datetimepicker";

import { BottomSheet } from "@/components/admin";
import { Button } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useTheme } from "@/theme";

/** iOS date picker in a bottom sheet (Android uses the system dialog). */
const DatePickerModal = ({ setShowDate, showDate, handleChange, tempDate, handleConfirmIOS }) => {
  const { colors, scheme } = useTheme();
  const { localization } = useLocalization();
  return (
    <BottomSheet visible={showDate} onClose={() => setShowDate(false)}>
      <DateTimePicker
        value={tempDate}
        mode="date"
        display="spinner"
        onChange={handleChange}
        minimumDate={new Date()}
        textColor={colors.ink}
        themeVariant={scheme}
        style={{ width: "100%", height: 200 }}
      />
      <Button title={localization.BUTTONS.ok} onPress={handleConfirmIOS} />
    </BottomSheet>
  );
};

export default DatePickerModal;
