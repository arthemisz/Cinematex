import request from './httpClient.js';

export const fetchNowPlaying = (page = 1) =>
  request('/movie/now_playing', { language: 'en-US', page });

export const fetchPopular = (page = 1) =>
  request('/movie/popular', { language: 'en-US', page });

export const fetchTrending = () =>
  request('/trending/movie/week');

export const fetchByGenre = (genreId, page = 1) =>
  request('/discover/movie', { with_genres: genreId, page, language: 'en-US' });

export const fetchMovieDetails = (id) =>
  request(`/movie/${id}`, { language: 'en-US' });
export const searchMovies = (query, page = 1) =>
  request('/search/movie', { query, page, language: 'en-US' });