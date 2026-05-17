export function createPagination(currentPage, totalPages, onPageChange) {
  const container = document.createElement('div');
  container.className = 'pagination';

  const prevBtn = document.createElement('button');
  prevBtn.textContent = '←';
  prevBtn.disabled = currentPage <= 1;
  prevBtn.addEventListener('click', () => onPageChange(currentPage - 1));

  const nextBtn = document.createElement('button');
  nextBtn.textContent = '→';
  nextBtn.disabled = currentPage >= totalPages;
  nextBtn.addEventListener('click', () => onPageChange(currentPage + 1));

  const pageInfo = document.createElement('span');
  pageInfo.textContent = `Page ${currentPage} of ${totalPages > 500 ? 500 : totalPages}`; // TMDB max 500 pages

  container.append(prevBtn, pageInfo, nextBtn);
  return container;
}