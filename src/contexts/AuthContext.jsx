/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useCallback, useEffect, useState } from "react";
import * as authApi from "../api/authApi";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await authApi.login({ email, password });
      setUser(data.user);
      setAccessToken(data.accessToken);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
      setAccessToken(null);
    }
  };

  const refreshAccessToken = useCallback(async () => {
    try {
      setRefreshing(true);
      const { data } = await authApi.refreshToken();
      setAccessToken(data.accessToken);
      setUser(data.user);
      return data.accessToken;
    } catch (err) {
      setUser(null);
      setAccessToken(null);
      throw err;
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    refreshAccessToken();
  }, [refreshAccessToken]);

  const value = {
    user,
    setUser,
    accessToken,
    setAccessToken,
    loading,
    refreshing,
    login,
    logout,
    refreshAccessToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
