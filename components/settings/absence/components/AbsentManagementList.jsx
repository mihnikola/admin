import { useEffect } from "react";
import { FlatList } from "react-native";

import { SubHeader } from "@/components/admin";
import { EmptyState, Screen, SkeletonList } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import useAbsentHours from "../hooks/useAbsentHours";
import AbsenceComponentItem from "./AbsenceComponentItem";

const AbsentManagementList = () => {
  const { isLoading, getAbsenceEmployer, absenceData } = useAbsentHours();
  const { localization } = useLocalization();

  useEffect(() => {
    getAbsenceEmployer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
};

export default AbsentManagementList;
