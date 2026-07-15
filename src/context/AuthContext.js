import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { getJSON, removeItem, setJSON } from '../services/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const savedUser = await getJSON(STORAGE_KEYS.sessionUser, null);
        setUser(savedUser);
      } finally {
        setInitializing(false);
      }
    };

    loadSession();
  }, []);

  const login = async ({ email, password }) => {
    const users = await getJSON(STORAGE_KEYS.registeredUsers, []);
    const matchedUser = users.find((item) => item.email.toLowerCase() === email.toLowerCase());

    if (matchedUser && matchedUser.password !== password) {
      throw new Error('Password tidak sesuai.');
    }

    // Fake authentication: user boleh login lokal tanpa backend.
    const loggedInUser = matchedUser || {
      name: email.split('@')[0],
      email,
      password,
    };

    await setJSON(STORAGE_KEYS.sessionUser, loggedInUser);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = async ({ name, email, password }) => {
    const users = await getJSON(STORAGE_KEYS.registeredUsers, []);
    const exists = users.some((item) => item.email.toLowerCase() === email.toLowerCase());

    if (exists) {
      throw new Error('Email sudah terdaftar.');
    }

    const newUser = { name: name.trim(), email: email.trim(), password };
    await setJSON(STORAGE_KEYS.registeredUsers, [...users, newUser]);
    await setJSON(STORAGE_KEYS.sessionUser, newUser);
    setUser(newUser);
    return newUser;
  };

  const logout = async () => {
    await removeItem(STORAGE_KEYS.sessionUser);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isLoggedIn: Boolean(user),
      initializing,
      login,
      register,
      logout,
    }),
    [user, initializing],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
