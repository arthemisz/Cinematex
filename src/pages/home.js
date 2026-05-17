import { fetchNowPlaying, fetchTrending as fetchTrendingMovies } from '../api/movieService.js';
import { fetchTrending as fetchTrendingTV } from '../api/seriesService.js';
import { fetchTrending as fetchTrendingPeople } from '../api/peopleService.js';
import { createHero } from '../components/Hero.js';
import { createCard } from '../components/Card.js';
import { createSection } from '../components/Section.js';

export default async function renderHomePage() {
  const main = document.createElement('main');

  try {
    const nowPlaying = await fetchNowPlaying();

    // Hero carousel – full background images
    const hero = createHero(nowPlaying.results.slice(0, 5), (movie) => {
      const slide = document.createElement('div');
      slide.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path})`;
      slide.innerHTML = `
        <div class="card-info">
          <h3>${movie.title}</h3>
          <p> ★ ${movie.vote_average.toFixed(1)}</p>
        </div>
      `;
      return slide;
    });
    main.appendChild(hero);

    // Trending Movies
    const trendingMovies = await fetchTrendingMovies();
    const movieCards = trendingMovies.results.slice(0, 10).map(m =>
      createCard({ id: m.id, title: m.title, posterPath: m.poster_path, voteAverage: m.vote_average, overview: m.overview, releaseDate: m.release_date })
    );
    main.appendChild(createSection('Trending Movies', movieCards));

    // Trending Series
    const trendingTV = await fetchTrendingTV();
    const tvCards = trendingTV.results.slice(0, 10).map(s =>
     createCard({ 
      id: s.id, 
      title: s.name, 
      posterPath: s.poster_path, 
      voteAverage: s.vote_average, 
      overview: s.overview, 
      releaseDate: s.release_date })
    );
    main.appendChild(createSection('Trending Series', tvCards));

    // Trending People
    const trendingPeople = await fetchTrendingPeople();
    const peopleCards = trendingPeople.results.slice(0, 10).map(p =>
      createCard({ id: p.id, title: p.name, posterPath: p.profile_path, type: 'person' })
    );
    main.appendChild(createSection('Trending Celebrities', peopleCards));

  } catch (error) {
    main.innerHTML = `<p class="error">Failed to load homepage content. Please try again later.</p>`;
    console.error(error);
  }

  return main;
}