import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { FlatList } from "react-native";

import { SubHeader } from "@/components/admin";
import AbsenceComponentItem from "@/components/settings/absence/components/AbsenceComponentItem";
import { EmptyState, Screen, SkeletonList } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import useAbsence from "../hooks/useAbscence";

/** Odsustva (Admin13): upcoming absences of the employee. */
export default function AbsenceComponent() {
  const { isLoading, absenceData, fetchAbsence } = useAbsence();
  const { localization } = useLocalization();

  useFocusEffect(
    useCallback(() => {
      fetchAbsence();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  return (
    <Screen>
      <SubHeader title={localization.HOME.listAbsence} />
      {isLoading === "fetchAbsence" ? (
        <SkeletonList count={4} leading="tile" />
      ) : (
        <FlatList
          data={absenceData}
          keyExtractor={(item) => String(item._id)}
          renderItem={({ item }) => <AbsenceComponentItem item={item} />}
          contentContainerStyle={{ paddingBottom: 24, flexGrow: 1 }}
          ListEmptyComponent={<EmptyState icon="clock" title={localization.SETTINGS.ABSENTHOURS.errorList} />}
        />
      )}
    </Screen>
  );
}
