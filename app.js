const root = document.documentElement;
const body = document.body;
const header = document.querySelector('header');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const year = document.getElementById('year');
const revealItems = document.querySelectorAll('.reveal');
const themeBtn = document.getElementById('themeBtn');
const progressBar = document.getElementById('progressBar');
const navAnchors = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const counters = document.querySelectorAll('.counter');
const backToTop = document.getElementById('backToTop');
const faqItems = document.querySelectorAll('.faq-item');
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialPrev = document.getElementById('testimonialPrev');
const testimonialNext = document.getElementById('testimonialNext');


year.textContent = new Date().getFullYear();

function toggleMobileMenu() {
  navLinks.classList.toggle('hidden');
  navLinks.classList.toggle('flex');
}

if (menuBtn) {
  menuBtn.addEventListener('click', toggleMobileMenu);
}

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 768) {
      navLinks.classList.add('hidden');
      navLinks.classList.remove('flex');
    }
  });
});

function updateThemeButton() {
  themeBtn.textContent = root.classList.contains('dark') ? '☀️' : '🌙';
}

function applyTheme(theme) {
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  updateThemeButton();
}

const savedTheme = localStorage.getItem('aswan-theme');
if (savedTheme) {
  applyTheme(savedTheme);
} else {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

themeBtn.addEventListener('click', () => {
  const nextTheme = root.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem('aswan-theme', nextTheme);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

function animateCounter(counter) {
  const target = Number(counter.dataset.target || 0);
  const suffix = counter.dataset.suffix || '';
  const duration = 1400;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    counter.textContent = `${current}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      if (!counter.dataset.counted) {
        counter.dataset.counted = 'true';
        animateCounter(counter);
      }
      counterObserver.unobserve(counter);
    }
  });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));

function updateProgressBar() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? scrollTop / docHeight : 0;
  progressBar.style.transform = `scaleX(${progress})`;
}

function updateActiveNav() {
  let currentId = '';

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 140 && rect.bottom >= 140) {
      currentId = section.id;
    }
  });

  navAnchors.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === `#${currentId}`) {
      link.classList.add('nav-link-active');
    } else {
      link.classList.remove('nav-link-active');
    }
  });
}

function updateHeaderState() {
  if (window.scrollY > 20) {
    header.classList.add('header-scrolled');
  } else {
    header.classList.remove('header-scrolled');
  }
}

function updateBackToTop() {
  if (!backToTop) return;

  if (window.scrollY > 500) {
    backToTop.classList.remove('hidden');
  } else {
    backToTop.classList.add('hidden');
  }
}

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

faqItems.forEach((item) => {
  const toggle = item.querySelector('.faq-toggle');
  const content = item.querySelector('.faq-content');
  const icon = item.querySelector('.faq-icon');

  toggle.addEventListener('click', () => {
    const isHidden = content.classList.contains('hidden');

    faqItems.forEach((otherItem) => {
      otherItem.querySelector('.faq-content')?.classList.add('hidden');
      const otherIcon = otherItem.querySelector('.faq-icon');
      if (otherIcon) otherIcon.textContent = '+';
    });

    if (isHidden) {
      content.classList.remove('hidden');
      icon.textContent = '−';
    } else {
      content.classList.add('hidden');
      icon.textContent = '+';
    }
  });
});

function handleScrollEffects() {
  updateProgressBar();
  updateActiveNav();
  updateHeaderState();
  updateBackToTop();
}

window.addEventListener('scroll', handleScrollEffects, { passive: true });
window.addEventListener('load', handleScrollEffects);
window.addEventListener('resize', updateActiveNav);

updateProgressBar();
updateActiveNav();
updateHeaderState();
updateBackToTop();

let testimonialIndex = 0;

function getTestimonialStep() {
  if (window.innerWidth >= 1280) return 33.333;
  if (window.innerWidth >= 768) return 50;
  return 100;
}

function updateTestimonialSlider() {
  if (!testimonialTrack) return;
  const step = getTestimonialStep();
  testimonialTrack.style.transform = `translateX(-${testimonialIndex * step}%)`;
}

if (testimonialNext && testimonialPrev && testimonialTrack) {
  testimonialNext.addEventListener('click', () => {
    const maxIndex = window.innerWidth >= 1280 ? 0 : window.innerWidth >= 768 ? 1 : 2;
    testimonialIndex = Math.min(testimonialIndex + 1, maxIndex);
    updateTestimonialSlider();
  });

  testimonialPrev.addEventListener('click', () => {
    testimonialIndex = Math.max(testimonialIndex - 1, 0);
    updateTestimonialSlider();
  });

  window.addEventListener('resize', () => {
    testimonialIndex = 0;
    updateTestimonialSlider();
  });

  updateTestimonialSlider();
}