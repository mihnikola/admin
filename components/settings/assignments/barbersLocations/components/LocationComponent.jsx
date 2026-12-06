import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SectionHead, SubHeader } from "@/components/admin";
import { Button, Icon, ListGroup, ListRow, MessageDialog, Radio, Screen, SkeletonList } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import useLocationBarber from "../hooks/useLocationBarber";

/** Pick a location to manage its team. */
const LocationComponent = () => {
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const {
    onSelectedLocation,
    isLoading,
    isMessage,
    message,
    locationBarbersData,
    locations,
    submitChanges,
    selectedLocation,
    confirmSubmit,
  } = useLocationBarber();

  return (
    <Screen>
      <SubHeader title={localization.PLACES.title} />
      <ScrollView contentContainerStyle={{ paddingBottom: 16 }}>
        <SectionHead title={localization.PLACES.title} />
        {isLoading === "getLocations" ? (
          <SkeletonList count={3} />
        ) : (
          <ListGroup>
            {locations.map((item) => (
              <ListRow
                key={item.id}
                icon="locationDot"
                label={item.address}
                onPress={() => onSelectedLocation(item)}
                right={<Radio selected={item.id === selectedLocation?.id} />}
              />
            ))}
          </ListGroup>
        )}
      </ScrollView>

      {locationBarbersData?.length > 0 && (
        <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 + insets.bottom }}>
          <Button
            loading={isLoading === "post"}
            onPress={submitChanges}
            title={localization.SETTINGS.EMPLOYERSPLACES.submit}
          />
        </View>
      )}

      <MessageDialog
        isOpen={isMessage}
        icon={<Icon name="check" size={48} color="success" />}
        onConfirm={confirmSubmit}
        buttonText={localization.BUTTONS.ok}
        title={message}
      />
    </Screen>
  );
};

export default LocationComponent;
