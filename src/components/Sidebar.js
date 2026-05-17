export function createGenreSidebar(genres, activeGenreId, onGenreSelect) {
  const aside = document.createElement('aside');
  aside.className = 'genre-sidebar';

  const title = document.createElement('h3');
  title.textContent = 'Genres';
  aside.appendChild(title);

  const list = document.createElement('ul');
  genres.forEach(genre => {
    const li = document.createElement('li');
    li.textContent = genre.name;
    li.dataset.genreId = genre.id;
    if (genre.id === activeGenreId) li.classList.add('active');
    li.addEventListener('click', () => onGenreSelect(genre.id));
    list.appendChild(li);
  });

  aside.appendChild(list);
  return aside;
}