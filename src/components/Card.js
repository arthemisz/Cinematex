export function createCard({ id, title, posterPath, voteAverage, type = 'movie' }) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.id = id;
  card.dataset.type = type;

  const imgSrc = posterPath
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  card.innerHTML = `
    <img src="${imgSrc}" alt="${title}" loading="lazy" />
    <div class="card-info">
      <h3>${title}</h3>
      ${voteAverage !== undefined ? `<p>⭐ ${voteAverage.toFixed(1)}</p>` : ''}
    </div>
  `;

  card.addEventListener('click', () => {
    window.location.hash = `#details/${type}/${id}`;
  });

  return card;
}