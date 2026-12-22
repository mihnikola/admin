import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Text, View } from "react-native";

import { SubHeader } from "@/components/admin";
import { Avatar, Card, EmptyState, Icon, MessageDialog, Screen, SkeletonList } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fonts, makeStyles } from "@/theme";
import FloatingButton from "../../sharedComponents/FloatingButton";
import SearchInputComponent from "../../sharedComponents/SearchInputComponent";
import useBarbers from "../hooks/useBarbers";

/** Tim (Admin22): searchable staff list; removed staff shown dimmed. */
const BarbersList = () => {
  const s = useStyles();
  const { localization } = useLocalization();
  const { isLoading, isMessage, message, barbersData, confirmHandler, startEditing, error } = useBarbers();
  const [search, setSearch] = useState("");

  const filterDataBarber = barbersData.filter((barber) => barber.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <Screen mode="keyboard">
      <SubHeader title={localization.BARBERS.listBarbers} />
      <View style={s.search}>
        <SearchInputComponent search={search} setSearch={setSearch} />
      </View>
      {isLoading === "get" ? (
        <SkeletonList count={6} />
      ) : (
        <FlatList
          data={filterDataBarber}
          keyExtractor={(item) => String(item._id)}
          contentContainerStyle={s.list}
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
          renderItem={({ item }) => (
            <Card onPress={() => startEditing(item)} style={[s.row, item.deletedAt && s.removed]}>
              <Avatar uri={item.image} name={item.name} size="sm" />
              <View style={s.body}>
                <Text style={s.name} numberOfLines={1}>
                  {item.name}
                </Text>
                {item?.seniority?.title ? <Text style={s.meta}>{item.seniority.title}</Text> : null}
              </View>
              <Icon name="chevronRight" size="sm" color="inkMuted" />
            </Card>
          )}
        />
      )}
      <FloatingButton onPress={() => router.push("/(tabs)/(03_settings)/addBarbers")} />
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

const useStyles = makeStyles((colors) => ({
  search: { paddingHorizontal: 16, paddingBottom: 8 },
  list: { paddingBottom: 96, flexGrow: 1 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  removed: { opacity: 0.5 },
  body: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.ink },
  meta: { fontFamily: fonts.sans, fontSize: 13, color: colors.inkMuted, marginTop: 2 },
}));

export default BarbersList;
