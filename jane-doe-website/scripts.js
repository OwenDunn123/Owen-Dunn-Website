// Mobile menu toggle
function toggleMenu() {
  const nav = document.getElementById('mainNav');
  nav.classList.toggle('open');
}

// Dynamic year
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());
});

// Simple slideshow
const slides = [
  { src: 'https://picsum.photos/1200/600?random=201', caption: 'Project snapshots and campus life.' },
  { src: 'https://picsum.photos/1200/600?random=202', caption: 'Study guides and dashboards.' },
  { src: 'https://picsum.photos/1200/600?random=203', caption: 'Events, teams, and community.' },
];
let current = 0;
function showSlide(i) {
  const img = document.getElementById('slideImage');
  const cap = document.getElementById('slideCaption');
  if (!img || !cap) return;
  current = (i + slides.length) % slides.length;
  img.src = slides[current].src;
  cap.textContent = slides[current].caption;
}
function nextSlide() { showSlide(current + 1); }
function prevSlide() { showSlide(current - 1); }
setInterval(() => showSlide(current + 1), 5000);

// Contact form (demo only)
function submitForm(e) {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Thanks! Your message has been recorded (demo).';
  e.target.reset();
}
