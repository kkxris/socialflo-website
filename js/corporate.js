// ---------- One look only: the page is always in its light theme; black sections are part of the design ----------
(function () {
  document.documentElement.setAttribute('data-theme', 'light');
  try { localStorage.removeItem('socialflo-theme'); } catch (e) {}
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) toggleBtn.remove();
})();

// ---------- Mobile menu toggle ----------
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (hamburgerBtn && mobileMenu) {
  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.style.display === 'flex';
    mobileMenu.style.display = isOpen ? 'none' : 'flex';
    hamburgerBtn.setAttribute('aria-expanded', String(!isOpen));
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => { mobileMenu.style.display = 'none'; });
  });
}

// ---------- FAQ accordion ----------
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => { if (i !== item) i.classList.remove('open'); });
    item.classList.toggle('open', !isOpen);
  });
});

// ---------- Contact form (no backend — placeholder behavior) ----------
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
if (form && status) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = 'This is a draft page. The form is not connected yet.';
  });
}

// ---------- Hero: audience toggle (interactive, no pop-ins — simple crossfade) ----------
const audienceCopy = {
  founders: "We bring clarity and structure to your personal brand — content, positioning, and an AI-powered system that keeps it all moving.",
  teams: "We train your team to use AI in daily work, and connect your Notion workspace to Claude so content stops living in five different tools.",
  agencies: "We help agencies run Luma events, grow client audiences, and hand off AI-powered systems their clients can actually keep using."
};
const toggleBtns = document.querySelectorAll('#audience-toggle button');
const heroSub = document.getElementById('hero-sub');
if (toggleBtns.length && heroSub) {
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('active')) return;
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      heroSub.style.opacity = '0';
      setTimeout(() => {
        heroSub.textContent = audienceCopy[btn.dataset.audience];
        heroSub.style.opacity = '1';
      }, 150);
    });
  });
  heroSub.style.transition = 'opacity .15s ease';
}

// ---------- Hero video placeholder: simple play/pause affordance ----------
const heroVideoFrame = document.getElementById('hero-video-frame');
if (heroVideoFrame) {
  heroVideoFrame.addEventListener('click', () => {
    heroVideoFrame.classList.toggle('playing');
  });
}

// ---------- Active-nav highlight while scrolling the page ----------
const navLinks = document.querySelectorAll('#nav-links a');
const pageSections = document.querySelectorAll('main section[id]');
if (navLinks.length && pageSections.length) {
  const setActiveNav = (sectionId) => {
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + sectionId);
    });
  };
  document.addEventListener('scroll', () => {
    let current = pageSections[0].id;
    pageSections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom > 100) current = sec.id;
    });
    setActiveNav(current);
  });
  setActiveNav(location.hash ? location.hash.slice(1) : pageSections[0].id);
}

// ---------- Success stories rail: arrows move one card at a time ----------
const storyRail = document.getElementById('story-rail');
if (storyRail) {
  const step = (dir) => {
    const card = storyRail.querySelector('.rail-card');
    const w = card ? card.getBoundingClientRect().width + 16 : 300;
    storyRail.scrollBy({ left: dir * w, behavior: 'smooth' });
  };
  const prev = document.getElementById('rail-prev');
  const next = document.getElementById('rail-next');
  if (prev) prev.addEventListener('click', () => step(-1));
  if (next) next.addEventListener('click', () => step(1));
}

// ---------- Service points: one open at a time, on hover, focus or tap ----------
document.querySelectorAll('.feature-list').forEach((list) => {
  const items = Array.from(list.children);
  if (!items.length) return;
  list.classList.add('acc');
  const open = (li) => items.forEach((i) => i.classList.toggle('is-open', i === li));
  items.forEach((li) => {
    li.tabIndex = 0;
    li.addEventListener('mouseenter', () => open(li));
    li.addEventListener('focus', () => open(li));
    li.addEventListener('click', () => open(li));
  });
  open(items[0]);
});

// ---------- Sections ease in as they scroll into view ----------
(function () {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  const groups = ['.trust-logos li', '.svc-card', '.feature-row .feature-copy', '.feature-row .feature-visual', '.stories-head', '.rail-card', '#tools .label', '#tools h2', '#tools .section-intro', '.tool-chips li', '#founder h2', '#founder .section-intro', '.expert-card', '.edu-card', '.founder-row', '.guest', '.cowork-band', '#faq h2', '.faq-item', '.contact-grid > *'];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      // show when it enters view, and also when it has been jumped past (for example by a menu link)
      if (!e.isIntersecting && e.boundingClientRect.bottom > 0) return;
      const el = e.target;
      io.unobserve(el);
      el.classList.add('in');
      setTimeout(() => { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); }, 1300);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  groups.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) return; // already in view on load: leave as is
      el.classList.add('rv');
      el.style.setProperty('--d', Math.min(i, 5) * 70 + 'ms');
      io.observe(el);
    });
  });
})();

/* Expert band: the face nearest the middle of the screen shows in colour */
(function () {
  var band = document.querySelector('.guest-band');
  if (!band) return;
  var items = Array.prototype.slice.call(band.querySelectorAll('.guest'));
  var timer = null;
  function mark() {
    var mid = window.innerWidth / 2, best = null, bestD = Infinity;
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bestD) { bestD = d; best = el; }
    });
    items.forEach(function (el) { el.classList.toggle('is-mid', el === best); });
  }
  function start() { if (!timer) { mark(); timer = setInterval(mark, 120); } }
  function stop() { clearInterval(timer); timer = null; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { e[0].isIntersecting ? start() : stop(); }).observe(band);
  } else { start(); }
})();

// ---------- Experts: each row rises into place as it scrolls into view ----------
(function () {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = document.querySelectorAll('#experts .ex-card');
  if (!cards.length || reduce || !('IntersectionObserver' in window)) return;
  const cols = () => Math.max(1, getComputedStyle(document.querySelector('#experts .ex-grid')).gridTemplateColumns.split(' ').length);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting && e.boundingClientRect.bottom > 0) return;
      io.unobserve(e.target);
      e.target.classList.add('ex-in');
    });
  }, { threshold: 0.25, rootMargin: '0px 0px -8% 0px' });
  const n = cols();
  cards.forEach((el, i) => {
    el.classList.add('ex-rv');
    el.style.setProperty('--d', (i % n) * 110 + 'ms');
    io.observe(el);
  });
})();
