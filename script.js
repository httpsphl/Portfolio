/* ===== NAV SCROLL ===== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ===== BURGER ===== */
const burger    = document.getElementById('burger');
const navLinks  = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const open = burger.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open');
  navLinks.classList.remove('open');
  document.body.style.overflow = '';
}));

/* ===== MESH CANVAS ===== */
const canvas = document.getElementById('mesh');
const ctx    = canvas.getContext('2d');
const COLS = 14, ROWS = 9;
let pts = [], W, H, t = 0, rafId;

function buildMesh() {
  W = canvas.width  = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
  pts = [];
  const cw = W / (COLS - 1);
  const ch = H / (ROWS - 1);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      pts.push({
        ox: c * cw,
        oy: r * ch,
        ph: Math.random() * Math.PI * 2,
        sp: 0.22 + Math.random() * 0.32,
        am: 9 + Math.random() * 16,
      });
    }
  }
}

function px(i) { return pts[i].ox + Math.sin(t * pts[i].sp + pts[i].ph) * pts[i].am; }
function py(i) { return pts[i].oy + Math.cos(t * pts[i].sp * 0.65 + pts[i].ph) * pts[i].am * 0.7; }

function drawMesh() {
  ctx.clearRect(0, 0, W, H);
  t += 0.0035;
  ctx.strokeStyle = 'rgba(0,224,196,0.055)';
  ctx.lineWidth   = 0.75;

  for (let r = 0; r < ROWS; r++) {
    ctx.beginPath();
    for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c;
      c === 0 ? ctx.moveTo(px(i), py(i)) : ctx.lineTo(px(i), py(i));
    }
    ctx.stroke();
  }
  for (let c = 0; c < COLS; c++) {
    ctx.beginPath();
    for (let r = 0; r < ROWS; r++) {
      const i = r * COLS + c;
      r === 0 ? ctx.moveTo(px(i), py(i)) : ctx.lineTo(px(i), py(i));
    }
    ctx.stroke();
  }

  rafId = requestAnimationFrame(drawMesh);
}

buildMesh();
drawMesh();

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { buildMesh(); }, 200);
}, { passive: true });

/* ===== SCROLL REVEAL ===== */
const revEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

revEls.forEach(el => io.observe(el));

/* ===== ACTIVE NAV LINK ===== */
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 160) cur = s.id; });
  navAs.forEach(a => {
    const match = a.getAttribute('href') === '#' + cur;
    a.classList.toggle('active', match);
  });
}, { passive: true });
