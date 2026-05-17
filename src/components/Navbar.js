export function renderNavbar() {
  const nav = document.createElement('nav');
  nav.className = 'navbar';

  // Logo (top left)
  const logo = document.createElement('a');
  logo.href = '#home';
  logo.className = 'logo';
  const logoImg = document.createElement('img');
  logoImg.src = '/trademark.svg';    // public folder files are served from root 
  logo.innerHTML = `<span>CinemaTex</span>`;
  logoImg.style.height = '50px';    // adjust size
  logoImg.style.width = 'auto';
  logo.appendChild(logoImg);

  const linksList = document.createElement('ul');
  linksList.className = 'nav-links';

  const pages = ['Home', 'Movies', 'Series', 'Celebrities'];
  pages.forEach(page => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${page.toLowerCase()}`;
    a.textContent = page;
    li.appendChild(a);
    linksList.appendChild(li);
  });

  // Highlight the active link based on current hash
  function updateActiveLink() {
    const hash = window.location.hash || '#home';
    const links = linksList.querySelectorAll('a');
    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === hash) {
        link.classList.add('active');
      }
    });
  }

  updateActiveLink();
  window.addEventListener('hashchange', updateActiveLink);

  nav.appendChild(logo);
  nav.appendChild(linksList);

    // Search bar
  const searchContainer = document.createElement('div');
  searchContainer.className = 'search-container';
  searchContainer.innerHTML = `
    <span class="search-icon">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
    </span>
    <input type="text" class="search-input" placeholder="Search movies..." aria-label="Search" />
  `;

  const searchInput = searchContainer.querySelector('.search-input');

  function doSearch() {
    const query = searchInput.value.trim();
    if (query.length > 1) {
      sessionStorage.setItem('searchQuery', query);
      if (window.location.hash === '#movies') {
        window.dispatchEvent(new Event('hashchange'));
      } else {
        window.location.hash = '#movies';
      }
    }
  }

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      doSearch();
    }
  });

  nav.appendChild(searchContainer);

  // Theme toggle
  const themeBtn = document.createElement('button');
  themeBtn.className = 'theme-toggle';
  themeBtn.setAttribute('aria-label', 'Toggle dark mode');
  themeBtn.innerHTML = '🌙';

  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeBtn.innerHTML = isDark ? '🐦‍🔥' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeBtn.innerHTML = '🐦‍🔥';
  }

  nav.appendChild(themeBtn);
  return nav;
}