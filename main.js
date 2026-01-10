// Respect user preference: reduce motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Fade/slide-in saat masuk viewport
if (!prefersReducedMotion) {
  const revealEls = document.querySelectorAll('.section, .card, .hero-content, .timeline-item, .fade-up');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target); // animasi sekali saja
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });
  revealEls.forEach((el) => io.observe(el));
}

// Ripple & klik animasi tombol
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    if (prefersReducedMotion) return;

    btn.classList.add('clicked');
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    btn.appendChild(ripple);

    setTimeout(() => {
      btn.classList.remove('clicked');
      ripple.remove();
    }, 400);
  });
});

// Parallax ringan pada hero-visual
const heroVisual = document.querySelector('.hero-visual');
let ticking = false;
function onScroll() {
  if (prefersReducedMotion || !heroVisual) return;
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset;
      const translate = Math.min(30, y * 0.06); // max 30px
      heroVisual.style.transform = `translateY(${translate}px)`;
      ticking = false;
    });
    ticking = true;
  }
}
window.addEventListener('scroll', onScroll, { passive: true });

// NAV blur intensifies on scroll
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (!nav) return;
  const y = Math.min(100, window.scrollY || 0);
  nav.style.backdropFilter = `saturate(${140 + y * 0.3}%) blur(${10 + y * 0.02}px)`;
}, { passive: true });

// Ripple background (efek pop-up air)
document.body.addEventListener('click', (e) => {
  if (e.target.closest('.btn, .nav')) return;
  const ripple = document.createElement('span');
  ripple.className = 'bg-ripple';
  ripple.style.left = `${e.clientX}px`;
  ripple.style.top = `${e.clientY}px`;
  document.body.appendChild(ripple);
  setTimeout(() => ripple.remove(), 1000);
});

// Hero title reveal per huruf
const heroTitle = document.querySelector('.hero h1');
if (heroTitle && !prefersReducedMotion) {
  const text = heroTitle.textContent;
  heroTitle.textContent = '';
  [...text].forEach((char, i) => {
    const span = document.createElement('span');
    span.textContent = char;
    span.style.opacity = 0;
    span.style.transition = `opacity .3s ${i * 0.05}s, color .3s ${i * 0.05}s`;
    span.style.color = '#4ea0ff'; // biru sesuai tema
    heroTitle.appendChild(span);
  });
  setTimeout(() => {
    heroTitle.querySelectorAll('span').forEach(span => span.style.opacity = 1);
  }, 100);
}

// Floating glow di hero-visual (biru sesuai tema)
function createGlow() {
  if (!heroVisual || prefersReducedMotion) return;
  const glow = document.createElement('span');
  glow.className = 'glow';
  glow.style.left = Math.random() * 100 + '%';
  glow.style.top = Math.random() * 100 + '%';
  glow.style.background = 'radial-gradient(circle, rgba(78,160,255,0.6), transparent 70%)';
  glow.style.position = 'absolute';
  glow.style.width = '120px';
  glow.style.height = '120px';
  glow.style.borderRadius = '50%';
  glow.style.filter = 'blur(40px)';
  heroVisual.appendChild(glow);
  setTimeout(() => glow.remove(), 4000);
}
setInterval(createGlow, 1500);

// Card tilt interaktif
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = (y / rect.height - 0.5) * 6;
    const rotateY = (x / rect.width - 0.5) * 6;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
