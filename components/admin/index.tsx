/**
 * Admin-only building blocks from the design (Admin.md): page header, section header,
 * next-client card, date tile, stat-free header bar for sub screens.
 * Pure presentation; screens pass data and handlers.
 */
import type { ReactNode } from "react";
import { type StyleProp, Text, View, type ViewStyle } from "react-native";

import { BackButton } from "@/components/ui/BackButton";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Pressable } from "@/components/ui/Pressable";
import { buttonText, displayText, fonts, makeStyles, radii, typeScale } from "@/theme";

/** `ds-pagehead`: muted sub line + big display title, optional right slot (avatar, button). */
export function PageHead({ title, sub, right }: { title: ReactNode; sub?: ReactNode; right?: ReactNode }) {
  const s = useStyles();
  return (
    <View style={s.pagehead}>
      <View style={s.fill}>
        {sub ? <Text style={s.sub}>{sub}</Text> : null}
        <Text style={s.h1}>{title}</Text>
      </View>
      {right}
    </View>
  );
}

/** Header of a pushed sub screen: back button + title (+ optional right action). */
export function SubHeader({
  title,
  onBack,
  right,
}: {
  title?: ReactNode;
  onBack?: () => void;
  right?: ReactNode;
}) {
  const s = useStyles();
  return (
    <View style={s.subHeader}>
      <BackButton onPress={onBack} />
      <Text style={s.subTitle} numberOfLines={1}>
        {title}
      </Text>
      <View style={s.subRight}>{right}</View>
    </View>
  );
}

/** `ds-sec`: uppercase muted title + optional underlined action on the right. */
export function SectionHead({
  title,
  action,
  onAction,
  style,
}: {
  title: ReactNode;
  action?: ReactNode;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const s = useStyles();
  return (
    <View style={[s.sec, style]}>
      <Text style={s.secTitle}>{title}</Text>
      {action && onAction ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={s.secAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

type NextClientCardProps = {
  label: ReactNode;
  /** Pill on the right of the label row (e.g. "Trenutno u toku"). */
  badge?: ReactNode;
  time: ReactNode;
  name: ReactNode;
  meta?: ReactNode;
  onPress?: () => void;
};

/** `ds-next`: primary-coloured card with the big start time and the client. */
export function NextClientCard({ label, badge, time, name, meta, onPress }: NextClientCardProps) {
  const s = useStyles();
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={s.next}>
      <View style={s.nextTop}>
        <Text style={s.nextLabel}>{label}</Text>
        {badge ? <Text style={s.nextBadge}>{badge}</Text> : null}
      </View>
      <View style={s.nextRow}>
        <Text style={s.nextTime}>{time}</Text>
        <View style={s.fill}>
          <Text style={s.nextWho} numberOfLines={1}>
            {name}
          </Text>
          {meta ? (
            <Text style={s.nextSvc} numberOfLines={2}>
              {meta}
            </Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

/** `ds-req__when`: month / day / time tile. */
export function DateTile({ month, day, time }: { month: ReactNode; day: ReactNode; time?: ReactNode }) {
  const s = useStyles();
  return (
    <View style={s.tile}>
      <Text style={s.tileMon}>{month}</Text>
      <Text style={s.tileDay}>{day}</Text>
      {time ? <Text style={s.tileTime}>{time}</Text> : null}
    </View>
  );
}

/** Small accent count pill (requests count etc.). */
export function CountPill({ count }: { count: number }) {
  const s = useStyles();
  if (!count) return null;
  return (
    <View style={s.pill}>
      <Text style={s.pillText}>{count > 99 ? "99+" : count}</Text>
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  fill: { flex: 1, minWidth: 0 },
  pagehead: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  sub: { ...typeScale.bodySm, color: colors.inkMuted, marginBottom: 2 },
  h1: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 28,
    lineHeight: 32,
    color: colors.ink,
    ...displayText(28),
  },
  subHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    minHeight: 52,
  },
  subTitle: { flex: 1, ...typeScale.title, fontSize: 18, color: colors.ink },
  subRight: { minWidth: 44, alignItems: "flex-end", paddingRight: 8 },
  sec: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 4,
  },
  secTitle: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    color: colors.inkMuted,
  },
  secAction: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 14,
    color: colors.ink,
    textDecorationLine: "underline",
  },
  next: {
    backgroundColor: colors.primary,
    borderRadius: radii.lg,
    padding: 16,
    gap: 12,
    marginHorizontal: 16,
    marginVertical: 6,
  },
  nextTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  nextLabel: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    letterSpacing: 0.7,
    textTransform: "uppercase",
    color: colors.onPrimary,
    opacity: 0.75,
  },
  nextBadge: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    color: colors.onPrimary,
    borderWidth: 1,
    borderColor: colors.onPrimary,
    borderRadius: radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
    overflow: "hidden",
  },
  nextRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  nextTime: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 40,
    lineHeight: 42,
    color: colors.onPrimary,
    fontVariant: ["tabular-nums"],
  },
  nextWho: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.onPrimary },
  nextSvc: { fontFamily: fonts.sans, fontSize: 13, color: colors.onPrimary, opacity: 0.8 },
  tile: {
    width: 56,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceSunken,
    paddingVertical: 6,
    alignItems: "center",
  },
  tileMon: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    color: colors.inkMuted,
  },
  tileDay: { fontFamily: fonts.displaySemiBold, fontSize: 24, lineHeight: 26, color: colors.ink },
  tileTime: { fontFamily: fonts.sansSemiBold, fontSize: 12, color: colors.ink, fontVariant: ["tabular-nums"] },
  pill: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    paddingHorizontal: 6,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  pillText: { fontFamily: fonts.sansSemiBold, fontSize: 12, color: colors.onPrimary, ...buttonText(12, 0) },
}));

/** `ds-notice`: muted info line in a sunken box. */
export function InlineNotice({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "danger" }) {
  const s = useNoticeStyles();
  return (
    <View style={[s.box, tone === "danger" && s.danger]}>
      <Icon name="info" size="sm" color={tone === "danger" ? "danger" : "inkMuted"} />
      <Text style={[s.text, tone === "danger" && s.dangerText]}>{children}</Text>
    </View>
  );
}

const useNoticeStyles = makeStyles((colors) => ({
  box: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceSunken,
  },
  danger: { backgroundColor: colors.dangerSoft },
  text: { flex: 1, fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.inkMuted },
  dangerText: { color: colors.danger },
}));

/** `ds-fab`: floating primary pill (icon + label), bottom right above the tab bar. */
export function Fab({ title, icon, onPress }: { title: ReactNode; icon: IconName; onPress: () => void }) {
  const s = useFabStyles();
  return (
    <Pressable onPress={onPress} style={s.fab} accessibilityRole="button">
      <Icon name={icon} size={22} color="onPrimary" />
      <Text style={s.text}>{title}</Text>
    </Pressable>
  );
}

const useFabStyles = makeStyles((colors) => ({
  fab: {
    position: "absolute",
    right: 16,
    bottom: 16,
    height: 56,
    paddingLeft: 16,
    paddingRight: 20,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  text: { fontFamily: fonts.sansSemiBold, fontSize: 15, color: colors.onPrimary, ...buttonText(15) },
}));
