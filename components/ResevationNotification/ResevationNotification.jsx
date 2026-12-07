import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { InlineNotice, SubHeader } from "@/components/admin";
import {
  Avatar,
  Button,
  Card,
  ConfirmDialog,
  Icon,
  Loader,
  MessageDialog,
  Screen,
  Skeleton,
  SkeletonRow,
  StatusBadge,
} from "@/components/ui";
import { useAppointment } from "@/contexts/AppointmentContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { convertDateDetails, convertNowDateTimestamp } from "@/helpers";
import { formatDuration, formatPrice } from "@/lib/format";
import { displayText, fonts, makeStyles, radii } from "@/theme";
import { apiName } from "@/lib/languages";

/** Detalj rezervacije (Admin06/07). Actions and their conditions are unchanged. */
function ResevationNotificationScreen() {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const { itemId, note, criteriaDate, arrived } = useLocalSearchParams();

  const {
    reservationData,
    fetchReservationDetails,
    isLoading,
    error,
    message,
    isModalQuestion,
    setIsModalQuestion,
    setIsModal,
    isModal,
    changeStatusReservation,
    missedReservation,
  } = useAppointment();

  useEffect(() => {
    fetchReservationDetails(itemId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [actionValue, setActionValue] = useState(null);

  const confirmHandler = () => {
    setIsModal(false);
    router.back();
  };

  const submitAppointment = async () => {
    setIsModalQuestion(false);
    if (actionValue === "missed") {
      setTimeout(async () => {
        await missedReservation(itemId, criteriaDate);
      }, 800);
      return;
    }
    await changeStatusReservation(itemId, actionValue, criteriaDate);
  };

  const ask = (value) => {
    setIsModalQuestion(true);
    setActionValue(value);
  };

  const isPast = (value) => (value ? new Date() > new Date(value) : false);

  const phase = () => {
    if (!reservationData) return null;
    const now = convertNowDateTimestamp(new Date().toISOString());
    const start = convertNowDateTimestamp(reservationData?.startDate || null);
    const end = convertNowDateTimestamp(reservationData?.endDate || null);
    if (now >= start && now <= end) return "missed";
    if (now > end) return "completed";
    return "cancelled";
  };

  const data = reservationData;
  const status = data?.status;
  const p = phase();

  // badge for the header (status 0 approved, 1 rejected, 2 pending)
  const badge =
    status === 1
      ? { status: "cancelled", label: localization.STATUS.rejected }
      : status === 2
        ? isPast(data?.startDate)
          ? { status: "done", label: localization.STATUS.expired }
          : { status: "pending", label: localization.STATUS.pending }
        : arrived === "missed"
          ? { status: "cancelled", label: localization.STATUS.missed }
          : p === "completed"
            ? { status: "done", label: localization.STATUS.completed }
            : { status: "confirmed", label: localization.STATUS.approved };

  const name = (svc) => (apiName(svc?.name, localization.code));
  const services = data
    ? [data.service, ...(data.otherServices ?? []).map((o) => o?.service)].filter(Boolean)
    : [];
  const totalDuration = services.reduce((sum, svc) => sum + (Number(svc?.duration) || 0), 0);
  const totalPrice = services.reduce((sum, svc) => sum + (Number(svc?.price) || 0), 0);
  const clientNote = note || data?.description;

  const question =
    actionValue === "rejected"
      ? {
          title: localization.APPOINTMENTS.rejectReservation.rejectQuestion,
          yes: localization.APPOINTMENTS.rejectReservation.yesButton,
        }
      : actionValue === "approved"
        ? {
            title: localization.APPOINTMENTS.approveReservation.approveQuestion,
            yes: localization.APPOINTMENTS.approveReservation.yesButton,
          }
        : {
            title: localization.APPOINTMENTS.missedReservation.question,
            yes: localization.APPOINTMENTS.missedReservation.yesButton,
          };

  const notice =
    arrived === "missed"
      ? localization.STATUS.reservation
      : status === 1
        ? localization.APPOINTMENTS.rejectReservation.info
        : status === 0 && arrived === "arrived" && p === "completed"
          ? localization.APPOINTMENTS.completed
          : status === 2 && isPast(data?.startDate)
            ? localization.APPOINTMENTS.expired
            : null;

  const showCancel = status === 0 && p === "cancelled";
  const showMissed = status === 0 && arrived === "arrived" && p === "missed";
  const showApprove = status === 2 && !isPast(data?.startDate);

  return (
    <Screen>
      <SubHeader title={localization.APPOINTMENTS.detailTitle} />
      {isLoading && !data ? (
        <View>
          <View style={s.whenRow}>
            <View style={[s.fill, { gap: 8 }]}>
              <Skeleton width="50%" height={14} />
              <Skeleton width="60%" height={32} />
            </View>
            <Skeleton width={90} height={24} radius={999} />
          </View>
          <SkeletonRow lines={1} />
          <SkeletonRow leading="none" lines={3} />
        </View>
      ) : data ? (
        <>
          <ScrollView contentContainerStyle={s.content}>
            <View style={s.whenRow}>
              <View style={s.fill}>
                <Text style={s.whenDate}>{convertDateDetails(data.eventDate,localization)}</Text>
                <Text style={s.whenTime}>
                  {data.startDateTime} – {data.finishedTime}
                </Text>
              </View>
              <StatusBadge status={badge.status} label={badge.label} />
            </View>

            <Card style={s.person}>
              <Avatar uri={data.user?.image} name={data.user?.name} size="sm" />
              <View style={s.fill}>
                <Text style={s.personName}>{data.user?.name ?? localization.HOME.unknownUser}</Text>
              </View>
            </Card>

            <Card>
              {services.map((svc, i) => (
                <View key={svc?._id ?? i} style={[s.sumRow, s.svcRow]}>
                  {/* service photo (same thumb as the Usluge list); empty tile when it has none */}
                  {svc?.image ? <Image source={{ uri: svc.image }} style={s.svcThumb} /> : <View style={s.svcThumb} />}
                  <Text style={s.sumLabel}>{name(svc)}</Text>
                  <Text style={s.sumValue}>{formatPrice(svc?.price ?? 0)}</Text>
                </View>
              ))}
              <View style={[s.sumRow, s.sumMuted]}>
                <Text style={s.mutedText}>
                  {services.length > 1 ? localization.SERVICES.totalDuration : localization.DETAILS.duration}
                </Text>
                <Text style={s.mutedText}>{formatDuration(totalDuration)}</Text>
              </View>
              {services.length > 1 && (
                <View style={[s.sumRow, s.sumTotal]}>
                  <Text style={s.sumLabel}>{localization.SERVICES.totalPrice}</Text>
                  <Text style={s.sumValue}>{formatPrice(totalPrice)}</Text>
                </View>
              )}
            </Card>

            {(data.place?.address || clientNote) && (
              <Card>
                {data.place?.address ? (
                  <View style={s.field}>
                    <Icon name="locationDot" size="sm" color="inkMuted" />
                    <View style={s.fill}>
                      <Text style={s.fieldLabel}>{localization.HOME.locationBtn}</Text>
                      <Text style={s.fieldValue}>{data.place.address}</Text>
                    </View>
                  </View>
                ) : null}
                {clientNote ? (
                  <View style={s.field}>
                    <Icon name="document" size="sm" color="inkMuted" />
                    <View style={s.fill}>
                      <Text style={s.fieldLabel}>{localization.HOME.commentLabel}</Text>
                      <Text style={s.fieldValue}>{clientNote}</Text>
                    </View>
                  </View>
                ) : null}
              </Card>
            )}

            {notice ? <InlineNotice>{notice}</InlineNotice> : null}
          </ScrollView>

          {(showCancel || showMissed || showApprove) && (
            <View style={[s.foot, { paddingBottom: 16 + insets.bottom }]}>
              {showApprove && (
                <>
                  <Button
                    title={localization.APPOINTMENTS.approveReservation.approveButton}
                    onPress={() => ask("approved")}
                  />
                  <Button
                    variant="secondary"
                    title={localization.APPOINTMENTS.rejectReservation.rejectButton}
                    onPress={() => ask("rejected")}
                  />
                </>
              )}
              {showMissed && (
                <Button variant="secondary" title={localization.HOME.missed} onPress={() => ask("missed")} />
              )}
              {showCancel && (
                <Button
                  variant="danger"
                  title={localization.APPOINTMENTS.cancelBtn}
                  onPress={() => ask("rejected")}
                />
              )}
            </View>
          )}
        </>
      ) : null}

      <ConfirmDialog
        isOpen={isModalQuestion && !isLoading}
        onClose={() => setIsModalQuestion(false)}
        onConfirm={submitAppointment}
        title={question.title}
        confirmText={question.yes}
        cancelText={localization.APPOINTMENTS.approveReservation.noButton}
        destructive={actionValue !== "approved"}
      />

      <MessageDialog
        isOpen={isModal && !isModalQuestion && !isLoading}
        onConfirm={confirmHandler}
        icon={<Icon name={error ? "close" : "check"} size={48} color={error ? "danger" : "success"} />}
        title={error || message}
        buttonText={localization.BUTTONS.ok}
      />

      {isLoading && data ? <Loader variant="overlay" visible /> : null}
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  fill: { flex: 1, minWidth: 0 },
  content: { paddingBottom: 24, gap: 4 },
  whenRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 8,
  },
  whenDate: { fontFamily: fonts.sans, fontSize: 14, color: colors.inkMuted, textTransform: "capitalize" },
  whenTime: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 32,
    lineHeight: 36,
    color: colors.ink,
    fontVariant: ["tabular-nums"],
    ...displayText(32),
  },
  person: { flexDirection: "row", alignItems: "center", gap: 12 },
  personName: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.ink },
  sumRow: { flexDirection: "row", justifyContent: "space-between", gap: 12, paddingVertical: 4 },
  sumMuted: { marginTop: 4 },
  svcRow: { alignItems: "center" },
  svcThumb: { width: 44, height: 44, borderRadius: radii.md, backgroundColor: colors.surfaceSunken },
  sumTotal: { borderTopWidth: 1, borderTopColor: colors.line, marginTop: 8, paddingTop: 10 },
  sumLabel: { flex: 1, fontFamily: fonts.sansSemiBold, fontSize: 15, color: colors.ink },
  sumValue: { fontFamily: fonts.sansSemiBold, fontSize: 15, color: colors.ink },
  mutedText: { fontFamily: fonts.sans, fontSize: 14, color: colors.inkMuted },
  field: { flexDirection: "row", gap: 12, paddingVertical: 6, alignItems: "flex-start" },
  fieldLabel: { fontFamily: fonts.sans, fontSize: 13, color: colors.inkMuted },
  fieldValue: { fontFamily: fonts.sans, fontSize: 15, color: colors.ink, marginTop: 2 },
  foot: {
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.bg,
  },
}));

export default ResevationNotificationScreen;
