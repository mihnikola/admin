import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SubHeader } from "@/components/admin";
import { Button, ConfirmDialog, Icon, MessageDialog, Screen, Skeleton, TextField } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useServiceCategory } from "@/contexts/ServiceCategoryContext";
import { makeStyles } from "@/theme";

/** Kategorija forma (Admin21): name sr/en, save, delete. */
const AddCategory = () => {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();

  const {
    submitHandler,
    deleteHandler,
    isLoading,
    setIsMessage,
    isMessage,
    message,
    setError,
    isConfirmation,
    setIsConfirmation,
    error,
    questionHandler,
    getCategoryById,
    categoryNameEn,
    setCategoryNameEn,
    categoryNameLocal,
    setCategoryNameLocal,
    setIsLoading,
    confirmDeleteHandler
  } = useServiceCategory();



  const { id } = useLocalSearchParams();
  const confirmHandler2 = async () => {
    setIsMessage(false);
    router.back();
  };

  useEffect(() => {
    if (id) {
      setIsLoading('get');

      setTimeout(async () => {

        await getCategoryById(id);
      }, 1000);
    } else {
      setCategoryNameLocal("")
      setCategoryNameEn("")
    }
  }, [id]);




  return (
    <Screen mode="keyboard">
      <SubHeader title={id ? localization.CATEGORY.edit : localization.CATEGORY.createLabel} />
      {isLoading === "get" ? (
        <View style={s.form}>
          <Skeleton height={48} radius={8} />
          <Skeleton height={48} radius={8} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={s.form} keyboardShouldPersistTaps="handled">
          <TextField
            label={localization.CATEGORY.titleLocal}
            value={categoryNameLocal}
            onChangeText={setCategoryNameLocal}
            placeholder={localization.CATEGORY.enterLocal}
          />
          <TextField
            label={localization.CATEGORY.titleEn}
            value={categoryNameEn}
            onChangeText={setCategoryNameEn}
            placeholder={localization.CATEGORY.enterEn}
          />
        </ScrollView>
      )}
      {isLoading !== "get" && (
        <View style={[s.foot, { paddingBottom: 16 + insets.bottom }]}>
          <Button
            disabled={categoryNameEn?.length === 0 && categoryNameLocal?.length === 0}
            onPress={() => submitHandler(id)}
            loading={isLoading === "post" || isLoading === "patch"}
            title={id ? localization.CATEGORY.save : localization.CATEGORY.createBtn}
          />
          {id ? (
            <Button
              variant="danger"
              onPress={() => questionHandler(id)}
              loading={isLoading === "delete" || isLoading === "getCategory"}
              title={localization.CATEGORY.deleteBtn}
            />
          ) : null}
        </View>
      )}
      <ConfirmDialog
        isOpen={isConfirmation}
        onClose={() => setIsConfirmation(false)}
        onConfirm={() => confirmDeleteHandler(id)}
        title={message?.question}
        confirmText={localization.CATEGORY.questionYes}
        cancelText={localization.CATEGORY.questionNo}
        destructive
      />
      <MessageDialog
        isOpen={isMessage}
        onConfirm={confirmHandler2}
        icon={<Icon name={error ? "close" : "check"} size={48} color={error ? "danger" : "success"} />}
        title={error || message}
        buttonText={localization.OK.label}
      />
    </Screen>
  );
};

const useStyles = makeStyles(() => ({
  form: { padding: 16, gap: 12 },
  foot: { paddingHorizontal: 16, paddingTop: 8, gap: 8 },
}));

export default AddCategory;
