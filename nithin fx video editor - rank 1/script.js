// =========================
// PREMIUM CREATOR PORTFOLIO
// =========================

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.getElementById('menuToggle');
const links = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => links.classList.toggle('open'));
links?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => links.classList.remove('open'))
);

// Floating particles
const pContainer = document.getElementById('particles');
const COUNT = 35;
for (let i = 0; i < COUNT; i++) {
  const s = document.createElement('span');
  const size = Math.random() * 6 + 2;
  s.style.width = s.style.height = size + 'px';
  s.style.left = Math.random() * 100 + 'vw';
  s.style.animationDuration = (Math.random() * 15 + 10) + 's';
  s.style.animationDelay = (Math.random() * 10) + 's';
  s.style.opacity = Math.random() * 0.6 + 0.2;
  pContainer.appendChild(s);
}

// Typing effect
const phrases = ['Reel Editor', 'Content Creator', 'Motion Designer', 'Creative Storyteller'];
const typingEl = document.getElementById('typing');
let pIdx = 0, cIdx = 0, deleting = false;
function tick() {
  const current = phrases[pIdx];
  typingEl.textContent = current.substring(0, cIdx);
  if (!deleting && cIdx < current.length) {
    cIdx++; setTimeout(tick, 90);
  } else if (deleting && cIdx > 0) {
    cIdx--; setTimeout(tick, 45);
  } else {
    if (!deleting) { deleting = true; setTimeout(tick, 1400); }
    else { deleting = false; pIdx = (pIdx + 1) % phrases.length; setTimeout(tick, 250); }
  }
}
tick();

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Subtle parallax for hero visual
const orb = document.querySelector('.orb-ring');
window.addEventListener('mousemove', (e) => {
  if (!orb) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  orb.style.transform = `translate(${x}px, ${y}px)`;
});

// Navbar shadow on scroll
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) nav.style.boxShadow = '0 10px 40px rgba(0,0,0,.5)';
  else nav.style.boxShadow = 'none';
});
