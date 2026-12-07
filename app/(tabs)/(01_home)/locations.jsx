import { router } from "expo-router";
import { useContext } from "react";
import { ScrollView } from "react-native";

import { InlineNotice, SubHeader } from "@/components/admin";
import { EmptyState, Icon, ListItem, Screen, SkeletonList } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import ReservationContext from "@/contexts/ReservationContext";
import useFetchLocations from "@/shared-hooks/useFetchLocations";

/** Pick the location of a new reservation, then continue to the calendar. */
const Locations = () => {
  const { reservation, updateReservation } = useContext(ReservationContext);
  const { isLoading, error, locationsData } = useFetchLocations();
  const { localization } = useLocalization();

  const redirectHandler = (location) => {
    updateReservation({ ...reservation, location });
    router.push({
      pathname: "/(tabs)/(calendar)",
      params: { backButton: true },
    });
  };

  return (
    <Screen>
      <SubHeader title={localization.PLACES.title} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
        {isLoading ? (
          <SkeletonList count={3} />
        ) : error ? (
          <InlineNotice tone="danger">{localization.PLACES.network}</InlineNotice>
        ) : locationsData?.length ? (
          locationsData.map((item) => (
            <ListItem
              key={item.id}
              title={item.address}
              leading={<Icon name="locationDot" size="md" color="ink" />}
              onPress={() => redirectHandler(item)}
            />
          ))
        ) : (
          <EmptyState icon="locationDot" title={localization.PLACES.notFound} />
        )}
      </ScrollView>
    </Screen>
  );
};

export default Locations;
