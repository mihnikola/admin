import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SectionHead, SubHeader } from "@/components/admin";
import { Button, ConfirmDialog, EmptyState, Icon, MessageDialog, Screen, Skeleton, TextArea } from "@/components/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fonts, makeStyles } from "@/theme";
import { language } from "@/lib/languages";
import useAbsentHours from "../hooks/useAbsentHours";
import DateAbsentComponent from "./DateAbsentComponent";
import TimeAbsentComponent from "./TimeAbsentComponent";
import TimePickerModal from "./TimePickerModal";

/** Novo odsustvo (Admin14/15): from / to date + time, note. Same validation and request as before. */
const AbsentHourManagement = () => {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const {
    createAbsentHours,
    setIsMessage,
    isMessage,
    message,
    error,
    setError,
    isLoading,
    getEmployer,
    workHours,
  } = useAbsentHours();
  const [activeTab] = useState("upcoming");

  const [commentDate, setCommentDate] = useState("");
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  const [dateFrom, setDateFrom] = useState(new Date());
  const [showFromDate, setShowFromDate] = useState(false);
  const [isConfirmation, setIsConfirmation] = useState(false);

  const [dateTo, setDateTo] = useState(new Date());
  const [showToDate, setShowToDate] = useState(false);
  const [fromTime, setFromTime] = useState("");
  const [toTime, setToTime] = useState("");
  const [confirmationText, setConfirmationText] = useState("");

  const { localization } = useLocalization();
  const { isToken } = useAuth();

  useEffect(() => {
    if (isToken) getEmployer(isToken);
  }, [isToken]);

  useEffect(() => {
    if (workHours) {
      setFromTime(workHours?.start || "");
      setToTime(workHours?.end || "");
    }
  }, [workHours]);

  useEffect(() => {
    if (dateFrom > dateTo) {
      setDateTo(dateFrom);
    }
  }, [dateFrom]);

  const onDateFromChange = (event, selectedDate) => {
    setShowFromDate(false);

    if (event.type === "set" && selectedDate) {
      setDateFrom(selectedDate);
    }
  };

  const onDateToChange = (event, selectedDate) => {
    setShowToDate(false);

    if (event.type === "set" && selectedDate) {
      setDateTo(selectedDate);
    }
  };

  const isValidDateRange = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (start.getTime() === end.getTime()) {
      return false;
    }
    if (start > end) {
      return false;
    }
    return true;
  };

  const submitChanges = () => {
    setIsConfirmation(false);

    const dateFromValue = new Date(dateFrom);
    const dateToValue = new Date(dateTo);
    const [startHours, startMinutes] = fromTime.split(":").map(Number);
    dateFromValue.setHours(startHours, startMinutes, 0, 0);

    const [endHours, endMinutes] = toTime.split(":").map(Number);
    dateToValue.setHours(endHours, endMinutes, 0, 0);
    if (isValidDateRange(dateFromValue, dateToValue)) {
      createAbsentHours(dateFromValue, dateToValue, commentDate, isToken);
    } else {
      setError(localization.SETTINGS.ABSENTHOURS.error);
    }
  };

  const verificationData = () => {
    const dateFromValue = new Date(dateFrom);
    const dateToValue = new Date(dateTo);

    const [startHours, startMinutes] = fromTime.split(":").map(Number);
    dateFromValue.setHours(startHours, startMinutes, 0, 0);
    const fromValue = formatTimeData(dateFromValue);

    const [endHours, endMinutes] = toTime.split(":").map(Number);
    dateToValue.setHours(endHours, endMinutes, 0, 0);
    const toValue = formatTimeData(dateToValue);


    // compare the instants, not the formatted strings ("10. dec" < "9. dec" as text)
    if (dateToValue.getTime() <= dateFromValue.getTime()) {
      // Ovde prikazuješ poruku korisniku
      setError(localization.SETTINGS.ABSENTHOURS.error);

      return; // Prekidamo dalje izvršavanje
    }
    if (fromValue && toValue) {
      const confirmationEn =
        `The following time off period will be recorded:\n` +
        `From: ${fromValue}\n` +
        `To: ${toValue}\n`;

      const confirmationSr =
        `Odsustvo će biti evidentirano za: \n` +
        `Od: ${fromValue}\n` +
        `Do: ${toValue}\n`;

      setIsConfirmation(true);
      const A = localization.SETTINGS.ABSENTHOURS;
      setConfirmationText(
        localization.code === "sr"
          ? confirmationSr
          : localization.code === "en"
            ? confirmationEn
            : `${A.capture}
${A.from} ${fromValue}
${A.to} ${toValue}
`,
      );
    }
  };

  const confirmHandler = () => {
    setIsMessage(false);
    router.back();
  };
  const cancelErrorHandler = () => {
    setError(null);
  };

  const getTimeFromHandler = (fromTimeData) => {
    setFromTime(fromTimeData);
  };
  const getTimeToHandler = (toTimeData) => {
    setToTime(toTimeData);
  };
  const cancelHandler = () => {
    setIsMessage(false);
  };

  const formatTimeData = (data) => {
    if (data instanceof Date) {
      const datePart = new Intl.DateTimeFormat(localization.code, {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(data);

      const timePart = new Intl.DateTimeFormat(localization.code, {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(data);

      const connector = language(localization.code).at;

      return `${datePart} ${connector} ${timePart}`;
    }
  };


  const A = localization.SETTINGS.ABSENTHOURS;

  return (
    <Screen mode="keyboard">
      <SubHeader title={A.capture} />
      {isLoading === "get" ? (
        <View style={s.skel}>
          <Skeleton height={44} radius={8} />
          <Skeleton height={44} radius={8} />
          <Skeleton height={100} radius={12} />
        </View>
      ) : !workHours ? (
        <EmptyState icon="clock" title={localization.PLACES.workHoursNotFound} />
      ) : (
        <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
          <SectionHead title={A.from.replace(":", "")} />
          <View style={s.pickRow}>
            <DateAbsentComponent
              onDateChange={onDateFromChange}
              setShowDate={setShowFromDate}
              showDate={showFromDate}
              date={dateFrom}
              placeholder={A.startDatePlaceHolder}
            />
            <TimeAbsentComponent
              setShowFromPicker={setShowFromPicker}
              time={fromTime}
              placeholder={localization.SETTINGS.WORKHOURS.startTimePlaceHolder}
            />
          </View>
          <SectionHead title={A.to.replace(":", "")} />
          <View style={s.pickRow}>
            <DateAbsentComponent
              onDateChange={onDateToChange}
              setShowDate={setShowToDate}
              showDate={showToDate}
              date={dateTo}
              placeholder={A.endDatePlaceHolder}
            />
            <TimeAbsentComponent
              setShowFromPicker={setShowToPicker}
              time={toTime}
              placeholder={localization.SETTINGS.WORKHOURS.endTimePlaceHolder}
            />
          </View>
          <View style={s.note}>
            <TextArea value={commentDate} onChangeText={setCommentDate} placeholder={A.comment} />
          </View>
        </ScrollView>
      )}
      {workHours ? (
        <View style={[s.foot, { paddingBottom: 16 + insets.bottom }]}>
          <Button onPress={verificationData} loading={isLoading === "post"} title={A.submit} />
        </View>
      ) : null}

      <MessageDialog
        isOpen={isMessage}
        onConfirm={!error ? confirmHandler : cancelHandler}
        icon={<Icon name={error ? "close" : "check"} size={48} color={error ? "danger" : "success"} />}
        title={error || message}
        buttonText={localization.BUTTONS.ok}
      />
      <ConfirmDialog
        isOpen={isConfirmation}
        onClose={() => setIsConfirmation(false)}
        onConfirm={submitChanges}
        title={A.capture}
        text={confirmationText}
        confirmText={localization.BUTTONS.ok}
        cancelText={localization.CLIENTS.cancel}
      />
      <MessageDialog
        isOpen={!isMessage && error?.length > 0}
        icon={<Icon name="close" size={48} color="danger" />}
        onConfirm={cancelErrorHandler}
        buttonText={localization.BUTTONS.ok}
        title={error}
      />
      {/* only with working hours (the old screen returned early without them) */}
      {workHours ? (
        <>
          <TimePickerModal
            visible={showFromPicker}
            value={workHours?.start}
            startValue={workHours?.start}
            endValue={workHours?.end}
            interval={5}
            setVisible={setShowFromPicker}
            onCancel={() => setShowFromPicker(false)}
            onConfirm={getTimeFromHandler}
            activeTab={activeTab}
            title={A.from.replace(":", "")}
          />
          <TimePickerModal
            visible={showToPicker}
            value={workHours?.end}
            startValue={workHours?.start}
            endValue={workHours?.end}
            interval={5}
            setVisible={setShowToPicker}
            onCancel={() => setShowToPicker(false)}
            onConfirm={getTimeToHandler}
            activeTab={activeTab}
            title={A.to.replace(":", "")}
          />
        </>
      ) : null}
    </Screen>
  );
};

const useStyles = makeStyles(() => ({
  content: { paddingBottom: 24 },
  skel: { padding: 16, gap: 12 },
  pickRow: { flexDirection: "row", gap: 8, paddingHorizontal: 16 },
  note: { paddingHorizontal: 16, marginTop: 16 },
  foot: { paddingHorizontal: 16, paddingTop: 8 },
}));

export default AbsentHourManagement;
