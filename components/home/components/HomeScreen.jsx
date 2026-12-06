import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { RefreshControl, ScrollView } from "react-native";

import { CountPill, NextClientCard, NextClientCardSkeleton, PageHead, SectionHead } from "@/components/admin";
import AbsenceComponentItem from "@/components/settings/absence/components/AbsenceComponentItem";
import { EmptyState, ListGroup, ListRow, Screen } from "@/components/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useHomeData } from "@/contexts/HomeDataContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { convertTimeHandler } from "@/helpers";
import { formatDuration, formatPrice } from "@/lib/format";
import { longDayLabel } from "@/lib/dates";
import { makeStyles } from "@/theme";

/** Danas (Admin03): current / next client, shortcuts to calendar, requests and absences. */
export default function HomeScreen() {
  const s = useStyles();
  const { localization } = useLocalization();
  const {
    upcomingData,
    inProgressData,
    requirementsLength,
    isLoading,
    fetchHomeInfo,
    absenceData,
  } = useHomeData();
  const { userData } = useAuth();
  // same rule as the Zahtevi tab: automatic approval and nothing pending → no shortcut
  const hideRequests = userData?.statusCheck?.status === 1 && !requirementsLength;

  // skeleton until the first response, so the empty state never flashes
  const [loaded, setLoaded] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchHomeInfo().finally(() => setLoaded(true));
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const loading = isLoading === "getHomeInfo" || !loaded;

  const openReservation = (data) => {
    router.push({
      pathname: "/(reservation_notification)/",
      params: {
        itemId: data?._id,
        user: data?.user?.name,
        note: data?.description,
        arrived: data?.arrived,
      },
    });
  };

  const meta = (data) => {
    const svc = data?.service;
    if (!svc) return undefined;
    const name = localization.code === "en" ? svc.name?.nameEn : svc.name?.nameLocal;
    return [name, svc.duration ? formatDuration(svc.duration) : null, svc.price != null ? formatPrice(svc.price) : null]
      .filter(Boolean)
      .join(" · ");
  };

  const card = (data, label, badge) => (
    <NextClientCard
      label={label}
      badge={badge}
      time={convertTimeHandler(data.startDate)}
      name={data.user?.name ?? localization.HOME.unknownUser}
      meta={meta(data)}
      onPress={() => openReservation(data)}
    />
  );

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={s.content}
        refreshControl={<RefreshControl refreshing={false} onRefresh={fetchHomeInfo} />}
      >
        <PageHead sub={longDayLabel(new Date(), localization.code)} title={localization.TABS.TODAY} />

        {loading && !upcomingData && !inProgressData ? (
          <NextClientCardSkeleton />
        ) : (
          <>
            {inProgressData && card(inProgressData, localization.HOME.now, localization.HOME.inProgress)}
            {upcomingData && card(upcomingData, localization.HOME.nextClient, localization.HOME.upcoming)}
            {!inProgressData && !upcomingData && (
              <EmptyState icon="calendar" title={localization.HOME.noUpcoming} />
            )}
          </>
        )}

        <SectionHead title={localization.HOME.shortcuts} />
        <ListGroup>
          <ListRow
            icon="calendar"
            label={localization.HOME.calendar}
            onPress={() => router.navigate("/(tabs)/(calendar)")}
          />
          {!hideRequests && (
            <ListRow
              icon="inbox"
              label={localization.HOME.requirements}
              right={requirementsLength > 0 ? <CountPill count={requirementsLength} /> : undefined}
              onPress={() => router.navigate("/(tabs)/(requests)")}
            />
          )}
        </ListGroup>

        {/* absences overview: next few from getHomeInfo, "Sva" opens the full list */}
        {absenceData?.length > 0 && (
          <>
            <SectionHead
              title={localization.HOME.absenceManager}
              action={localization.HOME.seeAll}
              onAction={() => router.push("/(tabs)/(01_home)/absence")}
            />
            {absenceData.slice(0, 3).map((item) => (
              <AbsenceComponentItem key={item._id} item={item} />
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

const useStyles = makeStyles(() => ({
  content: { paddingBottom: 24 },
}));
