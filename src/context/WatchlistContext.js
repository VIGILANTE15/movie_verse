import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { getJSON, setJSON } from '../services/storage';
import { compactMovie } from '../utils/movie';

const WatchlistContext = createContext(null);

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    getJSON(STORAGE_KEYS.watchlist, []).then(setWatchlist);
  }, []);

  const persist = async (nextWatchlist) => {
    setWatchlist(nextWatchlist);
    await setJSON(STORAGE_KEYS.watchlist, nextWatchlist);
  };

  const addWatchlist = async (movie) => {
    if (watchlist.some((item) => item.id === movie.id)) return;
    await persist([compactMovie(movie), ...watchlist]);
  };

  const removeWatchlist = async (movieId) => {
    await persist(watchlist.filter((movie) => movie.id !== movieId));
  };

  const isInWatchlist = (movieId) => watchlist.some((movie) => movie.id === movieId);

  const value = useMemo(
    () => ({ watchlist, addWatchlist, removeWatchlist, isInWatchlist }),
    [watchlist],
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
};

export const useWatchlist = () => useContext(WatchlistContext);
