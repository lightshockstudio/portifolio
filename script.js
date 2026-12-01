const cards = document.querySelectorAll('.case-card');
const slides = Array.from(cards).map(card => ({
  src: card.querySelector('img').getAttribute('src'),
  title: card.querySelector('h2').innerText
}));

let currentIndex = 0;
let isZoomed = false;

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbStage = document.getElementById('lb-stage');
const lbCounter = document.getElementById('lb-counter');
const lbCaption = document.getElementById('lb-caption');
const lbZoomBtn = document.getElementById('lb-zoom-btn');

function openLightbox(index) {
  currentIndex = index;
  resetZoom();
  updateLightbox();
  lightbox.classList.add('active');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lbStage.scrollLeft = 0;
  lbStage.scrollTop = 0;
}

function closeLightbox() {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  resetZoom();
}

function updateLightbox() {
  const item = slides[currentIndex];
  lbImg.src = item.src;
  lbCounter.textContent = `${currentIndex + 1} / ${slides.length}`;
  lbCaption.textContent = item.title;
  lbStage.scrollLeft = 0;
  lbStage.scrollTop = 0;
}

function changeSlide(step) {
  resetZoom();
  currentIndex = (currentIndex + step + slides.length) % slides.length;
  updateLightbox();
}

function toggleZoom() {
  isZoomed = !isZoomed;
  lbStage.classList.toggle('zoomed', isZoomed);
  lbZoomBtn.textContent = isZoomed ? 'Reduzir -' : 'Aproximar +';
}

function resetZoom() {
  isZoomed = false;
  lbStage.classList.remove('zoomed');
  lbZoomBtn.textContent = 'Aproximar +';
}

// Navegação limpa apenas pelo teclado (ESC e Setas)
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') changeSlide(1);
  if (e.key === 'ArrowLeft') changeSlide(-1);
});
