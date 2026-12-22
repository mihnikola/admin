import { useAuth } from "@/contexts/AuthContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import BrandLogo from "@/components/layout/BrandLogo";
import { AppText, Button, Icon, MessageDialog, PasswordField, Pressable, TextField } from "@/components/ui";
import { makeStyles } from "@/theme";
import { router } from "expo-router";
import { useRef } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import useEmail from "./hooks/useEmail";
import usePassword from "./hooks/usePassword";

/** Admin01 Prijava: small brand mark, title, labelled fields, primary action at the bottom. */
export default function LoginScreen() {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const { loadingLogin, isMessage, setIsMessage, loginAdmin, error, success, confirmHandler } = useAuth();
  const { email, handleEmailChange, emailError } = useEmail();
  const { password, handlePasswordChange } = usePassword();
  const passwordInputRef = useRef(null);

  const handleLogin = () => loginAdmin(email, password);
  const cancelHandler = () => setIsMessage(false);
  const forgotPassHandler = () => router.push("/(z_auth)/forgotPass");

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 48, paddingBottom: insets.bottom + 24 }]}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <BrandLogo height={112} />
        <AppText variant="displayLg" style={styles.title}>
          {localization.LOGIN.title}
        </AppText>
        <AppText color="inkMuted">{localization.LOGIN.description}</AppText>
      </View>

      <TextField
        label={localization.EMAIL.label}
        value={email}
        onChangeText={handleEmailChange}
        placeholder={localization.EMAIL.placeholder}
        onSubmitEditing={() => passwordInputRef.current?.focus()}
        keyboardType="email-address"
        autoCapitalize="none"
        returnKeyType="next"
        error={emailError}
        left={<Icon name="email" size="sm" color="inkMuted" />}
      />
      <PasswordField
        ref={passwordInputRef}
        label={localization.PASSWORD.label}
        value={password}
        onChangeText={handlePasswordChange}
        placeholder={localization.PASSWORD.placeholder}
      />

      <Pressable onPress={forgotPassHandler} hitSlop={8} style={styles.forgot}>
        <AppText variant="bodySm" bold style={styles.link}>
          {localization.LOGIN.forgot}
        </AppText>
      </Pressable>

      <View style={styles.foot}>
        <Button loading={loadingLogin === "login"} onPress={handleLogin} title={localization.LOGIN.submitBtn} />
      </View>

      {isMessage && (
        <MessageDialog
          isOpen={isMessage}
          onClose={!error ? confirmHandler : cancelHandler}
          onConfirm={!error ? confirmHandler : cancelHandler}
          icon={<Icon name={error ? "close" : "check"} size={32} />}
          title={error || success}
          buttonText="OK"
        />
      )}
    </ScrollView>
  );
}

const useStyles = makeStyles((colors) => ({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { flexGrow: 1, paddingHorizontal: 16 },
  header: { gap: 8, marginBottom: 24 },
  title: { marginTop: 16 },
  forgot: { alignSelf: "flex-end", marginTop: 12 },
  link: { textDecorationLine: "underline" },
  // design: primary action at the bottom, reachable with the thumb
  foot: { flex: 1, justifyContent: "flex-end", marginTop: 32 },
}));
