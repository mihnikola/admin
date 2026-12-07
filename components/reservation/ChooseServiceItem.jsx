import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { FlatList, View } from "react-native";

import { EmptyState, Loader, Screen, StepHeader } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useServiceCategory } from "@/contexts/ServiceCategoryContext";
import { makeStyles } from "@/theme";
import ServiceItem from "../settings/assignments/barbersServices/components/ServiceItem";

/** Nova rezervacija 2/3 (Admin11): pick a service. */
function ChooseServiceItem() {
  const s = useStyles();
  const { localization } = useLocalization();
  const { getServices, getServiceData, isLoading } = useServiceCategory();
  const { date, name, phoneNumber, email } = useLocalSearchParams();

  const submitHandler = (item) => {
    const { id, price, name: nameValue, duration, image } = item;
    router.push({
      pathname: "/(add_reservation)/confirmReservation",
      params: {
        name,
        email,
        phoneNumber,
        date,
        servicePrice: price,
        serviceImage: image,
        serviceNameEn: nameValue?.nameEn,
        serviceNameLocal: nameValue?.nameLocal,
        serviceId: id,
        serviceDuration: duration,
      },
    });
  };

  useEffect(() => {
    if (date) getServices(date);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Screen>
      <View style={s.head}>
        <StepHeader
          step={2}
          total={3}
          stepLabel={localization.ADDRESERVATION.step(2, 3)}
          title={localization.SERVICES.chooseService}
        />
      </View>
      {isLoading === "get" ? (
        <Loader />
      ) : (
        <FlatList
          data={getServiceData}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <ServiceItem item={item} toggleService={() => submitHandler(item)} />}
          contentContainerStyle={s.list}
          ListEmptyComponent={<EmptyState icon="scissors" title={localization.SERVICES.notFound} />}
        />
      )}
    </Screen>
  );
}

const useStyles = makeStyles(() => ({
  head: { paddingHorizontal: 16, paddingTop: 8 },
  list: { paddingVertical: 8, paddingBottom: 24 },
}));

export default ChooseServiceItem;
