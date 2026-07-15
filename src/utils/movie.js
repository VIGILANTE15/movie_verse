import { TMDB_IMAGE_URL } from '../constants/config';

export const posterUrl = (path) => (path ? `${TMDB_IMAGE_URL}${path}` : null);

export const compactMovie = (movie) => ({
  id: movie.id,
  title: movie.title || movie.name || 'Untitled',
  poster_path: movie.poster_path || null,
  vote_average: movie.vote_average || 0,
  release_date: movie.release_date || '',
  overview: movie.overview || '',
});

export const isNetworkError = (error) => error?.isAxiosError && !error?.response;
