import DateTimePicker from "@react-native-community/datetimepicker";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { InfoRow, InlineNotice, SubHeader } from "@/components/admin";
import { Button, ConfirmDialog, Icon, ListGroup, MessageDialog, Screen } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { makeStyles, useTheme } from "@/theme";
import useBarbers from "../hooks/useBarbers";

/** Ukloni zaposlenog (Admin25): last working day + remove. Same checks as before. */
function BarberDelete() {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const [showToPicker, setShowToPicker] = useState(false);
  const [toTime, setToTime] = useState(new Date());
  const params = useLocalSearchParams();
  const { id } = params;
  const [responseDataFromServer, setResponseDataFromServer] = useState(0);

  const {
    removeBarber,
    isLoading,
    isMessage,
    setIsMessage,
    message,
    error,
    setError,
    checkReservationIfExists,
  } = useBarbers();
  const confirmErrorMessageHandler = () => {
    setError(null);
  };

  const removeBarberDEleteHandler = async () => {
    setResponseDataFromServer(0);
    await removeBarber();
  };
  const removeBarberHandler = async () => {
    const localeTimeDate = toTime.toLocaleDateString("en-GB", {
      timeZone: "Europe/Belgrade",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    const [day, month, year] = localeTimeDate.split("/");
    const resultDate = `${year}-${month}-${day}`;
    const putData = {
      id,
      firedDate: resultDate,
    };
    const result = await checkReservationIfExists(putData);
    setResponseDataFromServer(result);
  };
  const onChangeTo = (event, selectedDate) => {
    setShowToPicker(Platform.OS === "ios");
    if (selectedDate) {
      setToTime(selectedDate);
    }
  };
  const confirmMessageHandler = () => {
    router.dismissAll(2);
    router.push("/(tabs)/(03_settings)/barbers");
  };
  const cancelHandler = () => {
    setResponseDataFromServer(0);
  };
  const { colors, scheme } = useTheme();
  const dateLabel = toTime.toLocaleDateString("en-GB", {
    timeZone: "Europe/Belgrade",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <Screen>
      <SubHeader title={localization.SETTINGS.removeBarber} />
      <ScrollView contentContainerStyle={s.content}>
        <InlineNotice>
          {localization.SETTINGS.infoPrimary} {localization.SETTINGS.infoSecondary}
        </InlineNotice>
        <ListGroup>
          <InfoRow icon="calendar" label={localization.SETTINGS.dateLabel} value={dateLabel} onPress={() => setShowToPicker(true)} />
        </ListGroup>
        {showToPicker && (
          <DateTimePicker
            value={toTime}
            mode="date"
            display="spinner"
            timeZoneName="Europe/Belgrade"
            onChange={onChangeTo}
            textColor={colors.ink}
            themeVariant={scheme}
          />
        )}
      </ScrollView>
      <View style={[s.foot, { paddingBottom: 16 + insets.bottom }]}>
        <Button variant="danger" onPress={removeBarberHandler} loading={isLoading === "remove"} title={localization.BARBERS.removeBtn} />
      </View>
      <ConfirmDialog
        isOpen={responseDataFromServer !== 0}
        onClose={cancelHandler}
        onConfirm={removeBarberDEleteHandler}
        title={responseDataFromServer === 201 ? localization.BARBERS.deleteBarberQuestion : localization.BARBERS.question}
        confirmText={localization.PLACES.deleteBtn}
        cancelText={localization.PLACES.cancel}
        destructive
      />
      <MessageDialog
        isOpen={isMessage}
        icon={<Icon name="check" size={48} color="success" />}
        onConfirm={confirmMessageHandler}
        buttonText={localization.BUTTONS.ok}
        title={message}
      />
      <MessageDialog
        isOpen={error?.length > 0}
        icon={<Icon name="close" size={48} color="danger" />}
        onConfirm={confirmErrorMessageHandler}
        buttonText={localization.BUTTONS.ok}
        title={error}
      />
    </Screen>
  );
}

const useStyles = makeStyles(() => ({
  content: { paddingBottom: 24 },
  foot: { paddingHorizontal: 16, paddingTop: 8 },
}));

export default BarberDelete;
