/* =========================================
   LEADFLOW — INTERACTIONS & ANIMATIONS
   ========================================= */

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const btnNav = document.querySelector('.btn-nav');

hamburger?.addEventListener('click', () => {
  const isOpen = navLinks?.style.display === 'flex';
  if (navLinks) {
    navLinks.style.display = isOpen ? '' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(7,7,16,0.97)';
    navLinks.style.padding = '20px 24px';
    navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
    navLinks.style.backdropFilter = 'blur(20px)';
    navLinks.style.gap = '16px';
  }
  hamburger.classList.toggle('open');
});

// ===== REVEAL ON SCROLL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 1800, isFloat = false) {
  const start = performance.now();
  const startVal = 0;

  function step(timestamp) {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = startVal + (target - startVal) * eased;

    if (isFloat) {
      el.textContent = current.toFixed(1);
    } else {
      el.textContent = Math.floor(current).toLocaleString('es');
    }

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = isFloat ? target.toFixed(1) : target.toLocaleString('es');
    }
  }

  requestAnimationFrame(step);
}

// Observe hero stat counters
const heroCounters = document.querySelectorAll('.hero-stats .stat-number');
let heroCountersAnimated = false;

const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !heroCountersAnimated) {
      heroCountersAnimated = true;
      heroCounters.forEach(el => {
        const target = parseFloat(el.getAttribute('data-target'));
        const isFloat = el.getAttribute('data-target').includes('.');
        animateCounter(el, target, 2000, isFloat);
      });
    }
  });
}, { threshold: 0.5 });

if (heroCounters.length > 0) {
  heroObserver.observe(heroCounters[0].closest('.hero-stats'));
}

// Observe metrics section counters
const metricNumbers = document.querySelectorAll('.metric-number');
let metricsAnimated = false;

const metricsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !metricsAnimated) {
      metricsAnimated = true;

      // Animate number counters
      metricNumbers.forEach(el => {
        const target = parseFloat(el.getAttribute('data-target'));
        const isFloat = el.getAttribute('data-target')?.includes('.');
        animateCounter(el, target, 1800, isFloat);
      });

      // Animate progress bars
      document.querySelectorAll('.metric-fill').forEach(bar => {
        setTimeout(() => bar.classList.add('animated'), 200);
      });
    }
  });
}, { threshold: 0.3 });

const metricsSection = document.querySelector('.results');
if (metricsSection) metricsObserver.observe(metricsSection);

// ===== FORM SUBMISSIONS =====
function showModal() {
  const modal = document.getElementById('modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

window.closeModal = function () {
  const modal = document.getElementById('modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// Close modal on overlay click
document.getElementById('modal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

// Main hero form
document.getElementById('main-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-primary');
  const btnText = btn.querySelector('span');
  const originalText = btnText.textContent;

  // Loading state
  btnText.textContent = 'Enviando...';
  btn.disabled = true;

  setTimeout(() => {
    e.target.reset();
    btn.disabled = false;
    btnText.textContent = originalText;
    showModal();
  }, 1200);
});

// CTA form
document.getElementById('cta-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-primary');
  const btnText = btn.querySelector('span');
  const originalText = btnText.textContent;

  btnText.textContent = 'Enviando...';
  btn.disabled = true;

  setTimeout(() => {
    e.target.reset();
    btn.disabled = false;
    btnText.textContent = originalText;
    showModal();
  }, 1000);
});

// ===== SMOOTH ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });

      // Close mobile menu if open
      if (navLinks && window.innerWidth <= 700) {
        navLinks.style.display = '';
      }
    }
  });
});

// ===== CURSOR GLOW EFFECT (desktop only) =====
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });
}

// ===== PLATFORM BADGE HOVER TILT =====
document.querySelectorAll('.platform-badge').forEach(badge => {
  badge.addEventListener('mousemove', (e) => {
    const rect = badge.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width * 8;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height * 8;
    badge.style.transform = `translateY(-2px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });

  badge.addEventListener('mouseleave', () => {
    badge.style.transform = '';
  });
});

// ===== FEATURE CARD TILT =====
document.querySelectorAll('.feature-card, .metric-card, .testimonial-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width * 4;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height * 4;
    card.style.transform = `translateY(-4px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s, border-color 0.3s, box-shadow 0.3s';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease, background 0.3s, border-color 0.3s, box-shadow 0.3s';
  });
});

// ===== INIT: trigger visible for elements already in viewport =====
window.addEventListener('load', () => {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 40) {
      el.classList.add('visible');
    }
  });
});
