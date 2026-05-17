import request from './httpClient.js';

export const fetchMovieGenres = () =>
  request('/genre/movie/list', { language: 'en' });

export const fetchTVGenres = () =>
  request('/genre/tv/list', { language: 'en' });