import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";

import { SubHeader } from "@/components/admin";
import { EmptyState, Icon, MessageDialog, Screen, SkeletonList } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useServiceCategory } from "@/contexts/ServiceCategoryContext";
import FloatingButton from "../../sharedComponents/FloatingButton";
import SearchInputComponent from "../../sharedComponents/SearchInputComponent";
import ServiceManagerItem from "./ServiceManagerItem";

/** Usluge (Admin19): searchable service list, categories shortcut, add FAB. */
const ServiceManager = () => {
  const { localization } = useLocalization();
  const { isLoading, isMessage, message, serviceData, confirmHandler, fetchAllServices, startEditing } =
    useServiceCategory();
  const [search, setSearch] = useState("");

  const filterServices = serviceData.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    fetchAllServices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Screen mode="keyboard">
      <SubHeader title={localization.SERVICES.listServices} />
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <SearchInputComponent search={search} setSearch={setSearch} />
      </View>
      {isLoading === "get" ? (
        <SkeletonList count={6} leading="tile" />
      ) : (
        <FlatList
          data={filterServices}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <ServiceManagerItem item={item} startEditing={startEditing} />}
          contentContainerStyle={{ paddingBottom: 96, flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={<EmptyState icon="scissors" title={localization.SERVICES.notFound} />}
        />
      )}
      <FloatingButton onPress={() => router.push("/(tabs)/(03_settings)/addServices")} />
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

export default ServiceManager;
