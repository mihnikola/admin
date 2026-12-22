import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { InfoRow, SubHeader } from "@/components/admin";
import { Button, Card, Icon, MessageDialog, Screen, Skeleton } from "@/components/ui";
import useEmail from "@/components/login/hooks/useEmail";
import usePassword from "@/components/login/hooks/usePassword";
import usePhoneNumber from "@/components/login/hooks/usePhoneNumber";
import { useLocalization } from "@/contexts/LocalizationContext";
import { makeStyles } from "@/theme";
import ImageCompress from "../../sharedComponents/ImageCompress";
import useBarbers from "../hooks/useBarbers";
import BarbersInput from "./BarbersInput";
import BarbersSeniority from "./BarbersSeniority";
import BarbersStatuses from "./BarbersStatuses";

/** Član tima forma (Admin23) — also "edit my profile" (changeProfile=1). Logic unchanged. */
export default function BarbersAdd() {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  const { localization } = useLocalization();
  const params = useLocalSearchParams();
  const { id, changeProfile } = params;

  const {
    isLoading,
    error,
    isMessage,
    setIsMessage,
    setMessage,
    message,
    barberData,
    setError,
    removeBarber,
    confirmHandler,
    getBarberHandler,
    addEditBarber,
    fetchAllSeniority,
    seniorityData,
    statuses,
    fetchAllStatusChecking,
    navigateToService,
  } = useBarbers();

  const [name, setName] = useState("");
  const [imageValue, setImageValue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [changedImg, setChangedImg] = useState(null);
  const [selected, setSelected] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [statusChecking, setStatusChecking] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const refName = useRef(null);
  const scrollRef = useRef(null);
  const phoneNumberLayoutY = useRef(0);
  const emailLayoutY = useRef(0);
  const passwordLayoutY = useRef(0);

  const { email, emailError, handleEmailChange, emailInputRef } = useEmail();
  const { password, passwordError, handlePasswordChange, passwordInputRef } =
    usePassword();
  const {
    phoneNumber,
    handlePhoneNumberChange,
    errorPhoneNumber,
    phoneNumberInputRef
  } = usePhoneNumber();

  const selectedImgHandler = (imgData) => {
    // if (imgData) {
    setChangedImg(imgData);
    // }
  };


  useEffect(() => {
    fetchAllSeniority();
    fetchAllStatusChecking();
    if (id) {
      getBarberHandler(id, changeProfile || "").then((data) => {
        if (data) {
          setName(data?.name);
          handleEmailChange(data?.email);
          setSelected(data?.seniority);
          setSelectedStatus(data?.statusCheck);
          handlePhoneNumberChange(data?.phoneNumber);
          selectedImgHandler(data?.image);
          setEditingId(data?.id);
        }
      });
    }
  }, [id]);


  const resetForm = () => {
    setName("");
    setSelected("");
    handlePhoneNumberChange("");
    handleEmailChange("");
    setSelectedStatus(null);
    setEditingId(null);
    setChangedImg(null);
  };
  const validationData = () => {
    if (
      barberData?.id === editingId &&
      barberData?.name === name &&
      barberData?.email === email &&
      barberData?.seniority?._id === selected?._id &&
      barberData?.statusCheck?._id === selectedStatus?._id &&
      barberData?.phoneNumber === phoneNumber &&
      barberData?.image === changedImg
    ) {
      return true;
    } else {
      return false;
    }
  };

  const addBarber = () => {
    if (editingId) {
      const updateBarber = {
        id: editingId,
        name,
        email,
        phoneNumber,
        seniority: selected,
        password: changeProfile === "1" && password?.length > 0 ? password : "",
        image: changedImg === imageValue ? null : changedImg,
        statusCheck: selectedStatus?._id,
      };
      if (updateBarber) {
        addEditBarber(updateBarber);
      }
    } else {
      const newBarber = {
        name,
        email,
        phoneNumber,
        seniority: selected,
        image: changedImg === imageValue ? null : changedImg,
        statusCheck: selectedStatus?._id,
      };
      if (newBarber?.name && newBarber?.email) {
        addEditBarber(newBarber);
      } else {
        setError(localization.BARBERS.errorFields);
      }
    }
  };
  const confirmMessageHandler = () => {
    resetForm();
    confirmHandler();
  };
  const confirmErrorMessageHandler = () => {
    setError(null);
  };

  const modalHandler = () => {
    setModalVisible(true);
  };
  const handleLocationSelect = (data) => {
    const senioritetyData = [...seniorityData];
    let activeSenioritet;
    senioritetyData.map((item) => {
      if (item._id === data._id) {
        activeSenioritet = data;
      }
    });

    setSelected(activeSenioritet);
  };

  const handleStatusNotificationSelect = (data) => {
    const statusData = [...statuses];
    let activeStatus;
    statusData.map((item) => {
      if (item._id === data._id) {
        activeStatus = data;
      }
    });

    setSelectedStatus(activeStatus);
  };

  const changePasswordHandler = () => {
    router.push({
      pathname: "/(z_auth)/changePassword",
      params: { email, changeProfile },
    });
  };

  const removeQuestion = (id) => {
    router.push({
      pathname: "/(tabs)/(03_settings)/removeBarber",
      params: { id },
    });
  };
  const modalStatusHandler = () => {
    setStatusChecking(true);
  };

  const statusLabel = localization.code === "sr" ? selectedStatus?.name?.nameLocal : selectedStatus?.name?.nameEn;

  return (
    <Screen mode="keyboard">
      {/* saved name, not the field being typed: the title changes only after saving */}
      <SubHeader title={editingId ? barberData?.name || localization.BARBERS.saveChanges : localization.BARBERS.submitAdd} />
      {isLoading === "getBarber" ? (
        <View style={s.skel}>
          <Skeleton width={120} height={120} radius={16} style={{ alignSelf: "center" }} />
          <Skeleton height={56} radius={8} />
          <Skeleton height={56} radius={8} />
          <Skeleton height={56} radius={8} />
        </View>
      ) : (
        <ScrollView ref={scrollRef} keyboardDismissMode="interactive" keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>
          {changedImg !== undefined && (
            <ImageCompress handlePickImage={selectedImgHandler} imageValue={changedImg} setImageValue={setChangedImg} />
          )}
          <Card style={s.form}>
            <BarbersInput
              autoFocus={!id}
              icon="user"
              label={localization.BARBERS.name}
              value={name}
              onChangeText={setName}
              onSubmitEditing={() => emailInputRef.current.focus()}
              ref={refName}
              returnKeyType="next"
            />
            <View onLayout={(e) => { emailLayoutY.current = e.nativeEvent.layout.y; }}>
              <BarbersInput
                icon="at"
                label={localization.BARBERS.email}
                value={email}
                autoCapitalize="none"
                onChangeText={handleEmailChange}
                keyboardType="email-address"
                error={emailError}
                returnKeyType="next"
                ref={emailInputRef}
                onSubmitEditing={() => phoneNumberInputRef.current?.focus()}
              />
            </View>
            <View onLayout={(e) => { phoneNumberLayoutY.current = e.nativeEvent.layout.y; }}>
              <BarbersInput
                icon="phone"
                label={localization.BARBERS.phoneNumber}
                value={phoneNumber}
                onChangeText={handlePhoneNumberChange}
                keyboardType="phone-pad"
                ref={phoneNumberInputRef}
                error={errorPhoneNumber}
                dataDetectorTypes="phoneNumber"
                placeholder="6x xxx xxxx"
              />
            </View>
            <InfoRow icon="check" label={localization.BARBERS.status} value={statusLabel} placeholder="—" onPress={modalStatusHandler} />
            <InfoRow icon="trophy" label={localization.BARBERS.seniority} value={selected?.title} placeholder="—" onPress={modalHandler} />
            {id ? (
              <InfoRow icon="scissors" label={localization.BARBERS.addServices} onPress={() => navigateToService(barberData)} />
            ) : null}
            {changeProfile === "1" ? (
              <InfoRow icon="eye" label={localization.BARBERS.changePassword} onPress={changePasswordHandler} />
            ) : null}
          </Card>
        </ScrollView>
      )}
      {isLoading !== "getBarber" && (
        <View style={[s.foot, { paddingBottom: 16 + insets.bottom }]}>
          <Button
            onPress={addBarber}
            loading={isLoading === "addEdit"}
            title={editingId ? localization.BARBERS.saveChanges : localization.BARBERS.submitAdd}
            disabled={emailError?.length > 0 || errorPhoneNumber?.length > 0 || passwordError?.length > 0 || validationData()}
          />
          {editingId && changeProfile !== "1" ? (
            <Button variant="danger" onPress={() => removeQuestion(id)} loading={isLoading === "remove"} title={localization.BARBERS.removeBtn} />
          ) : null}
        </View>
      )}

      <BarbersSeniority
        seniorityData={seniorityData}
        modalVisible={modalVisible && !isLoading}
        setModalVisible={setModalVisible}
        selected={selected}
        handleLocationSelect={handleLocationSelect}
      />
      <BarbersStatuses
        statuses={statuses}
        modalVisible={statusChecking && !isLoading}
        setModalVisible={setStatusChecking}
        selected={selectedStatus}
        handleStatusSelect={handleStatusNotificationSelect}
      />
      <MessageDialog
        isOpen={isMessage}
        icon={<Icon name="check" size={48} color="success" />}
        onConfirm={confirmMessageHandler}
        buttonText={localization.BUTTONS.ok}
        title={message}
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
}

const useStyles = makeStyles(() => ({
  content: { paddingBottom: 24 },
  skel: { padding: 16, gap: 12 },
  form: { padding: 0, overflow: "hidden" },
  foot: { paddingHorizontal: 16, paddingTop: 8, gap: 8 },
}));
