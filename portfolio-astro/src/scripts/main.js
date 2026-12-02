const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Menú móvil */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  }
});

/* Nav con fondo al hacer scroll */
const nav = document.getElementById('nav');
let ticking = false;
function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
onScroll();

/* Animaciones de entrada al desplazar */
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('in-view'));
}

/* Link activo en el menú según la sección visible */
const links = document.querySelectorAll('#menu a');
const map = {};
links.forEach((a) => { map[a.getAttribute('href').split('#')[1]] = a; });
const secs = ['inicio', 'proyectos', 'personal', 'contacto'].map((id) => document.getElementById(id));
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) => a.classList.remove('active'));
        if (map[en.target.id]) map[en.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => s && spy.observe(s));
}

/* Si el navegador bloquea el autoplay, reintenta al primer toque */
const v = document.querySelector('.hero-bg video');
if (v) {
  const p = v.play();
  if (p && p.catch) p.catch(() => document.addEventListener('touchstart', () => v.play(), { once: true }));
}
