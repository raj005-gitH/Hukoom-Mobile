import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api, { setAuthToken } from '../services/api';

const AUTH_STORAGE_KEY = 'hukoom.auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const rawSession = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
        if (!rawSession) {
          return;
        }

        const session = JSON.parse(rawSession);
        setToken(session.token);
        setUser(session.user);
        setAuthToken(session.token);
      } finally {
        setIsBootstrapping(false);
      }
    };

    restoreSession();
  }, []);

  const persistSession = useCallback(async (session) => {
    setToken(session.token);
    setUser(session.user);
    setAuthToken(session.token);
    await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  }, []);

  const register = useCallback(
    async (payload) => {
      const { data } = await api.post('/auth/register', payload);
      await persistSession(data);
    },
    [persistSession]
  );

  const login = useCallback(
    async (payload) => {
      const { data } = await api.post('/auth/login', payload);
      await persistSession(data);
    },
    [persistSession]
  );

  const logout = useCallback(async () => {
    setToken(null);
    setUser(null);
    setAuthToken(null);
    await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const updateUser = useCallback(
    async (nextUser) => {
      setUser(nextUser);
      const nextSession = { token, user: nextUser };
      await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextSession));
    },
    [token]
  );

  const value = useMemo(
    () => ({
      user,
      token,
      isBootstrapping,
      isAuthenticated: Boolean(token),
      register,
      login,
      logout,
      updateUser
    }),
    [isBootstrapping, login, logout, register, token, updateUser, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
};
