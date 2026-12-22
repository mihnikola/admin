import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { FlatList, RefreshControl } from "react-native";

import { PageHead } from "@/components/admin";
import { EmptyState, Screen, SkeletonList } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import useRequirements from "./../hooks/useRequirements";
import RequirementComponentItem from "./RequirementComponentItem";

/** Zahtevi (Admin08): pending reservation requests. */
export default function RequirementComponent() {
  const { isLoading, requirements, fetchRequirements, error } = useRequirements();
  const { localization } = useLocalization();

  useFocusEffect(
    useCallback(() => {
      fetchRequirements();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const loading = isLoading === "fetchRequirements";

  return (
    <Screen>
      <PageHead title={localization.TABS.REQUESTS} sub={localization.HOME.listRequirements} />
      {loading && requirements.length === 0 ? (
        <SkeletonList count={4} leading="tile" lines={3} />
      ) : (
        <FlatList
          data={requirements}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <RequirementComponentItem item={item} />}
          contentContainerStyle={{ paddingBottom: 24, flexGrow: 1 }}
          refreshControl={<RefreshControl refreshing={false} onRefresh={fetchRequirements} />}
          ListEmptyComponent={
            // a failed request used to look like "no requests"
            error ? (
              <EmptyState icon="wifiOff" title={error} />
            ) : (
              <EmptyState icon="inbox" title={localization.APPOINTMENTS.error} />
            )
          }
        />
      )}
    </Screen>
  );
}
