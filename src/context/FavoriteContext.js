import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { getJSON, setJSON } from '../services/storage';
import { compactMovie } from '../utils/movie';

const FavoriteContext = createContext(null);

export const FavoriteProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    getJSON(STORAGE_KEYS.favorites, []).then(setFavorites);
  }, []);

  const persist = async (nextFavorites) => {
    setFavorites(nextFavorites);
    await setJSON(STORAGE_KEYS.favorites, nextFavorites);
  };

  const addFavorite = async (movie) => {
    if (favorites.some((item) => item.id === movie.id)) return;
    await persist([compactMovie(movie), ...favorites]);
  };

  const removeFavorite = async (movieId) => {
    await persist(favorites.filter((movie) => movie.id !== movieId));
  };

  const isFavorite = (movieId) => favorites.some((movie) => movie.id === movieId);

  const value = useMemo(
    () => ({ favorites, addFavorite, removeFavorite, isFavorite }),
    [favorites],
  );

  return <FavoriteContext.Provider value={value}>{children}</FavoriteContext.Provider>;
};

export const useFavorites = () => useContext(FavoriteContext);
