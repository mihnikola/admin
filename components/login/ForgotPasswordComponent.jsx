import { useLocalization } from "@/contexts/LocalizationContext";
import { AppText, BackButton, Button, Icon, MessageDialog, Screen, TextField } from "@/components/ui";
import { makeStyles } from "@/theme";
import { View } from "react-native";
import useEmail from "./hooks/useEmail";
import useEmailOtpCode from "./hooks/useEmailOtpCode";

/** Admin02 Zaboravljena lozinka: email → send code. */
const ForgotPasswordComponent = () => {
  const styles = useStyles();
  const { email, emailError, handleEmailChange } = useEmail();
  const { localization } = useLocalization();
  const { checkEmailValidation, error, setError, isLoading } = useEmailOtpCode();

  return (
    <Screen mode="form">
      <BackButton style={styles.back} />

      <View style={styles.body}>
        <AppText variant="displayLg">{localization.FORGOT_PASSWORD.title}</AppText>
        <AppText color="inkMuted" style={styles.subtitle}>
          {localization.FORGOT_PASSWORD.subtitle}
        </AppText>
        <TextField
          label={localization.EMAIL.label}
          value={email}
          onChangeText={handleEmailChange}
          placeholder={localization.EMAIL.placeholder}
          keyboardType="email-address"
          autoCapitalize="none"
          error={emailError}
          left={<Icon name="email" size="sm" color="inkMuted" />}
        />
      </View>

      <Button
        style={styles.submit}
        disabled={emailError.length > 0 && email.length > 0}
        onPress={() => checkEmailValidation(email)}
        loading={isLoading}
        title={localization.FORGOT_PASSWORD.submitBtn}
      />

      {Boolean(error) && (
        <MessageDialog
          isOpen={error?.length > 0}
          onClose={() => setError(null)}
          onConfirm={() => setError(null)}
          icon={<Icon name="close" size={32} />}
          title={error}
          buttonText={localization.OK.label}
        />
      )}
    </Screen>
  );
};

const useStyles = makeStyles(() => ({
  back: { alignSelf: "flex-start", marginTop: 16, marginBottom: 16 },
  body: { flex: 1 },
  subtitle: { marginTop: 8, marginBottom: 8 },
  submit: { marginTop: 24, marginBottom: 32 },
}));

export default ForgotPasswordComponent;
