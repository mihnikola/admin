import { useEffect, useState } from "react";
import { Platform, View } from "react-native";

import { ChoiceSheet, InfoRow, SectionHead } from "@/components/admin";
import { Button, ConfirmDialog, Icon, ListGroup, MessageDialog, Skeleton } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { makeStyles } from "@/theme";
import TimePickerModal from "../../absence/components/TimePickerModal";

/** Working hours + slot interval + location actions (Admin27 / DangerZone). Logic unchanged. */
export default function TimeSettingsScreen({
  checkReservation,
  isLoading,
  deactivate,
  deleteLocation,
  activateLocation,
  minutes,
  workHours,
  active,
  id,
  submitEverything,
  streetName,
  data,
  city,
}) {
  const s = useStyles();
  const { localization } = useLocalization();
  const [showSlots, setShowSlots] = useState(false);

  const options = [
    { label: `10 ${localization.SETTINGS.WORKHOURS.minutes}`, value: 10 },
    { label: `15  ${localization.SETTINGS.WORKHOURS.minutes}`, value: 15 },
    { label: `20  ${localization.SETTINGS.WORKHOURS.minutes}`, value: 20 },
    { label: `30  ${localization.SETTINGS.WORKHOURS.minutes}`, value: 30 },
    { label: `40  ${localization.SETTINGS.WORKHOURS.minutes}`, value: 40 },
    { label: `45  ${localization.SETTINGS.WORKHOURS.minutes}`, value: 45 },
    { label: `50  ${localization.SETTINGS.WORKHOURS.minutes}`, value: 50 },
    { label: `60  ${localization.SETTINGS.WORKHOURS.minutes}`, value: 60 },
  ];

  const [selected, setSelected] = useState(10);
  const [isRemove, setIsRemove] = useState(false);
  const [isDeactivate, setIsDeactivate] = useState(false);
  const [toTime, setToTime] = useState(workHours?.end);
  const [fromTime, setFromTime] = useState(workHours?.start);
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [isUndo, setIsUndo] = useState(false);
  const [disabledBtn, setDisabledBtn] = useState(false);
  const [error, setError] = useState(null);
  const [responseDataFromServer, setResponseDataFromServer] = useState(0);

  const removeHandler = async () => {
    setIsRemove(true);
    const response = await checkReservation(id);

    setResponseDataFromServer(response);
  };
  const deactiveHandler = async () => {
    setIsDeactivate(true);

    const response = await checkReservation(id);
    setResponseDataFromServer(response);
  };
  const removeCancelHandler = () => {
    setIsRemove(false);
  };
  const removeConfirmHandler = async (id) => {
    setIsRemove(false);
    await deleteLocation(id);
  };

  const undoHandler = () => {
    setIsUndo(true);
  };
  const undoCancelHandler = () => {
    setIsUndo(false);
  };
  const undoConfirmlHandler = async (id) => {
    setIsUndo(false);
    await activateLocation(id);
  };

  const deactivateCancelHandler = () => {
    setIsDeactivate(false);
  };
  const deactivateConfirmHandler = async (id) => {
    setIsDeactivate(false);
    await deactivate(id);
  };
  const checkValidationAddress = (x) => {
    if (!x || typeof x !== "string") return "";

    if (!x.includes(",")) return x;

    return x.split(",")[0];
  };
  const verificationData = () => {
    if (
      checkValidationAddress(data?.address) ==
      checkValidationAddress(streetName) &&
      data.workingHours.start == fromTime &&
      data.workingHours.end == toTime &&
      data.slotDuration == selected
    ) {
      setDisabledBtn(true);
    } else {
      setDisabledBtn(false);
    }
  };

  const onChangeFrom = (selectedDate) => {
    setShowFromPicker(Platform.OS === "ios");
    setFromTime(selectedDate);
  };

  const onChangeTo = (selectedDate) => {
    setShowToPicker(Platform.OS === "ios");
    setToTime(selectedDate);
  };

  const isValidTimeRange = (startTime, endTime) => {
    if (!startTime || !endTime) return false;
    const [startH, startM] = startTime.split(":").map(Number);
    const [endH, endM] = endTime.split(":").map(Number);

    const startTotal = startH * 60 + startM;
    const endTotal = endH * 60 + endM;

    if (startTotal >= endTotal) {
      return false;
    }

    return true;
  };

  const submitHandler = () => {
    if (isValidTimeRange(fromTime, toTime)) {
      const dataData = {
        open: fromTime,
        close: toTime,
        minutes: selected,
      };
      submitEverything(dataData);
    } else {
      setError(localization.SETTINGS.ABSENTHOURS.error);
    }
  };
  useEffect(() => {
    if (minutes) {
      setSelected(minutes);
    }
  }, [minutes]);

  useEffect(() => {
    verificationData();
  }, [selected, fromTime, toTime, streetName]);

  if (isLoading === "get") {
    return (
      <View style={{ padding: 16, gap: 12 }}>
        <Skeleton height={120} radius={16} />
      </View>
    );
  }

  const W = localization.SETTINGS.WORKHOURS;
  const slotOptions = options.map((o) => ({ ...o, _id: String(o.value) }));
  const slotLabel = options.find((o) => o.value === selected)?.label ?? W.gap;

  return (
    <View>
      <SectionHead title={W.capture} />
      <ListGroup>
        <InfoRow icon="clock" label={W.from} value={fromTime} placeholder={W.startTimePlaceHolder} onPress={() => setShowFromPicker(true)} />
        <InfoRow icon="clock" label={W.to} value={toTime} placeholder={W.endTimePlaceHolder} onPress={() => setShowToPicker(true)} />
        <InfoRow icon="sliders" label={W.subCapture} value={slotLabel} onPress={() => setShowSlots(true)} />
      </ListGroup>

      <View style={s.actions}>
        <Button loading={isLoading === "addEdit"} disabled={disabledBtn} onPress={submitHandler} title={W.submit} />
      </View>

      {id ? (
        <View style={s.danger}>
          {active === 1 && (
            <Button variant="secondary" onPress={deactiveHandler} loading={isLoading === "deactivate"} title={localization.PLACES.deactivateBtn} />
          )}
          {active === 0 && (
            <Button variant="secondary" onPress={undoHandler} loading={isLoading === "activate"} title={localization.PLACES.undo} />
          )}
          <Button variant="danger" onPress={removeHandler} loading={isLoading === "remove"} title={localization.PLACES.deleteBtn} />
        </View>
      ) : null}

      <TimePickerModal
        visible={showFromPicker}
        value={workHours?.start}
        startValue="00:00"
        endValue="23:50"
        interval={30}
        setVisible={setShowFromPicker}
        onCancel={() => setShowFromPicker(false)}
        onConfirm={onChangeFrom}
        title={localization.PLACES.startWork}
      />
      <TimePickerModal
        visible={showToPicker}
        value={workHours?.end}
        startValue="00:00"
        endValue="23:50"
        interval={30}
        setVisible={setShowToPicker}
        onCancel={() => setShowToPicker(false)}
        onConfirm={onChangeTo}
        title={localization.PLACES.endWork}
      />
      <ChoiceSheet
        visible={showSlots}
        onClose={() => setShowSlots(false)}
        title={W.subCapture}
        items={slotOptions}
        selectedId={String(selected)}
        getLabel={(o) => o.label}
        onSelect={(o) => setSelected(o.value)}
        okText={localization.BUTTONS.ok}
      />
      <ConfirmDialog
        isOpen={isRemove && responseDataFromServer !== 0}
        onClose={removeCancelHandler}
        onConfirm={() => removeConfirmHandler(id)}
        title={responseDataFromServer === 200 ? localization.PLACES.deleteQuestion : localization.PLACES.deleteReservationQuestion}
        confirmText={localization.PLACES.deleteBtn}
        cancelText={localization.PLACES.cancel}
        destructive
      />
      <ConfirmDialog
        isOpen={isDeactivate && responseDataFromServer !== 0}
        onClose={deactivateCancelHandler}
        onConfirm={() => deactivateConfirmHandler(id)}
        title={responseDataFromServer === 200 ? localization.PLACES.deactivateQuestion : localization.PLACES.deactivateReservationQuestion}
        confirmText={localization.PLACES.deactivateBtn}
        cancelText={localization.PLACES.cancel}
        destructive
      />
      <ConfirmDialog
        isOpen={isUndo}
        onClose={undoCancelHandler}
        onConfirm={() => undoConfirmlHandler(id)}
        title={localization.PLACES.questionActivate}
        confirmText={localization.PLACES.undo}
        cancelText={localization.PLACES.cancel}
      />
      <MessageDialog
        isOpen={error?.length > 0}
        onConfirm={() => setError(null)}
        icon={<Icon name="close" size={48} color="danger" />}
        title={error}
        buttonText={localization.BUTTONS.ok}
      />
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  actions: { paddingHorizontal: 16, marginTop: 16 },
  danger: {
    marginHorizontal: 16,
    marginTop: 24,
    paddingTop: 16,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
}));
