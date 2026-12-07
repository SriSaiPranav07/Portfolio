// Theme toggle (dark mode default, matching reference)
const rootEl = document.documentElement;
const savedTheme = localStorage.getItem('theme') || 'dark';
rootEl.classList.toggle('dark', savedTheme === 'dark');

const toggleTheme = () => {
  const next = rootEl.classList.contains('dark') ? 'light' : 'dark';
  rootEl.classList.toggle('dark', next === 'dark');
  localStorage.setItem('theme', next);
};

document.querySelectorAll('.theme-toggle').forEach((btn) => {
  btn.addEventListener('click', toggleTheme);
});

const darkHint = document.querySelector('.dark-hint');
if (darkHint) {
  darkHint.addEventListener('click', () => {
    rootEl.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  });
}

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinksList = document.querySelector('.nav-links');

if (hamburger && navLinksList) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinksList.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinksList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinksList.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// Rotating blur-flip role text in Hero (matching reference yD animation)
const flipWordEl = document.getElementById('flip-word');
if (flipWordEl) {
  const roles = [
    'CSE-AIML Student',
    'AI & ML Engineer',
    'Full-Stack Developer',
    'Passionate Programmer'
  ];
  let idx = 0;

  setInterval(() => {
    flipWordEl.classList.add('switching');
    setTimeout(() => {
      idx = (idx + 1) % roles.length;
      flipWordEl.textContent = roles[idx];
      flipWordEl.classList.remove('switching');
    }, 320);
  }, 2200);
}

// Subtle floating starfield particles on dark background
const canvas = document.getElementById('starfield');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(75, Math.floor((canvas.width * canvas.height) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.6 + Math.random() * 1.1,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      a: 0.25 + Math.random() * 0.6
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (rootEl.classList.contains('dark')) {
      particles.forEach((p) => {
        p.x = (p.x + p.vx + canvas.width) % canvas.width;
        p.y = (p.y + p.vy + canvas.height) % canvas.height;
        ctx.fillStyle = `rgba(255, 255, 255, ${p.a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener('resize', resize);
}

// Active nav link & scroll-to-top button
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-link[href^="#"]');
const scrollBtn = document.getElementById('scrollTopBtn');

const onScroll = () => {
  const scrollPos = window.scrollY + 130;
  let activeId = 'home';

  sections.forEach((sec) => {
    if (scrollPos >= sec.offsetTop) {
      activeId = sec.id;
    }
  });

  navAnchors.forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
  });

  if (scrollBtn) {
    scrollBtn.classList.toggle('show', window.scrollY > 300);
  }
};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (scrollBtn) {
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
