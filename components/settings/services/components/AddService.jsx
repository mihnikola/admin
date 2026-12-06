import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SubHeader } from "@/components/admin";
import { Button, Card, ConfirmDialog, Icon, MessageDialog, Screen, Skeleton } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useServiceCategory } from "@/contexts/ServiceCategoryContext";
import { makeStyles } from "@/theme";
import ImageCompress from "../../sharedComponents/ImageCompress";
import CategoryComponent from "./CategoryComponent";
import ServiceInput from "./ServiceInput";

/** Usluga forma (Admin20): photo, names, price, duration, category; save / delete. */
const AddService = () => {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const params = useLocalSearchParams();
  const { id } = params;
  const { isLoading, error, setError, addEditService, isMessage, message, confirmHandler, getServiceHandler, getServiceData, removeService,
    requestData, setRequestData, setCategoryName,
    categoryName,
    setCategoryId,
    categoryId } = useServiceCategory();
  const [nameLocal, setNameLocal] = useState("");
  const [nameEn, setNameEn] = useState("");

  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [imageValue, setImageValue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [changedImg, setChangedImg] = useState(null);

  const scrollRef = useRef(null);
  const refNameLocal = useRef(null);
  const refNameEng = useRef(0);
  const refDuration = useRef(0);
  const refPrice = useRef(0);
  const nameLocalLayout = useRef(0);
  const priceLayout = useRef(0);
  const durationLayout = useRef(0);

  const selectedImgHandler = (imgData) => {
    if (imgData) {
      setChangedImg(imgData);
    }
  };

  useEffect(() => {
    if (id) {
      getServiceHandler(id).then((data) => {
        if (data) {
          setNameEn(data?.name?.nameEn || "");
          setNameLocal(data?.name?.nameLocal || "");
          setPrice(data?.price?.toString() || "");
          setDuration(data?.duration?.toString() || "");
          selectedImgHandler(data?.image);
          setEditingId(data?._id || data?.id);

          const catName = localization.code === 'en'
            ? data?.category?.name?.nameEn
            : data?.category?.name?.nameLocal;

          setCategoryName(catName || null);
          setCategoryId(data?.category?._id || null);
        }
      });
    }
  }, [id]);

  useEffect(() => {
    if (requestData) {
      const catNameRequest = localization.code === 'en'
        ? requestData?.name?.nameEn
        : requestData?.name?.nameLocal;

      setCategoryName(catNameRequest || null);
      setCategoryId(requestData?._id || null);
    }
  }, [requestData])

  const isValid = (() => {
    // Ako je u pitanju kreiranje novog servisa
    if (!editingId) {
      return Boolean(
        nameEn?.trim() &&
        nameLocal?.trim() &&
        price?.toString().trim() &&
        duration?.toString().trim() &&
        changedImg
      );
    }

    // Ako je u pitanju izmena postojećeg servisa (poređenje sa originalnim podacima)
    const originalPrice = getServiceData?.price?.toString() ?? "";
    const originalDuration = getServiceData?.duration?.toString() ?? "";
    const originalNameEn = getServiceData?.name?.nameEn ?? "";
    const originalNameLocal = getServiceData?.name?.nameLocal ?? "";
    const originalImage = getServiceData?.image ?? null;
    const originalCategoryId = getServiceData?.category?._id ?? null;

    // Proveravamo da li se BILO KOJE polje razlikuje od originalnog
    const hasChanges = (
      originalNameEn !== nameEn ||
      originalNameLocal !== nameLocal ||
      originalPrice !== price.toString() ||
      originalDuration !== duration.toString() ||
      originalImage !== changedImg ||
      originalCategoryId !== categoryId
    );

    // Dodatno osiguranje: dugme je aktivno samo ako ima izmena I ako su obavezna polja popunjena
    const areFieldsValid = Boolean(
      nameEn?.trim() &&
      nameLocal?.trim() &&
      price?.toString().trim() &&
      duration?.toString().trim()
    );

    return hasChanges && areFieldsValid;
  })();


  const resetForm = () => {
    setNameEn("");
    setNameLocal("");
    setPrice("");
    setDuration("");
    setEditingId(null);
    setChangedImg(null);
  };

  const [removeItem, setRemoveItem] = useState(null);
  const [isRemove, setIsRemove] = useState(null);

  const removeQuestion = (item) => {
    setIsRemove(true);
    setRemoveItem(item);
  };
  const removeCancelHandler = () => {
    setIsRemove(false);
  };
  const removeConfirmHandler = () => {
    setIsRemove(false);
    removeService(removeItem);
  };

  const addService = () => {
    if (editingId) {
      const updateService = {
        id: editingId,
        nameLocal,
        nameEn,
        price: parseFloat(price),
        duration: parseInt(duration),
        image: changedImg === imageValue ? null : changedImg,
        categoryId: categoryId || null,
      };
      if (updateService) {
        addEditService(updateService);
      }
    } else {
      const newService = {
        nameLocal,
        nameEn,
        price: parseFloat(price),
        duration: parseInt(duration),
        image: changedImg === imageValue ? null : changedImg,
      };

      setRequestData(newService);
      router.push({ pathname: "/(tabs)/(03_settings)/getCategories", params: { name: localization.code === 'en' ? nameEn : nameLocal } })
    }


  };
  const confirmMessageHandler = async () => {
    resetForm();
    confirmHandler(id);
  };
  const confirmErrorMessageHandler = () => {
    setError(null);
  };
  const handleNumberInput =
    (setValue, maxLength = 4) =>
      (text) => {
        const cleaned = text.replace(/\D/g, "").slice(0, maxLength);
        setValue(cleaned);
      };

  const redirectHandler = () => {
    router.push({
      pathname: "/(tabs)/(03_settings)/getCategories",
      params:
      {
        name: localization.code === 'en' ? nameEn : nameLocal,
        categoryId: categoryId || null,
        serviceId: editingId || null
      }
    })
  }


  return (
    <Screen mode="keyboard">
      <SubHeader title={id ? localization.SERVICES.editService : localization.SERVICES.newService} />
      {isLoading === "getServiceData" ? (
        <View style={s.skel}>
          <Skeleton width={120} height={120} radius={16} style={{ alignSelf: "center" }} />
          <Skeleton height={56} radius={8} />
          <Skeleton height={56} radius={8} />
          <Skeleton height={56} radius={8} />
        </View>
      ) : (
        <ScrollView ref={scrollRef} keyboardDismissMode="interactive" keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>
          <ImageCompress handlePickImage={selectedImgHandler} imageValue={changedImg} setImageValue={setChangedImg} />
          <Card style={s.form}>
            <ServiceInput
              icon="scissors"
              label={localization.SERVICES.serviceNameSr}
              value={nameLocal}
              onChangeText={setNameLocal}
              onSubmitEditing={() => refNameEng.current.focus()}
              ref={refNameLocal}
              returnKeyType="next"
            />
            <View onLayout={(e) => { nameLocalLayout.current = e.nativeEvent.layout.y; }}>
              <ServiceInput
                icon="scissors"
                label={localization.SERVICES.serviceNameEn}
                value={nameEn}
                onChangeText={setNameEn}
                ref={refNameEng}
                returnKeyType="next"
                onSubmitEditing={() => refPrice.current?.focus()}
              />
            </View>
            <View onLayout={(e) => { priceLayout.current = e.nativeEvent.layout.y; }}>
              <ServiceInput
                icon="money"
                label={localization.SERVICES.servicePrice}
                value={price}
                onChangeText={handleNumberInput}
                keyboardType="numeric"
                onSubmitEditing={() => refDuration.current?.focus()}
                setValue={setPrice}
                ref={refPrice}
              />
            </View>
            <View onLayout={(e) => { durationLayout.current = e.nativeEvent.layout.y; }}>
              <ServiceInput
                icon="history"
                label={localization.SERVICES.serviceDuration}
                value={duration}
                keyboardType="numeric"
                onChangeText={handleNumberInput}
                setValue={setDuration}
                ref={refDuration}
              />
            </View>
            {id ? (
              <CategoryComponent
                modalHandler={redirectHandler}
                label={localization.SETTINGS.LOCATIONSBARBERS.category}
                selected={categoryName}
              />
            ) : null}
          </Card>
        </ScrollView>
      )}
      {isLoading !== "getServiceData" && (
        <View style={[s.foot, { paddingBottom: 16 + insets.bottom }]}>
          <Button
            onPress={addService}
            loading={isLoading === "addEdit"}
            disabled={!isValid}
            title={editingId ? localization.SERVICES.saveChanges : localization.SERVICES.continue}
          />
          {id ? (
            <Button
              variant="danger"
              onPress={() => removeQuestion(id)}
              loading={isLoading === "remove"}
              title={localization.SERVICES.removeBtn}
            />
          ) : null}
        </View>
      )}
      <MessageDialog
        isOpen={isMessage}
        icon={<Icon name="check" size={48} color="success" />}
        onConfirm={confirmMessageHandler}
        buttonText={localization.BUTTONS.ok}
        title={message}
      />
      <ConfirmDialog
        isOpen={!!isRemove}
        onClose={removeCancelHandler}
        onConfirm={removeConfirmHandler}
        title={localization.SERVICES.question}
        confirmText={localization.SERVICES.confirmButton}
        cancelText={localization.SERVICES.cancel}
        destructive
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
};

const useStyles = makeStyles(() => ({
  content: { paddingBottom: 24 },
  skel: { padding: 16, gap: 12 },
  form: { padding: 0, overflow: "hidden" },
  foot: { paddingHorizontal: 16, paddingTop: 8, gap: 8 },
}));

export default AddService;
