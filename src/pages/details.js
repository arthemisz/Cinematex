import { fetchMovieDetails } from '../api/movieService.js';
import { fetchTVDetails } from '../api/seriesService.js';
import { fetchPersonDetails } from '../api/peopleService.js';

export default async function renderDetailsPage(type, id) {
  const main = document.createElement('main');
  main.className = 'details-page';

  try {
    let data;
    if (type === 'movie') data = await fetchMovieDetails(id);
    else if (type === 'tv') data = await fetchTVDetails(id);
    else if (type === 'person') data = await fetchPersonDetails(id);
    else throw new Error('Invalid type');

    const imgSrc = data.poster_path || data.profile_path
      ? `https://image.tmdb.org/t/p/w500${data.poster_path || data.profile_path}`
      : 'https://via.placeholder.com/500x750?text=No+Image';

    main.innerHTML = `
      <div class="detail-header">
        <img src="${imgSrc}" alt="${data.title || data.name}" />
        <div class="detail-info">
          <h1>${data.title || data.name}</h1>
          <p>${data.overview || data.biography || 'No description available.'}</p>
          <p><strong>Release Date:</strong> ${data.release_date || data.first_air_date || 'N/A'}</p>
          <p><strong>Rating:</strong> ${data.vote_average ? '⭐ ' + data.vote_average : 'N/A'}</p>
        </div>
      </div>
    `;
  } catch (error) {
    main.innerHTML = '<p class="error">Failed to load details.</p>';
  }

  return main;
}