const contactApiUrl = "https://mkmivua3t9.execute-api.us-east-1.amazonaws.com";

// ── Experience see-more toggle (mobile only) ──────────────────
const expSeeMore = document.createElement('button');
expSeeMore.className = 'see-more-btn';
expSeeMore.textContent = 'See more';
document.getElementById('experience-timeline').after(expSeeMore);
expSeeMore.addEventListener('click', () => {
  const open = expSeeMore.classList.toggle('open');
  document.querySelectorAll('#experience-timeline .mobile-hidden')
    .forEach(el => el.classList.toggle('mobile-show', open));
  expSeeMore.textContent = open ? 'See less' : 'See more';
});

// ── Projects ──────────────────────────────────────────────────
const grid      = document.getElementById('projects-grid');
const filtersEl = document.getElementById('projects-filters');
const projectCards = [...document.querySelectorAll('#projects-grid .project-card:not(.project-card--more)')];

// Derive unique tags in first-appearance order from hardcoded data-tags attributes
const allTags = [...new Set(projectCards.flatMap(card => card.dataset.tags.split(',')))];

const allBtn = document.createElement('button');
allBtn.className = 'filter-pill active';
allBtn.textContent = 'All';
filtersEl.appendChild(allBtn);

allTags.forEach(tag => {
  const btn = document.createElement('button');
  btn.className = 'filter-pill';
  btn.textContent = tag;
  filtersEl.appendChild(btn);
});

// Projects see-more toggle (mobile only)
const projSeeMore = document.createElement('button');
projSeeMore.className = 'see-more-btn see-more-btn--grid';
projSeeMore.textContent = 'See more projects';
grid.appendChild(projSeeMore);

projSeeMore.addEventListener('click', () => {
  const open = projSeeMore.classList.toggle('open');
  projectCards.forEach((card, i) => {
    if (i >= 3) card.classList.toggle('mobile-show', open);
  });
  projSeeMore.textContent = open ? 'See less' : 'See more projects';
});

// Filter logic (desktop only — pills are hidden on mobile)
filtersEl.addEventListener('click', e => {
  const pill = e.target.closest('.filter-pill');
  if (!pill) return;

  filtersEl.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
  pill.classList.add('active');

  const selected = pill.textContent === 'All' ? null : pill.textContent.toLowerCase();

  projectCards.forEach(card => {
    const match = !selected || card.dataset.tags.toLowerCase().split(',').includes(selected);
    card.style.display = match ? '' : 'none';
  });
});

// ── Contact form ──────────────────────────────────────────────
const form      = document.getElementById('contact-form');
const submitBtn = document.getElementById('cf-submit');
const status    = document.getElementById('cf-status');

form.addEventListener('submit', async e => {
  e.preventDefault();

  const name    = document.getElementById('cf-name');
  const email   = document.getElementById('cf-email');
  const message = document.getElementById('cf-message');
  let valid = true;

  [name, email, message].forEach(el => {
    el.classList.remove('invalid');
    if (!el.value.trim()) { el.classList.add('invalid'); valid = false; }
  });
  if (valid && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.classList.add('invalid'); valid = false;
  }
  if (!valid) return;

  if (!contactApiUrl) {
    status.textContent = 'Contact form not yet configured.';
    status.className = 'form-status error';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';
  status.textContent = '';
  status.className = 'form-status';

  try {
    const res = await fetch(`${contactApiUrl}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value.trim(),
        email: email.value.trim(),
        message: message.value.trim(),
      }),
    });

    if (res.ok) {
      status.textContent = "Message sent! I'll get back to you soon.";
      status.className = 'form-status success';
      form.reset();
    } else if (res.status === 429) {
      status.textContent = 'You already sent a message recently — please wait a minute and try again.';
      status.className = 'form-status error';
    } else {
      throw new Error('Server error');
    }
  } catch {
    status.textContent = 'Something went wrong. Try emailing me directly.';
    status.className = 'form-status error';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send message';
  }
});

// ── Scroll-triggered reveal ───────────────────────────────────
const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);
document.querySelectorAll('.timeline-item, .project-card, .fade-in').forEach(el => observer.observe(el));

// ── Scroll-spy nav ────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const spyObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`nav a[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);
sections.forEach(s => spyObserver.observe(s));
