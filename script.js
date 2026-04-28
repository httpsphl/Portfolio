/* ========= CURSOR GLOW ========= */
const cursorGlow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});

/* ========= NAVBAR SCROLL ========= */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ========= HAMBURGER MENU ========= */
const hamburger = document.getElementById('hamburger');
const navList   = document.getElementById('nav-list');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navList.classList.toggle('open');
  document.body.style.overflow = navList.classList.contains('open') ? 'hidden' : '';
});

navList.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navList.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ========= PARTICLE CANVAS ========= */
const canvas = document.getElementById('canvas');
const ctx    = canvas.getContext('2d');
let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
}, { passive: true });

document.addEventListener('mousemove', e => {
  const r = canvas.getBoundingClientRect();
  mouse.x = e.clientX - r.left;
  mouse.y = e.clientY - r.top;
}, { passive: true });

document.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});

class Particle {
  constructor() { this.reset(true); }

  reset(initial = false) {
    this.x  = Math.random() * canvas.width;
    this.y  = initial ? Math.random() * canvas.height : (Math.random() < 0.5 ? -10 : canvas.height + 10);
    this.vx = (Math.random() - 0.5) * 0.35;
    this.vy = (Math.random() - 0.5) * 0.35;
    this.size  = Math.random() * 1.8 + 0.4;
    this.alpha = Math.random() * 0.45 + 0.1;
    this.baseAlpha = this.alpha;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    /* Mouse repulsion */
    if (mouse.x !== null) {
      const dx   = this.x - mouse.x;
      const dy   = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const R    = 130;
      if (dist < R && dist > 0) {
        const force = (R - dist) / R;
        this.x += (dx / dist) * force * 1.8;
        this.y += (dy / dist) * force * 1.8;
      }
    }

    /* Bounce off edges */
    if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height)  this.vy *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(99,102,241,${this.alpha})`;
    ctx.fill();
  }
}

function initParticles() {
  const count = Math.min(Math.floor((canvas.width * canvas.height) / 7500), 130);
  particles = Array.from({ length: count }, () => new Particle());
}

function drawConnections() {
  const maxDist = 115;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        const alpha = (1 - dist / maxDist) * 0.22;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(99,102,241,${alpha})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateCanvas);
}

resizeCanvas();
initParticles();
animateCanvas();

/* ========= TYPEWRITER ========= */
const roles = [
  'Full Stack Developer',
  'UI/UX Designer',
  'Assessor de Diretoria · SBCA',
  'Editor de Vídeos',
  'Film Maker',
  'Empreendedor & Visionário',
];

const twEl = document.getElementById('tw');
let roleIdx = 0, charIdx = 0, isDeleting = false;

function typeWriter() {
  const current = roles[roleIdx];

  if (isDeleting) {
    twEl.textContent = current.slice(0, --charIdx);
  } else {
    twEl.textContent = current.slice(0, ++charIdx);
  }

  let delay = isDeleting ? 48 : 88;

  if (!isDeleting && charIdx === current.length) {
    delay = 2400;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    delay = 350;
  }

  setTimeout(typeWriter, delay);
}

typeWriter();

/* ========= SCROLL REVEAL ========= */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

/* ========= ANIMATED COUNTER ========= */
function animateCount(el, target) {
  const duration = 1600;
  const fps      = 60;
  const steps    = (duration / 1000) * fps;
  const step     = target / steps;
  let current    = 0;

  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    }
  }, 1000 / fps);
}

const statsGrid = document.querySelector('.stats-grid');
if (statsGrid) {
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-num[data-target]').forEach(el => {
          const val = parseInt(el.dataset.target, 10);
          el.removeAttribute('data-target');
          animateCount(el, val);
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterObserver.observe(statsGrid);
}

/* ========= 3D TILT ON PROJECT CARDS ========= */
document.querySelectorAll('[data-tilt]').forEach(card => {
  let raf;

  card.addEventListener('mousemove', e => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left - rect.width  / 2;
      const y      = e.clientY - rect.top  - rect.height / 2;
      const tiltX  = -(y / (rect.height / 2)) * 7;
      const tiltY  =  (x / (rect.width  / 2)) * 7;
      card.style.transform    = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
      card.style.transition   = 'transform 0.05s linear';
    });
  });

  card.addEventListener('mouseleave', () => {
    cancelAnimationFrame(raf);
    card.style.transition = 'transform 0.5s cubic-bezier(.23,1,.32,1), border-color 0.3s, box-shadow 0.3s';
    card.style.transform  = '';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});

/* ========= ACTIVE NAV LINK ON SCROLL ========= */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-list a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 140) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}, { passive: true });
