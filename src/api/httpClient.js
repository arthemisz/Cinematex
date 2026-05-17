import { BASE_URL, API_KEY } from './config.js';

export default async function request(endpoint, params = {}) {
  const url = new URL(`${BASE_URL}${endpoint}`);
  Object.entries(params).forEach(([key, value]) => url.searchParams.append(key, value));

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${API_KEY}`
    }
  };

  const res = await fetch(url, options);
  if (!res.ok) {
    throw new Error(`TMDB API error ${res.status}: ${res.statusText}`);
  }
  return res.json();
}