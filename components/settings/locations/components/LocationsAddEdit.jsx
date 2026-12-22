import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";

import { SubHeader } from "@/components/admin";
import { Icon, ListGroup, MessageDialog, Pressable, Screen, Skeleton } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import useLocation from "../hooks/useLocations";
import GooglePlace from "./GooglePlace";
import LocationInput from "./LocationInput";
import TimeSettingsScreen from "./WorkHourManagement";

/** Lokacija forma (Admin27/28): address search, working hours, activate / deactivate / delete. */
export default function LocationsAddEdit() {
  const [city, setCity] = useState("");
  const [streetName, setStreetName] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const { localization } = useLocalization();
  const [editingId, setEditingId] = useState(null);
  const [active, setActive] = useState(null);

  const [placeId, setPlaceId] = useState(null);
  const [workHours, setWorkHours] = useState(null);
  const [slotDuration, setSlotDuration] = useState(null);

  const {
    isMessage,
    isLoading,
    getLocationById,
    locationById,
    addEditLocation,
    confirmHandler,
    message,
    deactivateLocation,
    checkReservationIfExists,
    activateLocation,
    deleteLocation,
    error,
    setError,
    navigateToBarbers,
    paramsData,
    refreshHandler
  } = useLocation();

  
  const confirmErrorMessageHandler = () => {
    setError(null);
  };

  const submitHandler = (data) => {
    if (editingId) {
      const updateLocationData = {
        id: editingId,
        city,
        streetName,
        lat,
        lng,
        ...data,
        placeId,
      };
      if (updateLocationData) {
        addEditLocation(updateLocationData);
      }
    } else {
      const addData = {
        city,
        streetName,
        lat,
        lng,
        ...data,
        placeId,
      };
      if (addData) {
        addEditLocation(addData);
      }
    }
  };

  const { id } = useLocalSearchParams();

  useEffect(() => {
    if (id) {
      setTimeout(async () => {
        await getLocationById(id);
      }, 50);
    }
  }, [id]);

  useEffect(() => {
    if (locationById) {
      setWorkHours(locationById);
      setStreetName(locationById?.address);
      setSlotDuration(locationById?.slotDuration);
      setActive(locationById?.active);
      setEditingId(id);
    }
  }, [locationById]);

  return (
    <Screen mode="keyboard">
      <SubHeader
        title={localization.PLACES.title}
        right={
          id ? (
            <Pressable onPress={() => navigateToBarbers(locationById)} hitSlop={8} accessibilityLabel="Team">
              <Icon name="contacts" size="md" />
            </Pressable>
          ) : null
        }
      />
      {isLoading === "getPlaceById" ? (
        <View style={{ padding: 16, gap: 12 }}>
          <Skeleton height={44} radius={22} />
          <Skeleton height={60} radius={12} />
          <Skeleton height={180} radius={16} />
        </View>
      ) : (
        <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" contentContainerStyle={{ paddingBottom: 24 }}>
          <GooglePlace
            onSelect={({ city, street, lat, lng, place_id }) => {
              setCity(city);
              setStreetName(street);
              setLat(lat);
              setLng(lng);
              setPlaceId(place_id);
            }}
          />
          {streetName ? (
            <ListGroup>
              <LocationInput label={localization.PLACES.addStreetName} placeholder={streetName} city={city} />
            </ListGroup>
          ) : null}
          {streetName ? (
            <TimeSettingsScreen
              data={locationById}
              city={city}
              streetName={streetName}
              activateLocation={activateLocation}
              isLoading={isLoading}
              checkReservation={checkReservationIfExists}
              deleteLocation={deleteLocation}
              deactivate={deactivateLocation}
              workHours={workHours?.workingHours}
              minutes={slotDuration}
              active={active}
              id={id}
              submitEverything={submitHandler}
            />
          ) : null}
        </ScrollView>
      )}
      <MessageDialog
        isOpen={isMessage}
        icon={<Icon name="check" size={48} color="success" />}
        onConfirm={paramsData ? confirmHandler : refreshHandler}
        buttonText={localization.BUTTONS.ok}
        title={message}
      />
      <MessageDialog
        isOpen={error?.length > 0}
        icon={<Icon name="close" size={48} color="danger" />}
        onConfirm={confirmErrorMessageHandler}
        buttonText={localization.BUTTONS.ok}
        title={error}
      />
    </Screen>
  );
}
