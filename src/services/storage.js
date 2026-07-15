import AsyncStorage from '@react-native-async-storage/async-storage';

export const getJSON = async (key, fallback) => {
  const raw = await AsyncStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
};

export const setJSON = async (key, value) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const removeItem = async (key) => {
  await AsyncStorage.removeItem(key);
};
