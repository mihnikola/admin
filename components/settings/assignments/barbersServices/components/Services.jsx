import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SubHeader } from "@/components/admin";
import { Button, ConfirmDialog, Icon, MessageDialog, Screen, SkeletonList } from "@/components/ui";
import SearchInputComponent from "@/components/settings/sharedComponents/SearchInputComponent";
import { useLocalization } from "@/contexts/LocalizationContext";
import useBarbersService from "../hooks/useBarbersService";
import ServiceItem from "./ServiceItem";

/** Usluge zaposlenog (Admin24): toggle which services a team member does. */
const Services = () => {
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const { id, name, image, phoneNumber, isEdit } = useLocalSearchParams();
  const itemData = {
    id,
    name,
    image,
    phoneNumber: phoneNumber || "",
  };

  const {
    isLoading,
    error,
    isMessage,
    setIsMessage,
    setMessage,
    message,
    serviceData,
    removeService,
    confirmHandler,
    getServicesById,
    startEditing,
    servicesByBarbers,
    toggleService,
    submitChangesServiceToBarber,
    initialServices,
  } = useBarbersService();

  const [search, setSearch] = useState("");
  const filterResult = servicesByBarbers.filter((item) => item.assigned);
  const [notificationQuestion, setNotificationQuestion] = useState(null);

  const [disabledBtn, setDisabledBtn] = useState(true);

  const initialNumber = initialServices?.filter((item) => {
    if (item?.assigned) {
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
  useEffect(() => {
    if (areListsEqual(initialNumber, filterResult)) {
      setDisabledBtn(true);
    } else {
      setDisabledBtn(false);
    }
  }, [servicesByBarbers]);



  useEffect(() => {
    if (id) {
      setTimeout(async () => {
        await getServicesById(id);
      }, 100);
    }
  }, [id]);

  const servicesByBarbersFiltered = servicesByBarbers.filter(
    (service) =>
      service.name.nameEn.toLowerCase().includes(search.toLowerCase()) ||
      service.name.nameLocal.toLowerCase().includes(search.toLowerCase()),
  );

  const skipHandler = () => {
    if (filterResult?.length > 0) {
      router.dismiss(1);
      router.back();
      return;
    }
    setNotificationQuestion(localization.SETTINGS.SERVICESBARBERS.question);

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

  return (
    <Screen mode="keyboard">
      <SubHeader
        title={itemData.name || localization.SERVICES.listServices}
        sub={servicesByBarbers?.length > 0 ? localization.SERVICES.count(servicesByBarbers.length) : null}
      />
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <SearchInputComponent search={search} setSearch={setSearch} />
      </View>
      {isLoading === "get" || (servicesByBarbersFiltered?.length === 0 && !search) ? (
        <SkeletonList count={6} leading="tile" />
      ) : (
        <FlatList
          data={servicesByBarbersFiltered}
          keyExtractor={(item) => String(item._id)}
          renderItem={({ item }) => <ServiceItem item={item} toggleService={toggleService} />}
          contentContainerStyle={{ paddingBottom: 16 }}
          keyboardShouldPersistTaps="handled"
        />
      )}
      {isLoading !== "get" && (
        <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 + insets.bottom }}>
          {!isEdit ? (
            <Button
              variant={disabledBtn ? "secondary" : "primary"}
              onPress={disabledBtn ? skipHandler : () => submitChangesServiceToBarber(id)}
              loading={isLoading === "patch"}
              title={disabledBtn ? localization.CATEGORY.skip : localization.SERVICES.saveChanges}
              disabled={initialNumber?.length > 0 && filterResult?.length === 0}
            />
          ) : (
            <Button
              onPress={() => submitChangesServiceToBarber(id)}
              loading={isLoading === "patch"}
              title={localization.SERVICES.saveChanges}
              disabled={disabledBtn || filterResult.length === 0}
            />
          )}
        </View>
      )}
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
        onConfirm={confirmHandler}
        buttonText={localization.BUTTONS.ok}
        title={message}
      />
    </Screen>
  );
};

export default Services;
