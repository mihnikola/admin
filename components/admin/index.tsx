/**
 * Admin-only building blocks from the design (Admin.md): page header, section header,
 * next-client card, date tile, stat-free header bar for sub screens.
 * Pure presentation; screens pass data and handlers.
 */
import { type ReactNode, useEffect, useState } from "react";
import { Animated, Dimensions, Easing, Modal, ScrollView, type StyleProp, Text, View, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BACKDROP_FADE_MS, Backdrop } from "@/components/ui/Backdrop";
import { BackButton } from "@/components/ui/BackButton";
import { Button } from "@/components/ui/Button";
import { ListGroup, ListRow } from "@/components/ui/ListRow";
import { Radio } from "@/components/ui/Radio";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Skeleton } from "@/components/ui/Skeleton";
import { Pressable } from "@/components/ui/Pressable";
import { useLocalization } from "@/contexts/LocalizationContext";
import { language } from "@/lib/languages";
import { buttonText, cardShadow, displayText, fonts, makeStyles, radii, typeScale, useTheme } from "@/theme";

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
  sub,
  onBack,
  right,
}: {
  title?: ReactNode;
  /** `ds-appbar__sub`: small muted line under the title. */
  sub?: ReactNode;
  onBack?: () => void;
  right?: ReactNode;
}) {
  const s = useStyles();
  return (
    <View style={s.subHeader}>
      <BackButton onPress={onBack} />
      <View style={s.subBody}>
        <Text style={s.subTitle} numberOfLines={1}>
          {title}
        </Text>
        {sub != null && sub !== "" ? (
          <Text style={s.subSub} numberOfLines={1}>
            {sub}
          </Text>
        ) : null}
      </View>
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
    gap: 12,
    // 16px like the content below, so the bordered back button lines up with it
    paddingHorizontal: 16,
    paddingVertical: 6,
    minHeight: 52,
  },
  subBody: { flex: 1, minWidth: 0 },
  subTitle: { ...typeScale.title, fontSize: 18, color: colors.ink },
  subSub: { ...typeScale.caption, color: colors.inkMuted, marginTop: 1 },
  subRight: { minWidth: 40, alignItems: "flex-end" },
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

/** `ds-stats`: row of 2–3 value tiles; `accent` colours the value. */
export function StatTiles({ items }: { items: { value: ReactNode; label: ReactNode; accent?: boolean }[] }) {
  const s = useStatStyles();
  return (
    <View style={s.row}>
      {items.map((it, i) => (
        <View key={i} style={s.tile}>
          <Text style={[s.value, it.accent && s.accent]} numberOfLines={1} adjustsFontSizeToFit>
            {it.value}
          </Text>
          <Text style={s.label} numberOfLines={1}>
            {it.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** `ds-fr`: read-only form row — icon, small label, value (muted placeholder when empty). */
export function InfoRow({
  icon,
  label,
  value,
  placeholder,
  onPress,
}: {
  icon: IconName;
  label: ReactNode;
  value?: ReactNode;
  placeholder?: ReactNode;
  onPress?: () => void;
}) {
  const s = useStatStyles();
  const empty = value == null || value === "";
  // nothing to show under the label (e.g. "Dodaj usluge", "Promeni lozinku"): an action row,
  // the label alone as the main text, vertically centred, instead of a label with an empty line
  const action = empty && (placeholder == null || placeholder === "");
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={s.fr}>
      <Icon name={icon} size="sm" color="inkMuted" />
      <View style={s.frBody}>
        {action ? (
          <Text style={[s.frValue, s.frAction]}>{label}</Text>
        ) : (
          <>
            <Text style={s.frLabel}>{label}</Text>
            <Text style={[s.frValue, empty && s.frPh]}>{empty ? placeholder : value}</Text>
          </>
        )}
      </View>
      {onPress ? <Icon name="chevronRight" size="sm" color="inkMuted" /> : null}
    </Pressable>
  );
}

const useStatStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", gap: 8, paddingHorizontal: 16, marginVertical: 6 },
  tile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    paddingVertical: 10,
    paddingHorizontal: 12,
    ...cardShadow(colors),
  },
  value: { fontFamily: fonts.displaySemiBold, fontSize: 24, lineHeight: 26, color: colors.ink, fontVariant: ["tabular-nums"] },
  accent: { color: colors.accent },
  label: { fontFamily: fonts.sans, fontSize: 12, color: colors.inkMuted, marginTop: 2 },
  fr: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 60, paddingHorizontal: 16, paddingVertical: 8 },
  frBody: { flex: 1, minWidth: 0 },
  frLabel: { fontFamily: fonts.sans, fontSize: 13, color: colors.inkMuted },
  frValue: { fontFamily: fonts.sans, fontSize: 16, color: colors.ink, marginTop: 2 },
  frPh: { color: colors.inkFaint },
  frAction: { marginTop: 0 },
}));

/** Ghost of NextClientCard while Danas loads: same primary card, translucent blocks. */
export function NextClientCardSkeleton() {
  const s = useStyles();
  const { colors } = useTheme();
  const ghost = { backgroundColor: colors.onPrimary, opacity: 0.18 };
  return (
    <View style={s.next}>
      <View style={s.nextTop}>
        <Skeleton width={110} height={12} style={ghost} />
        <Skeleton width={84} height={20} radius={radii.pill} style={ghost} />
      </View>
      <View style={s.nextRow}>
        <Skeleton width={96} height={40} style={ghost} />
        <View style={[s.fill, { gap: 8 }]}>
          <Skeleton width="70%" height={16} style={ghost} />
          <Skeleton width="90%" height={12} style={ghost} />
        </View>
      </View>
    </View>
  );
}

/** `ds-sheet`: bottom sheet on scrim with a grabber, title and content (pickers). */
export function BottomSheet({
  visible,
  onClose,
  title,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  title?: ReactNode;
  children: ReactNode;
}) {
  const s = useSheetStyles();
  const insets = useSafeAreaInsets();
  // The Modal itself is not animated: the blurred backdrop fades while only the panel slides
  // (with animationType="slide" the blur slid up together with the panel).
  const [mounted, setMounted] = useState(visible);
  if (visible && !mounted) setMounted(true); // open: mount right away (render-time update)
  const [offset] = useState(() => new Animated.Value(Dimensions.get("window").height));
  useEffect(() => {
    Animated.timing(offset, {
      toValue: visible ? 0 : Dimensions.get("window").height,
      duration: visible ? 280 : BACKDROP_FADE_MS,
      easing: visible ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished && !visible) setMounted(false);
    });
  }, [visible, offset]);
  return (
    <Modal visible={mounted} transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>
      <View style={s.overlay}>
        <Backdrop visible={visible} />
        <Pressable style={s.backdrop} onPress={onClose} accessibilityLabel="Close" />
        <Animated.View style={[s.panel, { paddingBottom: 16 + insets.bottom, transform: [{ translateY: offset }] }]}>
          <View style={s.grabber} />
          {title ? <Text style={s.title}>{title}</Text> : null}
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

const useSheetStyles = makeStyles((colors) => ({
  overlay: { flex: 1, justifyContent: "flex-end" },
  backdrop: { flex: 1 },
  panel: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radii.lg + 4,
    borderTopRightRadius: radii.lg + 4,
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 12,
  },
  grabber: { alignSelf: "center", width: 40, height: 4, borderRadius: 2, backgroundColor: colors.lineStrong },
  title: { ...typeScale.title, color: colors.ink, textAlign: "center" },
}));

/** Single-choice list in a bottom sheet (`ds-sheet` + radios) with an OK button. */
export function ChoiceSheet<T extends { _id: string }>({
  visible,
  onClose,
  title,
  items,
  selectedId,
  getLabel,
  onSelect,
  okText,
}: {
  visible: boolean;
  onClose: () => void;
  title?: ReactNode;
  items: T[] | undefined;
  selectedId?: string;
  getLabel: (item: T) => ReactNode;
  onSelect: (item: T) => void;
  okText: ReactNode;
}) {
  return (
    <BottomSheet visible={visible} onClose={onClose} title={title}>
      <ScrollView style={{ maxHeight: 340 }}>
        <ListGroup style={{ marginHorizontal: 0 }}>
          {(items ?? []).map((item) => (
            <ListRow
              key={item._id}
              label={getLabel(item)}
              onPress={() => onSelect(item)}
              right={<Radio selected={item._id === selectedId} />}
            />
          ))}
        </ListGroup>
      </ScrollView>
      <Button title={okText} onPress={onClose} />
    </BottomSheet>
  );
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/**
 * Date picker in a bottom sheet, drawn as the design's `MonthCalendar` (Monday first, today with a
 * thin ring, selected day on `primary`). Pure JS, so it looks the same on iOS and Android
 * (replaces the system date dialogs). Days before `minDate` cannot be picked.
 */
export function DateSheet({
  visible,
  onClose,
  value,
  onConfirm,
  minDate,
  title,
  okText,
}: {
  visible: boolean;
  onClose: () => void;
  value?: Date | null;
  onConfirm: (date: Date) => void;
  minDate?: Date;
  title?: ReactNode;
  okText?: ReactNode;
}) {
  const s = useCalStyles();
  const { localization } = useLocalization();
  const lang = language(localization.code);
  const initial = () => startOfDay(value ?? new Date());
  const [selected, setSelected] = useState(initial);
  const [month, setMonth] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1));
  // each opening starts from the current value (render-time reset, no effect)
  const [shownFor, setShownFor] = useState(visible);
  if (visible !== shownFor) {
    setShownFor(visible);
    if (visible) {
      const d = initial();
      setSelected(d);
      setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
    }
  }

  const min = minDate ? startOfDay(minDate) : null;
  const today = startOfDay(new Date());
  const y = month.getFullYear();
  const m = month.getMonth();
  const lead = (month.getDay() + 6) % 7; // Monday first
  const days = new Date(y, m + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const dows = [...lang.weekdaysShort.slice(1), lang.weekdaysShort[0]];
  const monthName = lang.months[m];
  const canPrev = !min || month > new Date(min.getFullYear(), min.getMonth(), 1);

  return (
    <BottomSheet visible={visible} onClose={onClose} title={title}>
      <View style={s.head}>
        <Text style={s.month}>{`${monthName.charAt(0).toUpperCase()}${monthName.slice(1)} ${y}`}</Text>
        <View style={s.nav}>
          <Pressable
            style={[s.navBtn, !canPrev && s.dim]}
            disabled={!canPrev}
            onPress={() => setMonth(new Date(y, m - 1, 1))}
            accessibilityLabel="‹"
          >
            <Icon name="back" size="sm" color="ink" />
          </Pressable>
          <Pressable style={s.navBtn} onPress={() => setMonth(new Date(y, m + 1, 1))} accessibilityLabel="›">
            <Icon name="chevronRight" size="sm" color="ink" />
          </Pressable>
        </View>
      </View>
      <View style={s.grid}>
        {dows.map((w) => (
          <View key={w} style={s.cell}>
            <Text style={s.dow}>{w}</Text>
          </View>
        ))}
        {cells.map((d, i) => {
          if (d == null) return <View key={`e${i}`} style={s.cell} />;
          const date = new Date(y, m, d);
          const disabled = !!min && date < min;
          const isSel = sameDay(date, selected);
          const isToday = sameDay(date, today);
          return (
            <Pressable key={d} style={s.cell} disabled={disabled} onPress={() => setSelected(date)}>
              <View style={[s.day, isToday && s.today, isSel && s.sel]}>
                <Text style={[s.dayText, disabled && s.past, isSel && s.selText]}>{d}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
      <Button title={okText ?? localization.BUTTONS.ok} onPress={() => onConfirm(selected)} />
    </BottomSheet>
  );
}

const useCalStyles = makeStyles((colors) => ({
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  month: { fontFamily: fonts.sansSemiBold, fontSize: 15, color: colors.ink },
  nav: { flexDirection: "row", gap: 4 },
  navBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center", borderRadius: radii.sm },
  dim: { opacity: 0.3 },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  cell: { width: `${100 / 7}%`, height: 42, alignItems: "center", justifyContent: "center" },
  dow: { ...typeScale.caption, color: colors.inkMuted },
  day: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  today: { borderWidth: 1, borderColor: colors.lineStrong },
  sel: { backgroundColor: colors.primary, borderColor: colors.primary },
  dayText: { fontFamily: fonts.sansMedium, fontSize: 15, color: colors.ink },
  past: { color: colors.inkFaint, opacity: 0.5 },
  selText: { color: colors.onPrimary },
}));
