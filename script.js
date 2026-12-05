const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Project category filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((btn) => {
      const active = btn === button;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    projectCards.forEach((card) => {
      const categories = (card.dataset.category || '').split(' ');
      const show = selected === 'all' || categories.includes(selected);
      card.classList.toggle('is-hidden', !show);
      if (show) {
        card.classList.add('visible');
      }
    });
  });
});

// Subtle scroll-reveal for cards and timeline items
const revealTargets = document.querySelectorAll(
  '.timeline-item, .project-card, .achievement-card, .skill-card, .edu-card, .fact-box'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  revealTargets.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// Active nav link highlighting on scroll
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.site-nav a');

const updateActiveNav = () => {
  const scrollPos = window.scrollY + 120;
  let currentId = '';

  sections.forEach((sec) => {
    if (scrollPos >= sec.offsetTop) {
      currentId = sec.id;
    }
  });

  navLinks.forEach((link) => {
    const target = link.getAttribute('href')?.slice(1);
    link.classList.toggle('active', target === currentId);
  });
};

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

// Rotating role headline in Hero
const roleEl = document.getElementById('typed-role');
if (roleEl) {
  const roles = [
    'AI & Machine Learning Engineer',
    'Computer Vision Developer',
    'NLP & Predictive Analytics Builder',
    'Full-Stack TypeScript Developer'
  ];
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = false;

  const tickRole = () => {
    const current = roles[roleIndex];

    if (!deleting) {
      if (charIndex < current.length) {
        charIndex += 1;
        roleEl.textContent = current.slice(0, charIndex);
        setTimeout(tickRole, 48);
      } else {
        deleting = true;
        setTimeout(tickRole, 2000);
      }
    } else if (charIndex > 0) {
      charIndex -= 1;
      roleEl.textContent = current.slice(0, charIndex);
      setTimeout(tickRole, 28);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(tickRole, 320);
    }
  };

  setTimeout(() => {
    deleting = true;
    tickRole();
  }, 2200);
}
