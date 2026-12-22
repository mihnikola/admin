import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";

import { SubHeader } from "@/components/admin";
import { EmptyState, Icon, ListItem, Screen, SkeletonList } from "@/components/ui";
import SearchInputComponent from "@/components/settings/sharedComponents/SearchInputComponent";
import { useLocalization } from "@/contexts/LocalizationContext";
import useLocationBarber from "./../hooks/useLocationBarber";

/** Locations list with search; a row opens the team on that location. */
const Locations = () => {
  const { localization } = useLocalization();
  const [search, setSearch] = useState("");

  const { getLocations, onSelectedLocation, isLoading, locations } = useLocationBarber();
  const filteredLocations = locations.filter((location) =>
    location.address.toLowerCase().includes(search.toLowerCase()),
  );
  useEffect(() => {
    getLocations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Screen mode="keyboard">
      <SubHeader title={localization.PLACES.title} />
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <SearchInputComponent search={search} setSearch={setSearch} />
      </View>
      {isLoading === "getLocations" ? (
        <SkeletonList count={4} />
      ) : (
        <FlatList
          data={filteredLocations}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ListItem
              title={item.address}
              leading={<Icon name="locationDot" size="md" color="ink" />}
              onPress={() => onSelectedLocation(item)}
            />
          )}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16, gap: 10 }}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={<EmptyState icon="locationDot" title={localization.PLACES.notFound} />}
        />
      )}
    </Screen>
  );
};

export default Locations;
