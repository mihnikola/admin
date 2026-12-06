import { get, delete as deleteRequest, put, getData } from "@/api/apiService";
import { useAuth } from "@/contexts/AuthContext";
import { useBarbersStore } from "@/contexts/BarberContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import axios from "axios";
import { router } from "expo-router";
import { useEffect, useState } from "react";

const useBarbers = () => {
  const { barbersData, setBarbersData } = useBarbersStore();

  const [seniorityData, setSeniorityData] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [barberData, setBarberData] = useState(null);

  const [isLoading, setIsLoading] = useState(null);
  const [error, setError] = useState(null);
  const { localization } = useLocalization();
  const [isMessage, setIsMessage] = useState(false);
  const [message, setMessage] = useState(null);
  const { logoutFirebase, fetchUserData, userData } = useAuth();
  const [requestData, setRequestData] = useState(null);
  const [paramsData, setParamsData] = useState(null);

  const fetchAllBarbers = async () => {
    setIsLoading("get");
    setError(null);
    try {
      const response = await get("/admin/users/employers");
      if (response.status === 200) {
        setBarbersData(response.data);
      }
    } catch (err) {
      setError(localization.BARBERS.errorFetch);
    } finally {
      setIsLoading(null);
    }
  };

  const checkReservationIfExists = async (data) => {
    setRequestData(data);
    const { id, firedDate } = data;

    setIsLoading("checkReservation");
    setError(null);
    try {
      const response = await getData(`/admin/users/${id}/checkReservation`, {
        firedDate,
      });
      return response.status;
    } catch (errorData) {
      console.log("xxx", errorData);

      return errorData;
    } finally {
      setIsLoading(null);
    }
  };

  const removeBarber = async () => {
    const { id, firedDate } = requestData;
    setIsLoading("remove");
    setError(null);
    try {
      const response = await put(`/admin/users/${id}/softDelete`, {
        firedDate,
      });
      if (response.status === 200) {
        setIsMessage(true);
        setMessage(localization.BARBERS.delete);
        await fetchAllBarbers();
      }
    } catch (err) {
      setError(localization.BARBERS.errorFetch);
    } finally {
      setIsLoading(null);
    }
  };

  const fetchAllSeniority = async () => {
    // setIsLoading("get");
    setError(null);
    try {
      const response = await get("/seniority");
      if (response.status === 200) {
        setSeniorityData(response.data);
      }
    } catch (err) {
      setError(localization.BARBERS.errorFetch);
    } finally {
      // setIsLoading(null);
    }
  };

  const fetchAllStatusChecking = async () => {
    // setIsLoading("getStatuses");
    setError(null);
    try {
      const response = await get("/statusNotification");
      if (response.status === 200) {
        setStatuses(response.data);
      }
    } catch (err) {
      setError(localization.BARBERS.errorFetch);
    } finally {
      setIsLoading(null);
    }
  };

  const validateBarber = (data, localization) => {
    if (
      !data?.name ||
      !data?.phoneNumber ||
      !data?.seniority?._id ||
      !data?.email ||
      !data?.statusCheck
    ) {
      return localization.REGISTER.error;
    }
  };

  const addEditBarber = async (userData) => {
    const validationErrors = validateBarber(userData, localization);

    if (validationErrors && validationErrors?.length > 0) {
      setError(validationErrors);
      return;
    }

    setIsLoading("addEdit");
    setError(null);
    try {
      const formData = new FormData();

      if (userData?.name) formData.append("name", userData.name);
      if (userData?.password && userData?.password?.length > 0)
        formData.append("password", userData?.password);
      if (userData?.phoneNumber)
        formData.append("phoneNumber", userData.phoneNumber);
      if (userData?.seniority?._id)
        formData.append("seniority", userData.seniority._id);
      if (userData?.email) formData.append("email", userData.email);
      formData.append("statusCheck", userData?.statusCheck ?? false);

      if (userData?.image) {
        const filename = userData.image.split("/").pop();
        const ext = filename?.split(".").pop()?.toLowerCase();

        const mimeTypes = {
          png: "image/png",
          jpg: "image/jpeg",
          jpeg: "image/jpeg",
        };

        formData.append("image", {
          uri: userData.image,
          name: filename || "photo.jpg",
          type: mimeTypes[ext] || "image/jpeg",
        });
      } else {
        formData.append("image", null);
      }

      const isEdit = Boolean(userData?.id);
      const baseUrl = process.env.EXPO_PUBLIC_API_URL.replace(/\/$/, "");

      const url = isEdit
        ? `${baseUrl}/admin/users/${userData.id}`
        : `${baseUrl}/admin/users`;

      const method = isEdit ? "put" : "post";
      const tenantId = process.env.EXPO_PUBLIC_TENANT_ID;

      const response = await axios({
        method,
        url,
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
          "Language": localization.code,
          "X-Tenant-Id": tenantId
        },
      });
      if (response.status === 202) {
        setError(localization.BARBERS.errorExist);
        return;
      }
      if (
        (isEdit && response.status === 200) ||
        (!isEdit && response.status === 201)
      ) {
        setParamsData({ id: response?.data?.user?._id || response?.data?.barberId, name: userData?.name, isEdit })
        if (isEdit) {
          setIsMessage(true);
          setMessage(localization.BARBERS.edit);
          await fetchUserData();

        } else {
          setIsMessage(true);
          setMessage(localization.BARBERS.add);

        }
      }
      await fetchAllBarbers();

    } catch (err) {
      console.log("POST || PUT ERROR:", err?.response || err);
      setError(localization.BARBERS.errorFetch);
      setIsMessage(true);
    } finally {
      setIsLoading(null);
    }
  };

  const getBarberHandler = async (id, profile) => {
    setIsLoading("getBarber");
    setError(null);
    try {
      const response = await get(`/admin/users/employer/${id}`, { profile });

      if (response.status === 200) {
        const barberData = response.data;
        setBarberData(barberData);
        return barberData;
      }
    } catch (err) {
      setError(localization.BARBERS.errorFetch);
    } finally {
      setIsLoading(null);
    }
  };

  const startEditing = async (barber) => {
    router.push({
      pathname: "/(tabs)/(03_settings)/addBarbers",
      params: { id: barber._id },
    });
  };

  const confirmHandler = async () => {
    setIsMessage(false);

    const { id, name, isEdit } = paramsData;
    if (!isEdit) {

      router.push({
        pathname: "/(tabs)/(03_settings)/servicesBarbers",
        params: {
          id,
          name,
        },
      });
    } else {
      // router.dismiss(1);
      router.back();
    }

  };

  useEffect(() => {
    fetchAllBarbers();
  }, []);

  const navigateToService = (barber) => {
    router.push({
      pathname: "/(tabs)/(03_settings)/servicesBarbers",
      params: {
        id: barber.id,
        name: barber.name,
        image: barber.image,
        phoneNumber: barber?.phoneNumber,
        isEdit: true
      },
    });
  };

  return {
    isLoading,
    error,
    isMessage,
    setIsMessage,
    setMessage,
    message,
    addEditBarber,
    fetchAllBarbers,
    barberData,
    barbersData,
    removeBarber,
    confirmHandler,
    startEditing,
    getBarberHandler,
    fetchAllSeniority,
    seniorityData,
    fetchAllStatusChecking,
    statuses,
    checkReservationIfExists,
    setError,
    setIsMessage,
    navigateToService,
  };
};

export default useBarbers;
