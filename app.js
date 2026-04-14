/* =========================================
   LEADFLOW — INTERACTIONS & ANIMATIONS
   ========================================= */

// ===== GLOBAL BLUE ORBS CANVAS =====
(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Orb definitions — blue/cyan premium palette
  // x/y are normalized [0,1] initial positions
  // rx/ry control horizontal/vertical Lissajous amplitude
  // speed controls cycle time, phase offsets for variety
  const ORBS = [
    { x: 0.82, y: 0.08,  rx: 0.10, ry: 0.08,  r: 0.40, sx: 0.00028, sy: 0.00019, phx: 0.0,  phy: 0.9,  color: [20,  100, 255], alpha: 0.22 },
    { x: 0.10, y: 0.72,  rx: 0.09, ry: 0.10,  r: 0.32, sx: 0.00020, sy: 0.00031, phx: 1.6,  phy: 2.4,  color: [0,   185, 255], alpha: 0.18 },
    { x: 0.50, y: 0.45,  rx: 0.14, ry: 0.12,  r: 0.22, sx: 0.00035, sy: 0.00025, phx: 3.1,  phy: 0.5,  color: [56,  130, 255], alpha: 0.14 },
    { x: 0.92, y: 0.85,  rx: 0.08, ry: 0.09,  r: 0.28, sx: 0.00022, sy: 0.00038, phx: 0.7,  phy: 1.9,  color: [0,   210, 255], alpha: 0.16 },
    { x: 0.18, y: 0.18,  rx: 0.11, ry: 0.07,  r: 0.20, sx: 0.00040, sy: 0.00028, phx: 2.3,  phy: 3.5,  color: [40,  80,  255], alpha: 0.13 },
    { x: 0.60, y: 0.88,  rx: 0.12, ry: 0.06,  r: 0.26, sx: 0.00018, sy: 0.00042, phx: 4.1,  phy: 1.1,  color: [10,  160, 255], alpha: 0.15 },
    { x: 0.30, y: 0.55,  rx: 0.07, ry: 0.13,  r: 0.16, sx: 0.00045, sy: 0.00022, phx: 5.0,  phy: 2.8,  color: [80,  160, 255], alpha: 0.11 },
  ];

  let W = 0, H = 0;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  function drawOrb(orb, t) {
    // Lissajous-style drifting movement
    const cx = (orb.x + Math.sin(t * orb.sx + orb.phx) * orb.rx) * W;
    const cy = (orb.y + Math.cos(t * orb.sy + orb.phy) * orb.ry) * H;
    // Radius pulses slightly over time for breathing effect
    const radius = orb.r * Math.min(W, H) * (1 + 0.06 * Math.sin(t * 0.00015 + orb.phx));

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    const [R, G, B] = orb.color;
    grad.addColorStop(0,   `rgba(${R},${G},${B},${orb.alpha})`);
    grad.addColorStop(0.35,`rgba(${R},${G},${B},${orb.alpha * 0.55})`);
    grad.addColorStop(0.7, `rgba(${R},${G},${B},${orb.alpha * 0.15})`);
    grad.addColorStop(1,   `rgba(${R},${G},${B},0)`);

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
  }

  function animate(t) {
    ctx.clearRect(0, 0, W, H);
    ORBS.forEach(orb => drawOrb(orb, t));
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();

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
