const IMAGES = [
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png', bg: '#F4845F', panel: '#F79B7F' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png', bg: '#6BBF7A', panel: '#85CC92' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png', bg: '#E882B4', panel: '#ED9DC4' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png', bg: '#6EB5FF', panel: '#8DC4FF' }
];

// Preload
IMAGES.forEach(i => { const im = new Image(); im.src = i.src; });

const stage = document.getElementById('stage');
const carousel = document.getElementById('carousel');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let activeIndex = 0;
let isAnimating = false;
const DURATION = 650;

// Build figures
const figs = IMAGES.map((img, i) => {
  const el = document.createElement('img');
  el.src = img.src;
  el.className = 'fig';
  el.alt = `Figurine ${i + 1}`;
  el.dataset.index = i;
  carousel.appendChild(el);
  return el;
});

function render() {
  const n = IMAGES.length;
  const center = activeIndex;
  const left = (activeIndex + n - 1) % n;
  const right = (activeIndex + 1) % n;
  const back = (activeIndex + 2) % n;

  figs.forEach((el, i) => {
    el.classList.remove('center', 'left', 'right', 'back');
    if (i === center) el.classList.add('center');
    else if (i === left) el.classList.add('left');
    else if (i === right) el.classList.add('right');
    else if (i === back) el.classList.add('back');
  });

  stage.style.backgroundColor = IMAGES[center].bg;
  document.body.style.backgroundColor = IMAGES[center].bg;
}

function go(delta) {
  if (isAnimating) return;
  isAnimating = true;
  const n = IMAGES.length;
  activeIndex = (activeIndex + delta + n) % n;
  render();
  setTimeout(() => { isAnimating = false; }, DURATION);
}

prevBtn.addEventListener('click', () => go(-1));
nextBtn.addEventListener('click', () => go(1));

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') go(-1);
  if (e.key === 'ArrowRight') go(1);
});

// Touch swipe
let touchX = null;
stage.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
stage.addEventListener('touchend', (e) => {
  if (touchX == null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  touchX = null;
});

render();
