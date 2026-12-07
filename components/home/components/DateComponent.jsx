import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { CalendarList } from "react-native-calendars";

import { PageHead, SectionHead } from "@/components/admin";
import { Button, EmptyState, Pressable, Screen, SkeletonList } from "@/components/ui";
import { useAppointment } from "@/contexts/AppointmentContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { calendarLocales } from "@/helpers/calendarLocales";
import { longDayLabel } from "@/lib/dates";
import { fonts, makeStyles, radii, useTheme } from "@/theme";
import EventTimelineList from "../../EventTimeLineList";

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return { dateString: `${year}-${month}-${day}` };
};

// one week row = 38 (day cell) + 2 × WEEK_MARGIN; header (month title + weekday names) ≈ 96
const WEEK_MARGIN = 3;
const WEEK_ROW = 38 + 2 * WEEK_MARGIN;

const getCalendarHeight = (dateString) => {
  // parse "YYYY-MM-DD" as local parts (new Date("YYYY-MM-DD") is UTC midnight)
  const [y, m] = String(dateString).split("-").map(Number);
  const firstDay = new Date(y, m - 1, 1).getDay();
  const daysInMonth = new Date(y, m, 0).getDate();
  const weeks = Math.ceil((firstDay + daysInMonth) / 7);
  return weeks * WEEK_ROW + 96;
};

/** Kalendar (Admin04/05): month calendar + agenda of the selected day + add-reservation FAB. */
const DateComponent = () => {
  const s = useStyles();
  const { colors, scheme } = useTheme();
  const { localization } = useLocalization();
  const localDateString = new Date().toLocaleDateString("sv-SE");

  const {
    checkDates,
    getDates,
    handleDayPress,
    setCheckDates,
    setIsLoading,
    events,
    error,
    selectedDate,
    isLoading,
    setSelectedDate,
    initialHandleDayPress,
  } = useAppointment();

  useEffect(() => {
    setSelectedDate(true);
    initialHandleDayPress(formatDate(new Date()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [selectValueDate, setSelectValueDate] = useState({
    dateString: new Date().toLocaleDateString("en-CA"),
  });
  const [checkMonth, setCheckMonth] = useState(null);
  const [calendarHeight, setCalendarHeight] = useState(null);
  const [initialValue, setInitialValue] = useState(true);

  useEffect(() => {
    getDates(checkMonth || localDateString, initialValue);
    setCalendarHeight(getCalendarHeight(checkMonth || localDateString));
    setInitialValue(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkMonth]);

  useEffect(() => {
    calendarLocales(localization.code);
  }, [localization.code]);

  const onDayPressHandler = (date) => {
    setSelectedDate(true);
    setSelectValueDate(date);
    handleDayPress(date);
  };

  const validateDate = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (!selectValueDate?.dateString) return false;
    const selected = new Date(selectValueDate.dateString);
    selected.setHours(0, 0, 0, 0);
    if (selected.getDay() === 0) return false;
    return selected.getTime() >= today.getTime();
  };

  const addReservation = () => {
    router.push({
      pathname: "/(add_reservation)/",
      params: { date: selectValueDate?.dateString },
    });
  };

  const calendarTheme = {
    calendarBackground: colors.bg,
    backgroundColor: colors.bg,
    monthTextColor: colors.ink,
    textMonthFontFamily: fonts.sansSemiBold,
    textMonthFontSize: 15,
    textSectionTitleColor: colors.inkMuted,
    textDayHeaderFontFamily: fonts.sansSemiBold,
    textDayHeaderFontSize: 11,
    arrowColor: colors.ink,
    dayTextColor: colors.ink,
    textDisabledColor: colors.inkFaint,
    weekVerticalMargin: WEEK_MARGIN,
  };

  // `marking` = markedDates[date] from the library: days only re-render when it changes
  const renderDay = ({ date, marking }) => {
    const dateStr = date?.dateString;
    const isPast = new Date(dateStr) < new Date().setHours(0, 0, 0, 0);
    const isSelected = marking?.selected;
    const isToday = dateStr === localDateString;
    const marked = marking?.marked;
    return (
      <Pressable onPress={() => onDayPressHandler(date)} style={s.dayHit}>
        <View style={[s.day, isToday && s.dayToday, isSelected && s.daySel]}>
          <Text style={[s.dayText, isPast && s.dayPast, isSelected && s.dayTextSel]}>{date.day}</Text>
          <View style={[s.dot, marked && (isSelected ? s.dotSel : s.dotOn)]} />
        </View>
      </Pressable>
    );
  };

  if (!checkDates) return <Screen>{null}</Screen>;

  return (
    <Screen>
      <ScrollView contentContainerStyle={s.content}>
        <PageHead
          title={localization.TABS.CALENDAR}
          right={
            // past days and Sundays cannot take a reservation (same rule as the old FAB)
            <Button
              size="sm"
              title={`+ ${localization.ADDRESERVATION.new}`}
              onPress={addReservation}
              disabled={!validateDate()}
            />
          }
        />
        <View style={{ height: calendarHeight }}>
          <CalendarList
            // the library caches its theme styles: rebuild on language or light/dark change
            key={`${localization.code}-${scheme}`}
            locale={localization.code}
            theme={calendarTheme}
            onVisibleMonthsChange={(months) => {
              setIsLoading(true);
              setSelectedDate(null);
              setCheckMonth(months[0]?.dateString);
              setCheckDates((prev) => {
                const updated = {};
                Object.keys(prev).forEach((date) => {
                  updated[date] = { ...prev[date], selected: false };
                });
                return updated;
              });
            }}
            current={localDateString}
            minDate={localDateString}
            horizontal
            pagingEnabled
            calendarHeight={calendarHeight ?? undefined}
            markedDates={checkDates}
            dayComponent={renderDay}
          />
        </View>

        {isLoading ? (
          <SkeletonList count={3} leading="none" />
        ) : selectedDate ? (
          <>
            {selectValueDate?.dateString && (
              <SectionHead
                title={
                  longDayLabel(`${selectValueDate.dateString}T12:00:00`, localization.code) +
                  (events?.length ? ` · ${events.length}` : "")
                }
              />
            )}
            <EventTimelineList events={events} error={error} criteriaDate={selectValueDate || null} />
          </>
        ) : (
          <EmptyState icon="calendar" title={localization.EVENTS.noSelected} />
        )}
      </ScrollView>
    </Screen>
  );
};

const useStyles = makeStyles((colors) => ({
  content: { paddingBottom: 24 },
  dayHit: { alignItems: "center", justifyContent: "center" },
  day: {
    width: 40,
    height: 38,
    borderRadius: radii.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  dayToday: { borderWidth: 1.5, borderColor: colors.lineStrong },
  daySel: { backgroundColor: colors.primary, borderColor: colors.primary },
  dayText: { fontFamily: fonts.sansMedium, fontSize: 14, color: colors.ink, fontVariant: ["tabular-nums"] },
  dayPast: { color: colors.inkFaint },
  dayTextSel: { color: colors.onPrimary },
  dot: { width: 4, height: 4, borderRadius: 2, marginTop: 2, backgroundColor: colors.transparent },
  dotOn: { backgroundColor: colors.accent },
  dotSel: { backgroundColor: colors.onPrimary },
}));

export default DateComponent;
