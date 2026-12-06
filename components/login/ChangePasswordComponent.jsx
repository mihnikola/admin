import { useLocalization } from "@/contexts/LocalizationContext";
import { router, useLocalSearchParams } from "expo-router";
import { findNodeHandle, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppText, BackButton, Button, Icon, MessageDialog, PasswordField } from "@/components/ui";
import { makeStyles } from "@/theme";
import usePassword from "./hooks/usePassword";
import useConfirmPassword from "./hooks/useConfirmPassword";
import useChangePasswordHandler from "./hooks/useChangePasswordHandler";
import { removeOtpParamsStorage } from "@/helpers/verificationOtpParams";
import { useRef } from "react";

/** Change password (after OTP, or from the profile with the current password). */
const ChangePasswordComponent = () => {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { data, email, changeProfile } = useLocalSearchParams();

  const { localization } = useLocalization();
  const { password, passwordError, handlePasswordChange, passwordInputRef } =
    usePassword();
  const {
    password: passwordCurrent,
    passwordError: passworCurrentError,
    handlePasswordChange: handleCurrentPassword,
    passwordInputRef: passwordCurrentRef,
  } = usePassword();
  const {
    confirmPassword,
    handleConfirmPasswordChange,
    passwordConfirmInputRef,
  } = useConfirmPassword(password);

  const scrollRef = useRef();
  const {
    handlePatchUser,
    message,
    isMessage,
    setIsMessage,
    error,
    isLoading,
    changePasswordHandler,
  } = useChangePasswordHandler();

  const submitChanges = () => {
    if (changeProfile === "1") {
      changePasswordHandler(email, passwordCurrent, password, confirmPassword);
      return;
    }
    if (passwordError?.length === 0)
      handlePatchUser(data, password, confirmPassword);
  };

  const confirmHandler = async () => {
    setIsMessage(false);
    await removeOtpParamsStorage();
    // router.dismissAll();
    // router.replace("/(z_auth)/login");
    router.back();
  };
  const confirmHandler2 = () => {
    setIsMessage(false);
  };

  const focusNext = (fromRef, nextRef) => {
    const node = findNodeHandle(fromRef.current);
    if (node) scrollRef.current?.scrollResponderScrollNativeHandleToKeyboard(node, 80, true);
    nextRef.current?.focus();
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        ref={scrollRef}
        automaticallyAdjustKeyboardInsets
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 8 }]}
        keyboardShouldPersistTaps="handled"
      >
        <BackButton style={styles.back} />
        <AppText variant="displayLg" style={styles.title}>
          {localization.CHANGE_PASS.mainTitle}
        </AppText>

        {changeProfile === "1" && (
          <PasswordField
            ref={passwordCurrentRef}
            label={localization.PASSWORD.currentLabel}
            value={passwordCurrent}
            onChangeText={handleCurrentPassword}
            placeholder={localization.PASSWORD.placeholder}
            returnKeyType="next"
            onSubmitEditing={() => focusNext(passwordCurrentRef, passwordInputRef)}
          />
        )}
        <PasswordField
          ref={passwordInputRef}
          label={localization.PASSWORD.newLabel}
          value={password}
          onChangeText={handlePasswordChange}
          placeholder={localization.PASSWORD.placeholder}
          error={passwordError}
          returnKeyType="next"
          onSubmitEditing={() => focusNext(passwordInputRef, passwordConfirmInputRef)}
        />
        <PasswordField
          ref={passwordConfirmInputRef}
          label={localization.CONFIRM_PASSWORD.label}
          value={confirmPassword}
          onChangeText={handleConfirmPasswordChange}
          placeholder={localization.CONFIRM_PASSWORD.placeholder}
        />
      </ScrollView>

      <View style={[styles.foot, { paddingBottom: insets.bottom + 16 }]}>
        <Button
          loading={isLoading}
          title={localization.SUBMIT.label}
          disabled={password.length > 0 && passwordError.length > 0}
          onPress={submitChanges}
        />
      </View>

      {isMessage && (
        <MessageDialog
          isOpen={isMessage}
          onClose={!error ? confirmHandler : confirmHandler2}
          onConfirm={!error ? confirmHandler : confirmHandler2}
          icon={<Icon name={error ? "close" : "check"} size={32} />}
          title={error || message}
          buttonText={localization.OK.label}
        />
      )}
    </View>
  );
};

const useStyles = makeStyles((colors) => ({
  screen: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  back: { alignSelf: "flex-start", marginBottom: 16 },
  title: { marginBottom: 8 },
  foot: { paddingHorizontal: 16, paddingTop: 8 },
}));

export default ChangePasswordComponent;
