import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";

import { InfoRow, StatTiles, SubHeader } from "@/components/admin";
import { Avatar, Button, ConfirmDialog, Icon, ListGroup, Loader, MessageDialog, Screen } from "@/components/ui";
import useChangeUser from "@/components/clients/hooks/useChangeUser";
import { useLocalization } from "@/contexts/LocalizationContext";
import { formatPrice } from "@/lib/format";
import { fonts, makeStyles } from "@/theme";

/** Profil klijenta (Admin17): stats, contact, call, block. */
const ClientReservation = () => {
  const s = useStyles();
  const { localization } = useLocalization();
  const { name, color, skippedCount, completedCount, totalRevenue, image, phoneNumber, email, id } =
    useLocalSearchParams();

  const { isMessage, message, setIsMessage, makePhoneCall, isLoading, setDialog, dialog, deleteClient } =
    useChangeUser(color);

  const refreshHandler = () => {
    setIsMessage(false);
    router.back();
  };

  const preDeleteClient = (clientId) => {
    setDialog(false);
    setTimeout(async () => {
      await deleteClient(clientId);
    }, 800);
  };

  return (
    <Screen>
      <SubHeader title={localization.CLIENTS.clientTitle} />
      <ScrollView contentContainerStyle={s.content}>
        <View style={s.profile}>
          <Avatar uri={image || undefined} name={name} size="md" />
          <Text style={s.name}>{name}</Text>
        </View>

        <StatTiles
          items={[
            { value: completedCount || 0, label: localization.CLIENTS.finishedShort },
            { value: skippedCount || 0, label: localization.CLIENTS.missedShort },
            { value: formatPrice(Number(totalRevenue) || 0).replace(/\s*RSD$/, ""), label: localization.CLIENTS.totalShort },
          ]}
        />

        <ListGroup>
          <InfoRow
            icon="phone"
            label={localization.CLIENTS.phoneLabel}
            value={phoneNumber}
            placeholder={localization.CLIENTS.notAvailable}
          />
          <InfoRow icon="email" label="Email" value={email} placeholder={localization.CLIENTS.notAvailable} />
        </ListGroup>

        <View style={s.actions}>
          {phoneNumber ? (
            <View style={s.fill}>
              <Button size="sm" title={localization.CLIENTS.contact} onPress={() => makePhoneCall(phoneNumber)} />
            </View>
          ) : null}
          <View style={s.fill}>
            <Button size="sm" variant="secondary" title={localization.CLIENTS.block} onPress={() => setDialog(true)} />
          </View>
        </View>
      </ScrollView>

      <ConfirmDialog
        isOpen={dialog}
        onClose={() => setDialog(false)}
        onConfirm={() => preDeleteClient(id)}
        title={localization.CLIENTS.question}
        confirmText={localization.CLIENTS.block}
        cancelText={localization.CLIENTS.cancel}
        destructive
      />
      <MessageDialog
        isOpen={isMessage}
        icon={<Icon name="check" size={48} color="success" />}
        onConfirm={refreshHandler}
        buttonText={localization.BUTTONS.ok}
        title={message}
      />
      {isLoading === "delete" ? <Loader variant="overlay" visible /> : null}
    </Screen>
  );
};

const useStyles = makeStyles((colors) => ({
  content: { paddingBottom: 24 },
  fill: { flex: 1 },
  profile: { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 16, paddingVertical: 12 },
  name: { flex: 1, fontFamily: fonts.sansSemiBold, fontSize: 20, color: colors.ink },
  actions: { flexDirection: "row", gap: 8, paddingHorizontal: 16, marginTop: 12 },
}));

export default ClientReservation;
