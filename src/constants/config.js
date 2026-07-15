import Constants from 'expo-constants';

export const TMDB_API_KEY =
  Constants.expoConfig?.extra?.tmdbApiKey ||
  process.env.TMDB_API_KEY ||
  process.env.EXPO_PUBLIC_TMDB_API_KEY ||
  '';

export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_URL = 'https://image.tmdb.org/t/p/w500';
export const TMDB_BACKDROP_URL = 'https://image.tmdb.org/t/p/w780';
