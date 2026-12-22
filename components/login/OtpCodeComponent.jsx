import { useLocalization } from "@/contexts/LocalizationContext";
import {
  getOtpParamsStorage,
  removeOtpParamsStorage,
} from "@/helpers/verificationOtpParams";
import { View } from "react-native";
import useSubmitOtpCode from "./hooks/useSubmitOtpCode";
import { router } from "expo-router";
import OtpInput from "./OtpCodeInput";
import ResendOtpCodeTimer from "./ResendOtpCodeTimer";
import { useEffect, useState } from "react";

import { AppText, BackButton, Button, Icon, MessageDialog, Screen } from "@/components/ui";
import { makeStyles } from "@/theme";

/** OTP code (forgot password / verification): six boxes, resend timer, submit. */
const OtpCodeComponent = () => {
  const styles = useStyles();
  const [code, setCode] = useState(Array(6).fill(""));
  const [verifyData, setVerifyData] = useState(null);
  const { localization } = useLocalization();

  const getOtpParams = async () => {
    try {
      const result = await getOtpParamsStorage();
      setVerifyData(JSON.parse(result));
    } catch (error) {
      console.log("err", error);
    }
  };

  useEffect(() => {
    getOtpParams();
  }, []);

  const {
    checkOtpCodeValidation,
    checkOtpCodeVerification,
    message,
    setIsMessage,
    isMessage,
    error,
    isLoading,
    isVerified,
    checkverifyEmail,
    verificationOTPCodeResend,
    setError,
  } = useSubmitOtpCode();

  const handleVerify = async () => {
    const otp = code.join("");

    if (otp.length !== 6) {
      setIsMessage(true);
      setError(localization.OTP_CODE.validCode);
      return;
    }
    if (otp.length === 6) {
      if (
        verifyData?.email &&
        verifyData?.password &&
        verifyData?.confirmPassword
      ) {
        checkverifyEmail(verifyData?.email, otp);
      } else if (verifyData?.email && verifyData?.password) {
        checkOtpCodeVerification(verifyData?.email, verifyData?.password, otp);
      } else {
        checkOtpCodeValidation(verifyData?.email, otp);
      }
    } else {
      setIsMessage(true);
      setError(localization.OTP_CODE.validCode);
    }
  };

  const confirmHandler = async () => {
    setIsMessage(false);
    router.dismissAll();

    if (verifyData?.email && !verifyData?.password) {
      router.push({
        pathname: "/(z_auth)/changePassword",
        params: { data: verifyData?.email },
      });
    }
    if (isVerified && verifyData?.email && verifyData?.password) {
      await removeOtpParamsStorage();
      router.push("/(tabs)/(01_home)");
    }

    if (
      verifyData?.email &&
      verifyData?.password &&
      verifyData?.confirmPassword
    ) {
      await removeOtpParamsStorage();

      router.push("/(z_auth)/");
    }
  };

  const handleResendCodeHandler = () => {
    verificationOTPCodeResend(verifyData);
  };
  const confirmHandler2 = () => {
    setIsMessage(false);
  };

  if (verifyData) {
    return (
      <Screen mode="form">
        <BackButton style={styles.back} />

        <View style={styles.body}>
          <AppText variant="displayLg">{localization.OTP_CODE.mainTitle}</AppText>
          <AppText color="inkMuted" style={styles.lead}>
            {localization.OTP_CODE.subtitlePrimary} {verifyData?.email}. {localization.OTP_CODE.subtitleSecondary}
          </AppText>
          <OtpInput code={code} setCode={setCode} />
          <ResendOtpCodeTimer resendHandler={handleResendCodeHandler} />
        </View>
        <Button
          style={styles.submit}
          disabled={code.join("").length < 6}
          onPress={handleVerify}
          title={localization.SUBMIT.label}
          loading={isLoading}
        />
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
      </Screen>
    );
  }
  return null;
};

const useStyles = makeStyles(() => ({
  back: { alignSelf: "flex-start", marginTop: 16, marginBottom: 16 },
  body: { flex: 1 },
  lead: { marginTop: 8 },
  submit: { marginTop: 24, marginBottom: 32 },
}));

export default OtpCodeComponent;
