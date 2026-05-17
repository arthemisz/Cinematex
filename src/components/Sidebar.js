export function createGenreSidebar(genres, activeGenreId, onGenreSelect) {
  const aside = document.createElement('aside');
  aside.className = 'genre-sidebar';

  const title = document.createElement('h3');
  title.textContent = 'Genres';
  aside.appendChild(title);

  const list = document.createElement('ul');

  // Keep track of all list items
  const listItems = [];

  genres.forEach(genre => {
    const li = document.createElement('li');
    li.textContent = genre.name;
    li.dataset.genreId = genre.id;
    
    // Set initial active state
    if (genre.id === activeGenreId) {
      li.classList.add('active');
    }

    li.addEventListener('click', () => {
      // Remove active from ALL items
      listItems.forEach(item => item.classList.remove('active'));
      
      // Add active to clicked item
      li.classList.add('active');
      
      // Call the callback with the selected genre ID
      onGenreSelect(genre.id);
    });

    listItems.push(li);
    list.appendChild(li);
  });

  aside.appendChild(list);
  return aside;
}