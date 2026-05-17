import request from './httpClient.js';

export const fetchTrending = () =>
  request('/trending/person/week');

export const fetchPopular = (page = 1) =>
  request('/person/popular', { language: 'en-US', page });

export const fetchPersonDetails = (id) =>
  request(`/person/${id}`, { language: 'en-US' });