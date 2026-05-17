export function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';

  // FAQ Section
  const faqSection = document.createElement('div');
  faqSection.className = 'faq-section';
  faqSection.innerHTML = '<h3>Frequently Asked Questions</h3>';

  const faqList = document.createElement('div');
  faqList.className = 'faq-list';

  const faqs = [
    { q: 'What is CinemaExplorer?', a: 'A discovery platform for movies, TV series, and celebrities, powered by TMDB.' },
    { q: 'Is it free?', a: 'Yes, completely free. We use the TMDB public API.' },
    { q: 'How often is data updated?', a: 'Trending content refreshes daily. New releases appear in real time.' },
    { q: 'Can I contribute?', a: 'Absolutely! Check out our GitHub repository to get involved.' }
  ];

  faqs.forEach(faq => {
    const details = document.createElement('details');
    details.className = 'faq-item';
    details.innerHTML = `<summary>${faq.q}</summary><p>${faq.a}</p>`;
    faqList.appendChild(details);
  });

  faqSection.appendChild(faqList);
  footer.appendChild(faqSection);

  // Social Icons
  const socialSection = document.createElement('div');
  socialSection.className = 'social-section';
  socialSection.innerHTML = '<h4>Connect with us</h4>';

  const iconsContainer = document.createElement('div');
  iconsContainer.className = 'social-icons';

  // ––– CHANGE THESE URLS TO YOUR OWN –––
  const socials = [
    { name: 'GitHub',   url: 'https://github.com/your-username',       icon: 'github' },
    { name: 'YouTube',  url: 'https://youtube.com/@yourchannel',       icon: 'youtube' },
    { name: 'Instagram',url: 'https://instagram.com/yourhandle',       icon: 'instagram' },
    { name: 'Gmail',    url: 'mailto:your.email@gmail.com',            icon: 'gmail' }
  ];

  const icons = {
    github:    `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`,
    youtube:   `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
    gmail:     `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg>`
  };

  socials.forEach(social => {
    const a = document.createElement('a');
    a.href = social.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'social-icon';
    a.setAttribute('aria-label', social.name);
    a.innerHTML = icons[social.icon];
    iconsContainer.appendChild(a);
  });

  socialSection.appendChild(iconsContainer);
  footer.appendChild(socialSection);

  // Copyright
  const copyright = document.createElement('p');
  copyright.className = 'copyright';
  copyright.innerHTML = '&copy; 2025 Cinema Explorer. Built with ❤️ by You.';
  footer.appendChild(copyright);

  return footer;
}