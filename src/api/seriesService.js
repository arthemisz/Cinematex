import request from './httpClient.js';

export const fetchOnTheAir = (page = 1) =>
  request('/tv/on_the_air', { language: 'en-US', page });

export const fetchPopular = (page = 1) =>
  request('/tv/popular', { language: 'en-US', page });

export const fetchTrending = () =>
  request('/trending/tv/week');

export const fetchByGenre = (genreId, page = 1) =>
  request('/discover/tv', { with_genres: genreId, page, language: 'en-US' });

export const fetchTVDetails = (id) =>
  request(`/tv/${id}`, { language: 'en-US' });