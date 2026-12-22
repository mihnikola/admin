import { get, getData, post, put } from "@/api/apiService";
import { getStorage, removeStorage, saveStorage } from "@/helpers/token";
import { saveOtpParamsStorage } from "@/helpers/verificationOtpParams";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

import NotificationService from "@/services/NotificationService";
import { createContext, useContext, useEffect, useState } from "react";
import { useLocalization } from "./LocalizationContext";
import { getExpoTokenStorage } from "@/helpers/expoToken";

// Create the context with a default value of false
export const AuthContext = createContext(/** @type {any} */ (null));

export const useAuth = () => {
  return useContext(AuthContext);
};

// Provider component
export const AuthProvider = ({ children }) => {

  const [initialToken, setInitialToken] = useState(null);
  const [isToken, setIsToken] = useState(null);
  const [isLoading, setIsLoading] = useState(null);
  const [isMessage, setIsMessage] = useState(false);
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);
  const [loadingLogin, setLoadingLogin] = useState(null);

  const [success, setSuccess] = useState(null);
  const [message, setMessage] = useState(null);

  const { localization } = useLocalization();



  const fetchUserData = async () => {
    setIsLoading("fetchUserData");
    setError(null);
    try {
      const response = await get(`/admin/users/employerData/${isToken}`);
      if (response.status === 200) {
        setUserData(response.data);
      }
    } catch (err) {
      if (err.message.includes("404")) {
        setError(localization.SERVER_RESPONSE.notFound);
      } else {
        setError(localization.SERVER_RESPONSE.error);
      }
    } finally {
      setIsLoading(null);

      setLoadingLogin(null);
    }
  };
  const getTokenData = async () => {
    await getStorage().then((res) => {
      if (res) {
        setIsToken(res);
      } else {
        setIsToken(null);
      }
    });
  };

  const removeTokenData = async () => {
    await removeStorage().then((res) => {
      if (res) {
        setIsToken(null);
      }
    });
  };

  const logoutHandler = async () => {
    console.log("logoutHandler prvo");

    try {
      //ovde mora da se obrise iz collection firebase njegov token
      const x = await removeStorage();
      setIsMessage(false);
      setIsToken(null);
      setIsLoading(null);
      setUserData(null);
      router.replace("/(z_auth)");
    } catch (error) {
      setError(error);
    }
  };

  const logoutFirebase = async () => {
    setIsLoading("logout");
    try {
      if (isToken) {
        console.log("logoutFirebase++ pre poziva", isToken);
        const response = await post("/admin/users/logout", { token: isToken });
        if (response.status === 200) {
          await logoutHandler();
        }
      } else {
        router.push("/(z_auth)");
      }
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(null);
    }
  };

  const onPressHandler = (data) => {
    if (data === "1") {
      router.push("/(tabs)/(04_settings)/infoUserProfile");
    }
    if (data === "2") {
      router.push("/(tabs)/(04_settings)/languageChange");
    }
    if (data === "100") {
      router.push("/(tabs)/(04_settings)/infoApp");
    }
    if (data === "200") {
      router.push("/(tabs)/(04_settings)/infoPrivacy");
    }
    if (data === "900") {
      router.push("/(tabs)/(04_settings)/infoHelpCenter");
    }
    if (data === "6") {
      setIsMessage(true);
    }
  };
  useEffect(() => {
    getInitialTokenData();
    getTokenData();
    if (isToken) {
      setTimeout(async () => {
        await fetchUserData();
      }, 500);
    }
  }, [isToken]);

  //initial Token screen
  const addInitialTokenData = async () => {
    const valueToStore = { name: "John Doe", age: 30 };
    await AsyncStorage.setItem("initialToken", JSON.stringify(valueToStore));
    setInitialToken(valueToStore);
  };
  const getInitialTokenData = async () => {
    await AsyncStorage.getItem("initialToken").then((res) => {
      if (res) {
        setInitialToken(res);
      }
      setIsLoading(null);
    });
  };

  const getFcmToken = async () => {
    const fcmToken = await NotificationService.getFCMToken();

    await getTokenData();

    if (!fcmToken || fcmToken === "") {
      setIsMessage(true);
      setError("nema fcm token");
      return;
    }
    try {
      const responseData = await put("/admin/users/upgradeToken", {
        tokenData: fcmToken,
      });
      console.log("Novi FCM token response ", responseData);

      // setIsMessage(true);
    } catch (err) {
      console.log("Greška pri čuvanju novog tokena:", err);
    }
  };
  const confirmHandler = async () => {
    setIsMessage(false);

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)/(01_home)");

      setTimeout(async () => {
        await getFcmToken();
      }, 500);
    }
  };

  const loginAdmin = async (email, password) => {
    setLoadingLogin("login");
    setError(null);

    // const fcmToken = await NotificationService.listenToTokenRefresh();
    // const fcmToken = await NotificationService.listenToTokenRefresh();
    // const expoToken = await getExpoTokenStorage();

    if (!email || !password) {
      setLoadingLogin(null);
      setIsMessage(true);
      setError(localization.LOGIN.error);
      return;
    }
    try {
      const responseData = await post("/admin/users/login", {
        email,
        password,
      });
      setIsMessage(true);
      if (responseData.status === 201) {
        setError(localization.DETERMINATION.error);
      }
      if (responseData.status === 200) {
        saveStorage(responseData.token);
        setSuccess(localization.LOGIN.success);
      }
    } catch (err) {
      console.log("errxxx", err);
      if (err.status === 304) {
        setIsMessage(true);

        setError(localization.LOGIN.errorFields);
      }
      if (err.status === 400) {
        setIsMessage(true);

        setError(localization.LOGIN.errorPass);
      }
      // if (err.status === 403) {
      //   setError(localization.DETERMINATION.error);
      // }
      if (err.status === 500) {
        setIsMessage(true);

        setError(err);
      }
    } finally {
      setLoadingLogin(null);
    }
  };

  const logoutUnAuthorizedUser = async () => {
    await removeStorage();
  }

  const removeInitialTokenData = async () => {
    await AsyncStorage.removeItem("initialToken");
  };
  return (
    <AuthContext.Provider
      value={{
        getInitialTokenData,
        removeInitialTokenData,
        addInitialTokenData,
        initialToken,
        isLoading,
        getTokenData,
        removeTokenData,
        isToken,
        logoutFirebase,
        onPressHandler,
        setIsMessage,
        isMessage,
        userData,
        fetchUserData,
        error,
        loginAdmin,
        success,
        message,
        loadingLogin,
        confirmHandler,
        setIsLoading,
        logoutUnAuthorizedUser
      }}

    >
      {children}
    </AuthContext.Provider>
  );
};
