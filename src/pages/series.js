import { fetchOnTheAir, fetchByGenre } from '../api/seriesService.js';
import { fetchTVGenres } from '../api/genreService.js';
import { createHero } from '../components/Hero.js';
import { createCard } from '../components/Card.js';
import { createPagination } from '../components/Pagination.js';
import { createGenreSidebar } from '../components/Sidebar.js';

export default async function renderSeriesPage() {
  const main = document.createElement('main');
  main.className = 'series-page';

  try {
    const onAir = await fetchOnTheAir();

    // Hero carousel
    const hero = createHero(onAir.results.slice(0, 5), (show) => {
      const slide = document.createElement('div');
      slide.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${show.backdrop_path || show.poster_path})`;
      slide.innerHTML = `
        <div class="card-info">
          <h3>${show.name}</h3>
          <p>✪ ${show.vote_average.toFixed(1)}</p>
        </div>
      `;
      return slide;
    });
    main.appendChild(hero);

    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'content-wrapper';

    const genresData = await fetchTVGenres();
    const genres = genresData.genres;
    let currentGenre = genres[0]?.id || 18;
    let currentPage = 1;

    const sidebar = createGenreSidebar(genres, currentGenre, async (genreId) => {
      currentGenre = genreId;
      currentPage = 1;
      await updateSeries();
    });
    contentWrapper.appendChild(sidebar);

    const seriesGrid = document.createElement('div');
    seriesGrid.className = 'card-grid';
    const genreSection = document.createElement('section');
    genreSection.className = 'genre-series';
    genreSection.appendChild(seriesGrid);
    contentWrapper.appendChild(genreSection);

    main.appendChild(contentWrapper);

    const paginationContainer = document.createElement('div');
    paginationContainer.className = 'pagination-container';
    main.appendChild(paginationContainer);

    async function updateSeries() {
      seriesGrid.innerHTML = '<p>Loading...</p>';
      try {
        const data = await fetchByGenre(currentGenre, currentPage);
        seriesGrid.innerHTML = '';
        data.results.forEach(show =>
          seriesGrid.appendChild(
            createCard({ id: show.id, title: show.name, posterPath: show.poster_path, voteAverage: show.vote_average, overview: show.overview, releaseDate: show.first_air_date, type: 'tv' })
          )
        );
        const pagination = createPagination(currentPage, data.total_pages, async (page) => {
          currentPage = page;
          await updateSeries();
        });
        paginationContainer.innerHTML = '';
        paginationContainer.appendChild(pagination);
      } catch (error) {
        seriesGrid.innerHTML = '<p class="error">Failed to load series.</p>';
      }
    }

    await updateSeries();
  } catch (error) {
    main.innerHTML = `<p class="error">Failed to load series page.</p>`;
  }

  return main;
}