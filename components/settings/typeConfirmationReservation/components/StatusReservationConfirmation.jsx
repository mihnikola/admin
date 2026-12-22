import { useEffect } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SubHeader } from "@/components/admin";
import { Button, Icon, ListGroup, ListRow, Loader, MessageDialog, Radio, Screen } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fonts, makeStyles } from "@/theme";
import useStatusNotification from "../hooks/useStatusNotification";
import { apiName } from "@/lib/languages";

/** Odobravanje (Admin32): how reservations get approved. */
const StatusReservationConfirmation = () => {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const {
    notificationStatuses,
    changeStatusNotification,
    patchStatusNotification,
    isMessage,
    confirmHandler,
    isLoading,
    notificationData,
    error,
    message,
    getAllNotificationStatuses,
    getEmployerCheck,
    currentData,
  } = useStatusNotification();

  useEffect(() => {
    setTimeout(async () => {
      await getAllNotificationStatuses();
      await getEmployerCheck();
    }, 20);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Screen>
      <SubHeader title={localization.SETTINGS.NOTIFICATIONSTATUS.title} />
      {isLoading === "get" ? (
        <Loader />
      ) : (
        <ScrollView contentContainerStyle={s.content}>
          <Text style={s.lead}>{localization.SETTINGS.NOTIFICATIONSTATUS.capture}</Text>
          <ListGroup>
            {(notificationStatuses ?? []).map((item) => (
              <ListRow
                key={item._id}
                label={apiName(item.name, localization.code)}
                onPress={() => changeStatusNotification(item)}
                right={<Radio selected={item._id === notificationData?._id} />}
              />
            ))}
          </ListGroup>
        </ScrollView>
      )}
      <View style={[s.foot, { paddingBottom: 16 + insets.bottom }]}>
        <Button
          loading={isLoading === "patch"}
          disabled={currentData?._id === notificationData?._id}
          onPress={patchStatusNotification}
          title={localization.SETTINGS.NOTIFICATIONSTATUS.saveChanges}
        />
      </View>
      <MessageDialog
        isOpen={isMessage}
        onConfirm={confirmHandler}
        icon={<Icon name={error ? "close" : "check"} size={48} color={error ? "danger" : "success"} />}
        title={error || message}
        buttonText={localization.BUTTONS.ok}
      />
    </Screen>
  );
};

const useStyles = makeStyles((colors) => ({
  content: { paddingBottom: 24 },
  lead: { fontFamily: fonts.sans, fontSize: 15, color: colors.inkMuted, paddingHorizontal: 16, paddingBottom: 4 },
  foot: { paddingHorizontal: 16, paddingTop: 8 },
}));

export default StatusReservationConfirmation;
