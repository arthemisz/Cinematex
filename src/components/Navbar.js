export function renderNavbar() {
  const nav = document.createElement('nav');
  nav.className = 'navbar';

  // Logo (top left)
  const logo = document.createElement('a');
  logo.href = '#home';
  logo.className = 'logo';
  logo.innerHTML = `🎬 <span>CinemaExplorer</span>`;

  // Nav links
  const linksList = document.createElement('ul');
  linksList.className = 'nav-links';
  ['Home', 'Movies', 'Series', 'Celebrities'].forEach(page => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${page.toLowerCase()}`;
    a.textContent = page;
    li.appendChild(a);
    linksList.appendChild(li);
  });

  // Theme toggle button
  const themeBtn = document.createElement('button');
  themeBtn.className = 'theme-toggle';
  themeBtn.setAttribute('aria-label', 'Toggle dark mode');
  themeBtn.innerHTML = '🌙';  // default moon icon
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeBtn.innerHTML = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // Set initial icon based on saved preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeBtn.innerHTML = '☀️';
  }

  nav.appendChild(logo);
  nav.appendChild(linksList);
  nav.appendChild(themeBtn);
  return nav;
}