import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, View } from "react-native";

import { SubHeader } from "@/components/admin";
import { EmptyState, Icon, MessageDialog, Screen, SkeletonList } from "@/components/ui";
import SearchInputComponent from "@/components/settings/sharedComponents/SearchInputComponent";
import { useLocalization } from "@/contexts/LocalizationContext";
import useBarbersService from "./../hooks/useBarbersService";
import BarberItem from "./BarberItem";

/** Team list with search; a row opens that member's services. */
const Barbers = () => {
  const { localization } = useLocalization();
  const { isLoading, isMessage, message, barbersData, confirmHandler, fetchAllBarbers, assignmentHandler, error } =
    useBarbersService();

  const [search, setSearch] = useState("");
  const filterDataBarber = barbersData.filter((barber) => barber.name.toLowerCase().includes(search.toLowerCase()));

  useFocusEffect(
    useCallback(() => {
      fetchAllBarbers();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  return (
    <Screen mode="keyboard">
      <SubHeader title={localization.BARBERS.listBarbers} />
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <SearchInputComponent search={search} setSearch={setSearch} />
      </View>
      {isLoading === "get" ? (
        <SkeletonList count={5} />
      ) : (
        <FlatList
          data={filterDataBarber}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => <BarberItem item={item} assignmentHandler={assignmentHandler} />}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16, gap: 10 }}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            // real load error / search without matches / nobody yet
            error ? (
              <EmptyState icon="close" title={error} />
            ) : search ? (
              <EmptyState icon="search" title={localization.BARBERS.noResults} />
            ) : (
              <EmptyState icon="contacts" title={localization.BARBERS.empty} />
            )
          }
        />
      )}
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

export default Barbers;
