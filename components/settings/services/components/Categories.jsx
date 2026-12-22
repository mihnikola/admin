import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SubHeader } from "@/components/admin";
import { Button, EmptyState, Icon, MessageDialog, Pressable, Screen, SkeletonList } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useServiceCategory } from "@/contexts/ServiceCategoryContext";
import SearchInputComponent from "../../sharedComponents/SearchInputComponent";
import CategoryItem from "./CategoryItem";

/** Kategorije (Admin21): pick the category of a service; add / edit categories. */
const Categories = () => {
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const { categoryId, serviceId, name } = useLocalSearchParams();
  const itemData = { name };
  const {
    getAllCategories,
    error,
    isLoading,
    isMessage,
    setIsMessage,
    setMessage,
    message,
    removeService,
    confirmHandler,
    categories,
    addEditService,
    requestData,
    setRequestData,
    setServiceId
  } = useServiceCategory();

  const [selectedItem, setSelectedItem] = useState(categoryId ? { _id: categoryId } : null);
  const [search, setSearch] = useState("");

  const addCategoryToService = async () => {
    if (serviceId) {
      setRequestData(selectedItem);
      router.back()
      return;
    }
    const data = { ...requestData, category: selectedItem };
    await addEditService(data);
  };

  const filterCategories = categories.filter((category) =>
    category.name.nameEn.toLowerCase().includes(search.toLowerCase()) || category.name.nameLocal.toLowerCase().includes(search.toLowerCase())
  );
  const addServiceRouter = () => {
    router.push("/(tabs)/(03_settings)/addCategory");
  };

  useEffect(() => {
    setServiceId(serviceId);
    getAllCategories(categoryId);
  }, []);
  const startEditing = (data) => {
    const { _id: id } = data;
    router.push({
      pathname: "/(tabs)/(03_settings)/addCategory",
      params: { id },
    });
  };

  const checkHandler = (item) => {
    if (item._id == selectedItem?._id) {
      setSelectedItem(null);
      return;
    }
    setSelectedItem(item);
  };


  return (
    <Screen mode="keyboard">
      <SubHeader
        title={localization.CATEGORY.list}
        right={
          <Pressable onPress={addServiceRouter} hitSlop={8} accessibilityLabel={localization.CATEGORY.add}>
            <Icon name="plus" size="md" />
          </Pressable>
        }
      />
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <SearchInputComponent search={search} setSearch={setSearch} />
      </View>
      {isLoading === "get" ? (
        <SkeletonList count={5} leading="none" lines={1} />
      ) : (
        <FlatList
          data={filterCategories}
          keyExtractor={(item) => String(item._id)}
          renderItem={({ item }) => (
            <CategoryItem selectedItem={selectedItem} checkHandler={checkHandler} item={item} startEditing={startEditing} />
          )}
          contentContainerStyle={{ paddingBottom: 24, flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={<EmptyState icon="menu" title={localization.SERVICES.notFoundCategory} />}
        />
      )}
      <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 + insets.bottom }}>
        <Button
          title={categoryId ? localization.CATEGORY.changeCategory : localization.SERVICES.submitAdd}
          disabled={!selectedItem?._id || selectedItem._id === categoryId}
          loading={isLoading === "addEdit"}
          onPress={addCategoryToService}
        />
      </View>
      <MessageDialog
        isOpen={isMessage}
        icon={<Icon name="check" size={48} color="success" />}
        onConfirm={() => confirmHandler(serviceId)}
        buttonText={localization.BUTTONS.ok}
        title={message}
      />
    </Screen>
  );
};

export default Categories;
