import { router } from "expo-router";
import { Text, View } from "react-native";

import { EmptyState, Pressable, StatusBadge } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { convertTimeHandler } from "@/helpers";
import { fonts, makeStyles, radii, cardShadow } from "@/theme";
import { apiName } from "@/lib/languages";

/** Status of a calendar event → badge + agenda row look (same rules as before). */
const describe = (item, L) => {
  const now = new Date();
  const ended = now > new Date(item.endTime);
  const started = now > new Date(item.startTime);
  if (item.arrived === "missed") return { kind: "cancel", status: "cancelled", label: L.STATUS.missed };
  if (item.status === "rejected") return { kind: "cancel", status: "cancelled", label: L.STATUS.rejected };
  if (item.status === "pending")
    return started
      ? { kind: "done", status: "done", label: L.STATUS.expired }
      : { kind: "open", status: "pending", label: L.STATUS.pending };
  if (item.status === "approved")
    return ended
      ? { kind: "done", status: "done", label: L.STATUS.completed }
      : started
        ? { kind: "now", status: "confirmed", label: L.HOME.inProgress }
        : { kind: "open", status: "confirmed", label: L.STATUS.approved };
  return { kind: "open", status: "done", label: "" };
};

/** Agenda (Admin04): time column + card per reservation of the selected day. */
const EventTimelineList = ({ events, error, criteriaDate }) => {
  const s = useStyles();
  const { localization } = useLocalization();

  if (error) return <EmptyState icon="calendar" title={localization.EVENTS.noEvents} />;
  if (!events?.length) return <EmptyState icon="calendar" title={localization.EVENTS.notFound} />;

  const open = (item) =>
    router.push({
      pathname: "/(reservation_notification)/",
      params: {
        itemId: item?.id,
        user: item?.reservation?.user,
        note: item?.reservation?.note,
        arrived: item?.arrived,
        criteriaDate: criteriaDate?.dateString,
      },
    });

  return (
    <View style={s.agenda}>
      {events.map((item) => {
        const d = describe(item, localization);
        const service =
          (apiName(item?.name, localization.code)) +
          (item?.otherServices?.length > 0 ? " + " + localization.SERVICES.plus : "");
        return (
          <View key={item.id} style={s.row}>
            <Text style={[s.time, d.kind === "now" && s.timeNow]}>{convertTimeHandler(item.startTime)}</Text>
            <Pressable
              onPress={() => open(item)}
              style={[
                s.card,
                d.kind === "done" && s.cardDone,
                d.kind === "cancel" && s.cardCancel,
                d.kind === "now" && s.cardNow,
              ]}
            >
              <View style={s.body}>
                <Text style={[s.name, d.kind === "cancel" && s.nameCancel]} numberOfLines={1}>
                  {item?.reservation?.user || localization.HOME.unknownUser}
                </Text>
                <Text style={s.meta} numberOfLines={2}>
                  {service}
                </Text>
              </View>
              {d.label ? <StatusBadge status={d.status} label={d.label} /> : null}
            </Pressable>
          </View>
        );
      })}
    </View>
  );
};

const useStyles = makeStyles((colors) => ({
  agenda: { gap: 6, paddingHorizontal: 16 },
  row: { flexDirection: "row", gap: 12, alignItems: "stretch" },
  time: {
    width: 46,
    paddingTop: 12,
    textAlign: "right",
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    color: colors.inkMuted,
    fontVariant: ["tabular-nums"],
  },
  timeNow: { color: colors.accent },
  card: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    paddingVertical: 10,
    paddingHorizontal: 12,
    ...cardShadow(colors),
  },
  cardDone: { backgroundColor: colors.surfaceSunken, shadowOpacity: 0, elevation: 0 },
  cardCancel: {
    backgroundColor: colors.transparent,
    shadowOpacity: 0,
    elevation: 0,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colors.line,
  },
  cardNow: { borderWidth: 1.5, borderColor: colors.primary },
  body: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.sansSemiBold, fontSize: 15, lineHeight: 20, color: colors.ink },
  nameCancel: { textDecorationLine: "line-through", color: colors.inkMuted },
  meta: { fontFamily: fonts.sans, fontSize: 13, color: colors.inkMuted, marginTop: 2 },
}));

export default EventTimelineList;
