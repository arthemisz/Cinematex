import { renderNavbar } from './components/Navbar.js';
import { renderFooter } from './components/Footer.js';
import renderHomePage from './pages/home.js';
import renderMoviesPage from './pages/movies.js';
import renderSeriesPage from './pages/series.js';
import renderCelebritiesPage from './pages/celebrities.js';
import renderDetailsPage from './pages/details.js';

const app = document.getElementById('app');

function navigateTo(renderFunction, ...args) {
  app.innerHTML = '';
  app.appendChild(renderNavbar());

  const pageContainer = document.createElement('div');
  pageContainer.id = 'page-content';
  app.appendChild(pageContainer);

  renderFunction(...args).then(content => {
    pageContainer.innerHTML = '';
    pageContainer.appendChild(content);
  });

  app.appendChild(renderFooter());
}

function handleRoute() {
  const hash = window.location.hash.slice(1) || 'home';
  const parts = hash.split('/');

  if (parts[0] === 'home') {
    navigateTo(renderHomePage);
  } else if (parts[0] === 'movies') {
    navigateTo(renderMoviesPage);
  } else if (parts[0] === 'series') {
    navigateTo(renderSeriesPage);
  } else if (parts[0] === 'celebrities') {
    navigateTo(renderCelebritiesPage);
  } else if (parts[0] === 'details' && parts.length === 3) {
    const [, type, id] = parts;
    navigateTo(renderDetailsPage, type, id);
  } else {
    // Default to home
    window.location.hash = '#home';
  }
}

window.addEventListener('hashchange', handleRoute);
handleRoute();