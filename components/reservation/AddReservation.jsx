import { router, useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button, PhoneField, Screen, StepHeader, TextField } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { makeStyles } from "@/theme";
import useEmail from "../login/hooks/useEmail";
import usePhoneNumber from "../login/hooks/usePhoneNumber";

/** Nova rezervacija 1/3 (Admin09/10): client data. */
function AddReservation() {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const [reservationName, setReservationName] = useState("");
  const { email, emailError, handleEmailChange, emailInputRef } = useEmail();
  const { date } = useLocalSearchParams();
  const phoneNumberRef = useRef(null);
  const { phoneNumber, handlePhoneNumberChange, errorPhoneNumber } = usePhoneNumber();

  const submitHandler = () => {
    router.push({
      pathname: "/(add_reservation)/addServiceItem",
      params: { name: reservationName, email, phoneNumber, date },
    });
  };

  return (
    <Screen mode="keyboard">
      <View style={s.head}>
        <StepHeader
          step={1}
          total={3}
          stepLabel={localization.ADDRESERVATION.step(1, 3)}
          title={localization.USER.add}
        />
      </View>
      <ScrollView contentContainerStyle={s.form} keyboardShouldPersistTaps="handled">
        <TextField
          label={localization.USER.nameLabel}
          value={reservationName}
          onChangeText={setReservationName}
          placeholder={localization.USER.name}
          onSubmitEditing={() => emailInputRef.current?.focus()}
          returnKeyType="next"
        />
        <TextField
          label={localization.USER.email}
          value={email}
          onChangeText={handleEmailChange}
          placeholder={localization.EMAIL.placeholder}
          onSubmitEditing={() => phoneNumberRef.current?.focus()}
          keyboardType="email-address"
          autoCapitalize="none"
          ref={emailInputRef}
          error={emailError}
          returnKeyType="next"
        />
        <TextField
          label={localization.USER.phoneNumber}
          value={phoneNumber}
          onChangeText={handlePhoneNumberChange}
          placeholder={localization.BARBERS.phoneNumber}
          keyboardType="phone-pad"
          error={errorPhoneNumber}
          ref={phoneNumberRef}
        />
      </ScrollView>
      <View style={[s.foot, { paddingBottom: 16 + insets.bottom }]}>
        <Button
          title={localization.DATE.continue}
          onPress={submitHandler}
          disabled={errorPhoneNumber?.length > 0 || emailError?.length > 0 || reservationName?.length === 0}
        />
      </View>
    </Screen>
  );
}

const useStyles = makeStyles(() => ({
  head: { paddingHorizontal: 16, paddingTop: 8 },
  form: { padding: 16, gap: 12 },
  foot: { paddingHorizontal: 16, paddingTop: 8 },
}));

export default AddReservation;
