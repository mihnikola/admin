import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SectionHead } from "@/components/admin";
import { Button, Card, EmptyState, Icon, Loader, MessageDialog, Pressable, Screen, StepHeader } from "@/components/ui";
import { post } from "@/api/apiService";
import { useAppointment } from "@/contexts/AppointmentContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useServiceCategory } from "@/contexts/ServiceCategoryContext";
import { longDayLabel } from "@/lib/dates";
import { formatDuration, formatPrice } from "@/lib/format";
import { fonts, makeStyles, radii } from "@/theme";

/** Nova rezervacija 3/3 (Admin12): pick a time and create the reservation. */
function ConfirmReservation() {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const [isMessage, setIsMessage] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { getReservations, setCheckDates } = useAppointment();
  const [selectedItem, setSelectedItem] = useState(null);
  const { localization } = useLocalization();
  const { isLoading, timesData, fetchTimes, setIsLoading } = useServiceCategory();

  const {
    name,
    email,
    phoneNumber,
    date,
    servicePrice,
    serviceId,
    serviceDuration,
    serviceNameEn,
    serviceNameLocal,
  } = useLocalSearchParams();

  useEffect(() => {
    if (date && serviceId && serviceDuration) fetchTimes(date, serviceId, serviceDuration);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startOf = (item) => new Date(`${date}T${item.value}:00.000`);

  const closeError = () => {
    setIsMessage(false);
    setError(null);
    router.dismiss(1);
    router.back();
  };

  const closeSuccess = () => {
    setIsMessage(false);
    router.dismissAll();
    router.back();
  };

  const submitHandler = async () => {
    setIsLoading("post");
    const startDate = startOf(selectedItem);
    const endDate = new Date(startDate.getTime() + Number(serviceDuration) * 60 * 1000);
    const data = {
      name,
      email,
      phoneNumber,
      serviceId,
      servicePrice,
      startDate,
      endDate,
      description: "",
    };

    try {
      const response = await post(`admin/availabilities/${new Date()}/createUser`, { data });
      if (response.status === 206) {
        setIsMessage(true);
        setError(localization.USER.emailExists);
      }
      if (response.status === 201) {
        setIsMessage(true);
        setMessage(localization.APPOINTMENTS.approveReservation.createReservation);
        await getReservations(startDate.toISOString().split("T")[0]);
        setCheckDates((prev) => ({
          ...prev,
          [date]: { ...(prev?.[date] || {}), marked: true },
        }));
      }
    } catch (err) {
      setIsMessage(true);
      setError(String(err?.message ?? err));
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <Screen>
      <View style={s.head}>
        <StepHeader
          step={3}
          total={3}
          stepLabel={localization.ADDRESERVATION.step(3, 3)}
          title={localization.TIMES.add}
        />
      </View>
      <ScrollView contentContainerStyle={s.content}>
        <Card>
          <Text style={s.svc}>{localization.code === "sr" ? serviceNameLocal : serviceNameEn}</Text>
          <Text style={s.meta}>
            {formatDuration(Number(serviceDuration))} · {formatPrice(Number(servicePrice))}
          </Text>
          <View style={s.who}>
            <Icon name="person" size="xs" color="inkMuted" />
            <Text style={s.meta}>{name}</Text>
          </View>
        </Card>

        {date ? <SectionHead title={longDayLabel(`${date}T12:00:00`, localization.code)} /> : null}

        {isLoading === "times" ? (
          <Loader variant="inline" />
        ) : timesData?.length > 0 ? (
          <View style={s.slots}>
            {timesData.map((item) => {
              const on = selectedItem?.value === item.value;
              return (
                <Pressable key={item.value} onPress={() => setSelectedItem(item)} style={[s.slot, on && s.slotOn]}>
                  <Text style={[s.slotText, on && s.slotTextOn]}>{item.value}</Text>
                </Pressable>
              );
            })}
          </View>
        ) : (
          <EmptyState icon="clock" title={localization.USER.notFound} />
        )}
      </ScrollView>

      <View style={[s.foot, { paddingBottom: 16 + insets.bottom }]}>
        <Button
          title={localization.ADDRESERVATION.add}
          onPress={submitHandler}
          disabled={!selectedItem}
          loading={isLoading === "post"}
        />
      </View>

      <MessageDialog
        isOpen={isMessage}
        icon={<Icon name={error ? "close" : "check"} size={48} color={error ? "danger" : "success"} />}
        onConfirm={error ? closeError : closeSuccess}
        buttonText={localization.BUTTONS.ok}
        title={error || message}
      />
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  head: { paddingHorizontal: 16, paddingTop: 8 },
  content: { paddingVertical: 8, paddingBottom: 24 },
  svc: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.ink },
  meta: { fontFamily: fonts.sans, fontSize: 14, color: colors.inkMuted, marginTop: 2 },
  who: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 6 },
  slots: { flexDirection: "row", flexWrap: "wrap", gap: 8, paddingHorizontal: 16 },
  slot: {
    width: "22.5%",
    minHeight: 44,
    borderRadius: radii.sm,
    borderWidth: 1.5,
    borderColor: colors.lineStrong,
    alignItems: "center",
    justifyContent: "center",
  },
  slotOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  slotText: { fontFamily: fonts.sansSemiBold, fontSize: 15, color: colors.ink, fontVariant: ["tabular-nums"] },
  slotTextOn: { color: colors.onPrimary },
  foot: { paddingHorizontal: 16, paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.line },
}));

export default ConfirmReservation;
