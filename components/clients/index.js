import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";

import { PageHead } from "@/components/admin";
import { Avatar, Card, EmptyState, Icon, Screen, SkeletonList } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { formatPrice } from "@/lib/format";
import { fonts, makeStyles } from "@/theme";
import SearchInputComponent from "../settings/sharedComponents/SearchInputComponent";
import useGetClients from "./hooks/useGetClients";

/** Klijenti (Admin16): searchable client list with visit counts and revenue. */
export default function ClientsScreen() {
  const s = useStyles();
  const [search, setSearch] = useState("");
  const { clients, fetchAllClients, isLoading } = useGetClients();
  const { localization } = useLocalization();

  const filteredClients = clients.filter((client) => client.name?.toLowerCase().includes(search.toLowerCase()));

  useFocusEffect(
    useCallback(() => {
      fetchAllClients();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const getClient = (item) => {
    router.push({
      pathname: "/(tabs)/(02_clients)/client",
      params: { ...item, color: item?.color?.name },
    });
  };

  const renderClient = ({ item }) => (
    <Card onPress={() => getClient(item)} style={s.row}>
      <Avatar uri={item.image} name={item.name} size="sm" />
      <View style={s.body}>
        <Text style={s.name} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={s.meta} numberOfLines={1}>
          {item.completedCount ?? 0} {localization.CLIENTS.finishedShort} · {item.skippedCount ?? 0}{" "}
          {localization.CLIENTS.missedShort}
        </Text>
      </View>
      <Text style={s.price}>{formatPrice(Number(item.totalRevenue) || 0)}</Text>
      <Icon name="chevronRight" size="sm" color="inkMuted" />
    </Card>
  );

  return (
    <Screen>
      <PageHead title={localization.TABS.CLIENTS} sub={clients.length ? localization.CLIENTS.count(clients.length) : undefined} />
      <View style={s.search}>
        <SearchInputComponent search={search} setSearch={setSearch} />
      </View>
      {isLoading && clients.length === 0 ? (
        <SkeletonList count={7} />
      ) : (
        <FlatList
          data={filteredClients}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderClient}
          contentContainerStyle={s.list}
          keyboardShouldPersistTaps="handled"
          refreshControl={<RefreshControl refreshing={false} onRefresh={fetchAllClients} />}
          ListEmptyComponent={<EmptyState icon="contacts" title={localization.CLIENTS.notFound} />}
        />
      )}
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  search: { paddingHorizontal: 16, paddingVertical: 8 },
  list: { paddingBottom: 24, flexGrow: 1 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12 },
  body: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.sansSemiBold, fontSize: 16, color: colors.ink },
  meta: { fontFamily: fonts.sans, fontSize: 13, color: colors.inkMuted, marginTop: 2 },
  price: { fontFamily: fonts.sansSemiBold, fontSize: 14, color: colors.ink, fontVariant: ["tabular-nums"] },
}));
