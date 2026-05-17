export function createHero(items, createSlideCallback) {
  const hero = document.createElement('section');
  hero.className = 'hero-carousel';

  // Track for slides
  const track = document.createElement('div');
  track.className = 'hero-track';

  // Create all slides
  items.forEach((item, index) => {
    const slide = createSlideCallback(item);
    slide.classList.add('hero-slide');
    if (index === 0) slide.classList.add('active');
    track.appendChild(slide);
  });

  hero.appendChild(track);

  // Navigation arrows
  const leftBtn = document.createElement('button');
  leftBtn.className = 'hero-nav left';
  leftBtn.innerHTML = '‹';
  const rightBtn = document.createElement('button');
  rightBtn.className = 'hero-nav right';
  rightBtn.innerHTML = '›';

  hero.appendChild(leftBtn);
  hero.appendChild(rightBtn);

  // Dot indicators
  const dotsContainer = document.createElement('div');
  dotsContainer.className = 'hero-dots';
  items.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
  hero.appendChild(dotsContainer);

  let currentIndex = 0;
  let autoPlayTimer;
  const totalSlides = items.length;

  const slides = track.querySelectorAll('.hero-slide');
  const dots = dotsContainer.querySelectorAll('.dot');

  function goToSlide(index) {
    slides[currentIndex].classList.remove('active');
    dots[currentIndex].classList.remove('active');

    currentIndex = index;
    if (currentIndex >= totalSlides) currentIndex = 0;
    if (currentIndex < 0) currentIndex = totalSlides - 1;

    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(nextSlide, 10000); // 10 seconds
  }

  function stopAutoPlay() {
    clearInterval(autoPlayTimer);
  }

  leftBtn.addEventListener('click', () => {
    prevSlide();
    startAutoPlay(); // reset timer
  });

  rightBtn.addEventListener('click', () => {
    nextSlide();
    startAutoPlay();
  });

  // Pause on hover
  hero.addEventListener('mouseenter', stopAutoPlay);
  hero.addEventListener('mouseleave', startAutoPlay);

  // Touch swipe support (optional, basic)
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    stopAutoPlay();
  });
  track.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) { // min swipe distance
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    startAutoPlay();
  });

  // Start auto-rotation
  startAutoPlay();

  return hero;
}