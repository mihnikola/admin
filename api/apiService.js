// src/api/apiService.js
import { getLanguageValue } from "@/helpers/language";
import { serverLanguage } from "@/lib/languages";
import { getStorage } from "@/helpers/token";
import axios from "axios";
import { showGlobalMessage } from "@/helpers/error-handler";

const instance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10000, // Adjust as needed
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to inject the token and timezone
instance.interceptors.request.use(
  async (config) => {
    const token = await getStorage();
    const languageValue = await getLanguageValue();
    const timeZoneValue = Intl.DateTimeFormat().resolvedOptions().timeZone;

    const tenantId = process.env.EXPO_PUBLIC_TENANT_ID;

    if (!tenantId) {
      throw new Error("EXPO_PUBLIC_TENANT_ID is not configured");
    }


    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (timeZoneValue) {
      config.headers["Time-Zone"] = timeZoneValue;
    }
    // the backend only has sr/en; other app languages talk to it in English
    config.headers["Language"] = serverLanguage(languageValue);
    config.headers["X-Tenant-Id"] = tenantId;

    return config;
  },
  (error) => {
    console.error("Request Interceptor Error:", error);
    return Promise.reject(error);
  },
);

// Response interceptor to handle errors globally (optional)
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data?.message) {
      if (error.response.data.code === "UNAUTHORIZED_TOKEN") {
        showGlobalMessage({
          type: "UNAUTHORIZED_TOKEN",
        });
      }
      if (error.response.data.code === "ACCOUNT_DELETED") {
        showGlobalMessage({
          type: "ACCOUNT_DELETED",
        });
      }
    }
    // Always reject: network/config errors (no response) used to resolve as `undefined`,
    // which surfaced as "Cannot read property 'data' of undefined" and hid the real cause.
    return Promise.reject(error);
  },
);

const get = async (url, config = {}) => {
  try {
    const response = await instance.get(url, config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

const getData = async (url, data, config = {}) => {
  try {
    const response = await instance.get(url, {
      ...config,
      params: data,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

const post = async (url, data, config = {}) => {
  try {
    const response = await instance.post(url, data, config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

const put = async (url, data, config = {}) => {
  try {
    const response = await instance.put(url, data, config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

const patch = async (url, data, config = {}) => {
  try {
    const response = await instance.patch(url, data, config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

const del = async (url, config = {}) => {
  try {
    const response = await instance.delete(url, config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export { del as delete, get, getData, patch, post, put };
