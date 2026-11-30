// ---------- Dark / light mode ----------
(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  let saved = null;
  try { saved = localStorage.getItem('socialflo-theme'); } catch (e) {}
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('socialflo-theme', next); } catch (e) {}
    });
  }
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
    status.textContent = 'This is a draft layout — form submission is not yet connected.';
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
