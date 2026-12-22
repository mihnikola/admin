import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { InlineNotice, SubHeader } from "@/components/admin";
import { Button, Icon, ListGroup, Loader, MessageDialog, Screen } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fonts, makeStyles } from "@/theme";
import LimitComponent from "./LimitComponent";
import useManagerReservation from "./hooks/useManagerReservation";

const handleNumberInput =
  (setValue, maxLength = 4) =>
  (text) =>
    setValue(text.replace(/\D/g, "").slice(0, maxLength));

/** Ograničenja (Admin31): daily / weekly / monthly reservation limits. */
export default function ManagerReservation() {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const L = localization.SETTINGS.LIMIT;
  const {
    isLoading,
    submitHandler,
    refreshHandler,
    isMessage,
    lastResponse,
    getLimitation,
    dailyLimit,
    setDailyLimit,
    weeklyLimit,
    setWeeklyLimit,
    monthlyLimit,
    setMonthlyLimit,
    setError,
    error,
  } = useManagerReservation();

  return (
    <Screen mode="keyboard">
      <SubHeader title={L.title} />
      {isLoading === "get" ? (
        <Loader />
      ) : (
        <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
          <Text style={s.lead}>{L.subTitle}</Text>
          {/* saved values (the fields below hold the new ones) */}
          <InlineNotice>
            {`${L.info}\n`}
            {`${L.daily} ${getLimitation?.counterDaily ?? "–"}  ·  ${L.weekly} ${getLimitation?.counterWeekly ?? "–"}  ·  ${L.monthly} ${getLimitation?.counterMonthly ?? "–"}`}
          </InlineNotice>
          <ListGroup>
            <LimitComponent label={L.day} value={dailyLimit} setValue={setDailyLimit} onChangeValueLimit={handleNumberInput} />
            <LimitComponent label={L.week} value={weeklyLimit} setValue={setWeeklyLimit} onChangeValueLimit={handleNumberInput} />
            <LimitComponent label={L.month} value={monthlyLimit} setValue={setMonthlyLimit} onChangeValueLimit={handleNumberInput} />
          </ListGroup>
        </ScrollView>
      )}
      <View style={[s.foot, { paddingBottom: 16 + insets.bottom }]}>
        <Button loading={isLoading === "put"} onPress={submitHandler} title={L.submit} />
      </View>
      <MessageDialog
        isOpen={isMessage}
        buttonText={localization.BUTTONS.ok}
        icon={<Icon name="check" size={48} color="success" />}
        title={lastResponse}
        onConfirm={refreshHandler}
      />
      <MessageDialog
        isOpen={error?.length > 0}
        buttonText={localization.BUTTONS.ok}
        icon={<Icon name="close" size={48} color="danger" />}
        title={error}
        onConfirm={() => setError(null)}
      />
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  content: { paddingBottom: 24 },
  lead: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: colors.inkMuted, paddingHorizontal: 16, paddingBottom: 8 },
  foot: { paddingHorizontal: 16, paddingTop: 8 },
}));
