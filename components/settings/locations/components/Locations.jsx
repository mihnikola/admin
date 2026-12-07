import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, View } from "react-native";

import { SubHeader } from "@/components/admin";
import { EmptyState, Screen, SkeletonList } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import FloatingButton from "../../sharedComponents/FloatingButton";
import SearchInputComponent from "../../sharedComponents/SearchInputComponent";
import useLocation from "../hooks/useLocations";
import LocationItem from "./LocationItem";

/** Lokacije (Admin26): searchable list, add FAB. */
const Locations = () => {
  const { localization } = useLocalization();
  const [search, setSearch] = useState("");
  const { isLoading, locations, getLocations, addLocationRouter, startEditing } = useLocation();

  const filteredLocations = locations.filter((location) => location.address.toLowerCase().includes(search.toLowerCase()));

  useFocusEffect(
    useCallback(() => {
      getLocations();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  return (
    <Screen mode="keyboard">
      <SubHeader title={localization.PLACES.title} />
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <SearchInputComponent search={search} setSearch={setSearch} />
      </View>
      {isLoading === "getPlaces" ? (
        <SkeletonList count={5} leading="tile" lines={1} />
      ) : (
        <FlatList
          data={filteredLocations}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <LocationItem item={item} startEditing={startEditing} />}
          contentContainerStyle={{ paddingBottom: 96, flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={<EmptyState icon="locationDot" title={localization.PLACES.notFound} />}
        />
      )}
      <FloatingButton onPress={addLocationRouter} />
    </Screen>
  );
};

export default Locations;
