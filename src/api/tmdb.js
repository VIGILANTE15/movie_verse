import axios from 'axios';
import { TMDB_API_KEY, TMDB_BASE_URL } from '../constants/config';

const tmdb = axios.create({
  baseURL: TMDB_BASE_URL,
  timeout: 12000,
});

// Semua request TMDB dipusatkan di file ini agar screen tidak memegang detail networking.
tmdb.interceptors.request.use((config) => ({
  ...config,
  params: {
    api_key: TMDB_API_KEY,
    language: 'en-US',
    ...config.params,
  },
}));

const requireApiKey = () => {
  if (!TMDB_API_KEY) {
    const error = new Error('TMDB_API_KEY belum diatur. Tambahkan key di file .env lalu build ulang aplikasi.');
    error.code = 'TMDB_API_KEY_MISSING';
    throw error;
  }
};

export const getPopularMovies = async () => {
  requireApiKey();
  const { data } = await tmdb.get('/movie/popular');
  return data.results || [];
};

export const getTopRatedMovies = async () => {
  requireApiKey();
  const { data } = await tmdb.get('/movie/top_rated');
  return data.results || [];
};

export const getUpcomingMovies = async () => {
  requireApiKey();
  const { data } = await tmdb.get('/movie/upcoming');
  return data.results || [];
};

export const searchMovies = async (query) => {
  requireApiKey();
  if (!query.trim()) return [];
  const { data } = await tmdb.get('/search/movie', {
    params: { query: query.trim(), include_adult: false },
  });
  return data.results || [];
};

export const getMovieDetails = async (movieId) => {
  requireApiKey();
  const { data } = await tmdb.get(`/movie/${movieId}`);
  return data;
};
