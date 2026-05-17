import { fetchNowPlaying, fetchByGenre, searchMovies } from '../api/movieService.js';
import { fetchMovieGenres } from '../api/genreService.js';
import { createHero } from '../components/Hero.js';
import { createCard } from '../components/Card.js';
import { createPagination } from '../components/Pagination.js';
import { createGenreSidebar } from '../components/Sidebar.js';

export default async function renderMoviesPage() {
  const main = document.createElement('main');
  main.className = 'movies-page';

  try {
    const nowPlaying = await fetchNowPlaying();

    const hero = createHero(nowPlaying.results.slice(0, 5), (movie) => {
      const slide = document.createElement('div');
      slide.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path})`;
      slide.innerHTML = `<div class="card-info"><h3>${movie.title}</h3><p> ✯ ${movie.vote_average.toFixed(1)}</p></div>`;
      return slide;
    });
    main.appendChild(hero);

    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'content-wrapper';

    const genresData = await fetchMovieGenres();
    const genres = genresData.genres;
    let currentGenre = genres[0]?.id || 28;
    let currentPage = 1;
    let currentSearchQuery = sessionStorage.getItem('searchQuery') || null;
    if (currentSearchQuery) sessionStorage.removeItem('searchQuery');

    const sidebar = createGenreSidebar(genres, currentSearchQuery ? null : currentGenre, async (genreId) => {
      currentGenre = genreId;
      currentPage = 1;
      currentSearchQuery = null;
      await updateMovies();
    });
    contentWrapper.appendChild(sidebar);

    const moviesGrid = document.createElement('div');
    moviesGrid.className = 'card-grid';
    const sectionTitle = document.createElement('h2');
    const genreSection = document.createElement('section');
    genreSection.className = 'genre-movies';
    genreSection.appendChild(sectionTitle);
    genreSection.appendChild(moviesGrid);
    contentWrapper.appendChild(genreSection);
    main.appendChild(contentWrapper);

    const paginationContainer = document.createElement('div');
    paginationContainer.className = 'pagination-container';
    main.appendChild(paginationContainer);

    async function updateMovies() {
      moviesGrid.innerHTML = '<p>Loading...</p>';
      try {
        const data = currentSearchQuery
          ? await searchMovies(currentSearchQuery, currentPage)
          : await fetchByGenre(currentGenre, currentPage);

        sectionTitle.textContent = currentSearchQuery
          ? `Results for "${currentSearchQuery}"`
          : `${genres.find(g => g.id === currentGenre)?.name || 'Movies'} Movies`;

        moviesGrid.innerHTML = '';
        if (data.results.length === 0) {
          moviesGrid.innerHTML = '<p>No results found.</p>';
        } else {
          data.results.forEach(movie =>
            moviesGrid.appendChild(createCard({
              id: movie.id, title: movie.title, posterPath: movie.poster_path,
              voteAverage: movie.vote_average, overview: movie.overview, releaseDate: movie.release_date
            }))
          );
        }

        paginationContainer.innerHTML = '';
        paginationContainer.appendChild(
          createPagination(currentPage, Math.min(data.total_pages, 500), async (page) => {
            currentPage = page;
            await updateMovies();
          })
        );
      } catch (error) {
        moviesGrid.innerHTML = '<p class="error">Failed to load movies.</p>';
      }
    }

    await updateMovies();
  } catch (error) {
    main.innerHTML = '<p class="error">Failed to load movies page.</p>';
  }

  return main;
}