export function createCard({ id, title, posterPath, voteAverage, overview, releaseDate, type = 'movie' }) {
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
      ${voteAverage !== undefined ? `<p> ★ ${voteAverage.toFixed(1)}</p>` : ''}
    </div>
  `;

  card.style.cursor = 'pointer';

  // Click to show modal with details
  card.addEventListener('click', () => {
    showModal({ id, title, posterPath, voteAverage, overview, releaseDate, type });
  });

  return card;
}

// Modal function
function showModal({ id, title, posterPath, voteAverage, overview, releaseDate, type }) {
  // Remove existing modal if any
  const existingModal = document.querySelector('.modal-overlay');
  if (existingModal) existingModal.remove();

  const imgSrc = posterPath
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const typeLabel = type === 'tv' ? 'TV Series' : type === 'person' ? 'Person' : 'Movie';

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal-content">
      <button class="modal-close">&times;</button>
      <img src="${imgSrc}" alt="${title}" class="modal-img" />
      <div class="modal-info">
        <span class="modal-type">${typeLabel}</span>
        <h2>${title}</h2>
        ${voteAverage !== undefined ? `<p class="modal-rating"> ✯ ${voteAverage.toFixed(1)} / 10</p>` : ''}
        ${releaseDate ? `<p class="modal-date">📅 ${releaseDate}</p>` : ''}
        <p class="modal-overview">${overview || 'No description available.'}</p>
      </div>
    </div>
  `;

  // Close on X button
  overlay.querySelector('.modal-close').addEventListener('click', () => {
    overlay.remove();
  });

  // Close on background click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });

  // Close on Escape key
  const escHandler = (e) => {
    if (e.key === 'Escape') {
      overlay.remove();
      document.removeEventListener('keydown', escHandler);
    }
  };
  document.addEventListener('keydown', escHandler);

  document.body.appendChild(overlay);
}