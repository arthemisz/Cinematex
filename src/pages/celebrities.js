import { fetchTrending, fetchPopular } from '../api/peopleService.js';
import { createHero } from '../components/Hero.js';
import { createCard } from '../components/Card.js';
import { createPagination } from '../components/Pagination.js';

export default async function renderCelebritiesPage() {
  const main = document.createElement('main');
  main.className = 'celebrities-page';

  try {
    const trending = await fetchTrending();

    // Hero carousel
    const hero = createHero(trending.results.slice(0, 5), (person) => {
      const slide = document.createElement('div');
      const imgUrl = person.profile_path
        ? `https://image.tmdb.org/t/p/original${person.profile_path}`
        : null;
      slide.style.backgroundImage = imgUrl
        ? `url(${imgUrl})`
        : 'linear-gradient(135deg, #667eea, #764ba2)';
      slide.innerHTML = `
        <div class="card-info">
          <h3>${person.name}</h3>
          <p>${person.known_for_department || 'Celebrity'}</p>
        </div>
      `;
      return slide;
    });
    main.appendChild(hero);

    // All Celebrities
    const sectionTitle = document.createElement('h2');
    sectionTitle.textContent = 'All Celebrities';
    main.appendChild(sectionTitle);

    const grid = document.createElement('div');
    grid.className = 'card-grid';
    main.appendChild(grid);

    const paginationContainer = document.createElement('div');
    paginationContainer.className = 'pagination-container';
    main.appendChild(paginationContainer);

    let currentPage = 1;

    async function loadPeople(page) {
      grid.innerHTML = '<p>Loading...</p>';
      try {
        const data = await fetchPopular(page);
        grid.innerHTML = '';
        data.results.forEach(person =>
          grid.appendChild(
            createCard({ id: person.id, title: person.name, posterPath: person.profile_path, type: 'person' })
          )
        );
        const pagination = createPagination(page, data.total_pages, async (newPage) => {
          currentPage = newPage;
          await loadPeople(newPage);
        });
        paginationContainer.innerHTML = '';
        paginationContainer.appendChild(pagination);
      } catch (error) {
        grid.innerHTML = '<p class="error">Failed to load celebrities.</p>';
      }
    }

    await loadPeople(currentPage);
  } catch (error) {
    main.innerHTML = '<p class="error">Failed to load celebrities page.</p>';
  }

  return main;
}