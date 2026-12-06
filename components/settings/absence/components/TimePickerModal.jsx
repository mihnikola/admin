import { useEffect, useRef, useState } from "react";
import WheelPicker from "@quidone/react-native-wheel-picker";
import { useLocalization } from "@/contexts/LocalizationContext";
import { BottomSheet } from "@/components/admin";
import { Button } from "@/components/ui";
import { fonts, makeStyles } from "@/theme";

const generateTimes = (startValue, endValue, step = 10) => {
  const times = [];
  if (!startValue || !endValue) return times;

  const toMinutes = (time) => {
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
  };

  const toTimeString = (minutes) => {
    const h = Math.floor(minutes / 60)
      .toString()
      .padStart(2, "0");
    const m = (minutes % 60).toString().padStart(2, "0");
    return `${h}:${m}`;
  };

  let current = toMinutes(startValue);
  const end = toMinutes(endValue);

  while (current <= end) {
    const time = toTimeString(current);

    times.push({
      label: time,
      value: time,
    });

    current += step; // npr. 10 minuta
  }

  return times;
};

const TimePickerModal = ({
  setVisible,
  visible,
  onCancel,
  onConfirm,
  startValue,
  endValue,
  value,
  interval,
  activeTab,
  title,
}) => {
  const selectedTimeRef = useRef(value); // Dodato da pamti u hodu

  const [selectedTime, setSelectedTime] = useState(value);
  const s = useStyles();
  const { localization } = useLocalization();
  const times = generateTimes(startValue, endValue, interval);
  // useEffect(() => {
  //   setSelectedTime(value);
  // }, [activeTab]);

  useEffect(() => {
    setSelectedTime(value);
    selectedTimeRef.current = value;
  }, [activeTab, value]);

  const onDone = () => {
    requestAnimationFrame(() => {
      setVisible(false);
      // Šaljemo vrednost iz ref-a koja je 100% sinhronizovana sa poslednjim pokretom
      onConfirm(selectedTimeRef.current);
    });
  };

  return (
    <BottomSheet visible={visible} onClose={onCancel} title={title}>
      <WheelPicker
        data={times}
        value={selectedTime}
        onValueChanged={({ item }) => {
          setSelectedTime(item.value);
          selectedTimeRef.current = item.value;
        }}
        itemTextStyle={s.itemText}
      />
      <Button title={localization.PLACES.confirmButton} onPress={onDone} />
      <Button variant="ghost" title={localization.PLACES.cancel} onPress={onCancel} />
    </BottomSheet>
  );
};

const useStyles = makeStyles((colors) => ({
  itemText: { fontFamily: fonts.sansSemiBold, fontSize: 22, color: colors.ink, fontVariant: ["tabular-nums"] },
}));

export default TimePickerModal;
