import { useEffect, useState } from "react";
import { Platform, Text } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useLocalization } from "@/contexts/LocalizationContext";
import DatePickerModal from './DatePickerModal';
import { Icon, Pressable } from "@/components/ui";
import { usePickStyles } from "./TimeAbsentComponent";
import { language } from "@/lib/languages";
function DateAbsentComponent({
  setShowDate,
  date,
  showDate,
  onDateChange,
  placeholder,
}) {
  const s = usePickStyles();
  const { localization } = useLocalization();
  const locale = language(localization.code).intl;
  const [tempDate, setTempDate] = useState(date || new Date());

  const datePart = date ? new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date)) : "";


  useEffect(() => {
    if (showDate) {
      setTempDate(date || new Date());
    }
  }, [showDate]);

  const handleConfirmIOS = () => {
    const fakeEvent = { type: "set" };
    onDateChange(fakeEvent, tempDate);
    setShowDate(false);
    // onDateChange(null, tempDate);
    // setShowDate(false);
  };

  const handleChange = (event, selectedDate) => {
    if (Platform.OS === "android") {
      setShowDate(false);
      if (event.type === "set" && selectedDate) {
        onDateChange(event, selectedDate);
      }
    } else {
      if (selectedDate) {
        setTempDate(selectedDate);
      }
    }
  };

  return (
    <>
      <Pressable style={[s.pick, { flex: 1 }]} onPress={() => setShowDate(true)}>
        <Icon name="calendar" size="xs" color="inkMuted" />
        <Text style={[s.text, !datePart && s.ph]} numberOfLines={1}>
          {datePart || placeholder}
        </Text>
      </Pressable>

      {showDate && Platform.OS === "android" && (
        <DateTimePicker
          value={date || new Date()}
          mode="date"
          display="default"
          onChange={handleChange}
          minimumDate={new Date()}
        />
      )}
      {showDate && Platform.OS === "ios" && (
        <DatePickerModal tempDate={tempDate} handleConfirmIOS={handleConfirmIOS} handleChange={handleChange} setShowDate={setShowDate} showDate={showDate} />
      )}
    </>
  );
}

export default DateAbsentComponent;
