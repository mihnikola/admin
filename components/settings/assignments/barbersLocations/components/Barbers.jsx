import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SubHeader } from "@/components/admin";
import { Button, ConfirmDialog, Icon, MessageDialog, Screen, SkeletonList } from "@/components/ui";
import SearchInputComponent from "@/components/settings/sharedComponents/SearchInputComponent";
import { useLocalization } from "@/contexts/LocalizationContext";
import useLocationBarber from "./../hooks/useLocationBarber";
import BarberItem from "./BarberItem";

/** Tim na lokaciji (Admin29): pick who works at this location. */
const Barbers = () => {
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const { id, address, isEdit } = useLocalSearchParams();

  const itemData = {
    id,
    address,
  };
  const {
    isLoading,
    isMessage,
    message,
    locationBarbersData,
    confirmSubmit,
    getBarbersById,
    toggleBarber,
    submitChanges,
    initialBarbers,
  } = useLocationBarber();
  const [search, setSearch] = useState("");

  const [disabledBtn, setDisabledBtn] = useState(true);

  const initialNumber = initialBarbers?.filter((item) => {
    if (item.flag === "T") {
      return item;
    }
  });

  const areListsEqual = (list1, list2) => {
    if (list1.length !== list2.length) return false;

    const list2Map = new Map(list2.map((item) => [item._id, item]));

    return list1.every((item) => {
      const other = list2Map.get(item._id);

      if (!other) return false;

      return Object.keys(item).every((key) => item[key] === other[key]);
    });
  };

  const filterResult = locationBarbersData.filter((item) => item.flag === "T");
  useEffect(() => {
    if (areListsEqual(initialNumber, filterResult)) {
      setDisabledBtn(true);
    } else {
      setDisabledBtn(false);
    }
  }, [locationBarbersData]);

  const [notificationQuestion, setNotificationQuestion] = useState(null);


  useEffect(() => {
    if (id) {
      setTimeout(async () => {
        await getBarbersById(id);
      }, 100);
    }
  }, [id]);
  const skipHandler = () => {
    if (filterResult?.length > 0) {
      router.dismiss(1);
      router.back();
      return;
    }
    setNotificationQuestion(localization.SETTINGS.LOCATIONSBARBERS.question);

  }
  const cancelQuestionHandler = () => {
    setNotificationQuestion(null)

  }
  const nextQuestionHandler = () => {
    setNotificationQuestion(null);
    router.dismiss(1);
    router.back();
    return;
  }

  const filteredBarbers = locationBarbersData.filter((barber) =>
    barber.name.toLowerCase().includes(search.toLowerCase()),
  );


  return (
    <Screen mode="keyboard">
      <SubHeader title={itemData.address || localization.BARBERS.listBarbers} />
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <SearchInputComponent search={search} setSearch={setSearch} />
      </View>
      {isLoading === "getBarbers" ? (
        <SkeletonList count={5} />
      ) : (
        <FlatList
          data={filteredBarbers}
          keyExtractor={(item) => String(item._id)}
          renderItem={({ item }) => <BarberItem item={item} toggleBarber={toggleBarber} />}
          contentContainerStyle={{ paddingBottom: 16 }}
          keyboardShouldPersistTaps="handled"
        />
      )}
      <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 + insets.bottom }}>
        {!isEdit ? (
          <Button
            variant={disabledBtn ? "secondary" : "primary"}
            onPress={disabledBtn ? skipHandler : () => submitChanges(id)}
            loading={isLoading === "post"}
            title={disabledBtn ? localization.CATEGORY.skip : localization.SERVICES.saveChanges}
            disabled={initialNumber?.length > 0 && filterResult?.length === 0}
          />
        ) : (
          <Button
            onPress={() => submitChanges(id)}
            loading={isLoading === "post"}
            title={localization.SERVICES.saveChanges}
            disabled={disabledBtn || filterResult?.length === 0}
          />
        )}
      </View>
      <ConfirmDialog
        isOpen={notificationQuestion?.length > 0}
        onClose={cancelQuestionHandler}
        onConfirm={nextQuestionHandler}
        title={notificationQuestion}
        confirmText={localization.SETTINGS.LOCATIONSBARBERS.yes}
        cancelText={localization.SETTINGS.LOCATIONSBARBERS.no}
        destructive
      />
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

export default Barbers;
