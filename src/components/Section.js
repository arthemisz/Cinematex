export function createSection(title, cards) {
  const section = document.createElement('section');
  section.className = 'trending-section';

  const heading = document.createElement('h2');
  heading.textContent = title;
  section.appendChild(heading);

  const grid = document.createElement('div');
  grid.className = 'card-grid';
  cards.forEach(card => grid.appendChild(card));
  section.appendChild(grid);

  return section;
}