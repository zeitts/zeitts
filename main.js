// ── Hero ──────────────────────────────────────────────────────
document.getElementById('hero-name').textContent = bio.name;
document.getElementById('hero-title').textContent = bio.title;
document.getElementById('hero-tagline').textContent = bio.tagline;
document.getElementById('hero-github').href = bio.github;
document.getElementById('hero-email').href = `mailto:${bio.email}`;

// ── About ─────────────────────────────────────────────────────
const photoEl = document.getElementById('about-photo');
photoEl.alt = `Portrait of ${bio.name}`;
photoEl.src = bio.photo;
photoEl.onerror = () => { photoEl.style.display = 'none'; };

const aboutText = document.getElementById('about-text');
bio.about.forEach(para => {
  const p = document.createElement('p');
  p.textContent = para;
  aboutText.appendChild(p);
});

// ── Timeline helper ───────────────────────────────────────────
function buildTimeline(items, listId, { roleKey, subKey, collapseAfter = Infinity }) {
  const list = document.getElementById(listId);
  items.forEach((item, i) => {
    const li = document.createElement('li');
    li.className = 'timeline-item';
    li.style.transitionDelay = `${i * 80}ms`;
    if (i >= collapseAfter) li.classList.add('mobile-hidden');

    const raw = item.description ?? item.notes;
    let descHtml = '';
    if (Array.isArray(raw)) {
      descHtml = `<ul class="timeline-bullets">${raw.map(b => `<li>${b}</li>`).join('')}</ul>`;
    } else if (raw) {
      descHtml = `<p class="timeline-desc">${raw}</p>`;
    }

    li.innerHTML = `
      <div class="timeline-role">${item[roleKey]}</div>
      <div class="timeline-company">${item[subKey]}</div>
      <div class="timeline-period">${item.period}</div>
      ${descHtml}
    `;
    list.appendChild(li);
  });
}

buildTimeline(experience, 'experience-timeline', {
  roleKey: 'role',
  subKey: 'company',
  collapseAfter: 2,
});

buildTimeline(education, 'education-timeline', {
  roleKey: 'degree',
  subKey: 'institution',
});

// Experience see-more toggle (mobile only)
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

// Collect unique tags in the order they first appear
const allTags = [...new Set(projects.flatMap(p => p.tags))];

// Build filter pills
const makeAllBtn = () => {
  const btn = document.createElement('button');
  btn.className = 'filter-pill active';
  btn.textContent = 'All';
  return btn;
};
const allBtn = makeAllBtn();
filtersEl.appendChild(allBtn);

allTags.forEach(tag => {
  const btn = document.createElement('button');
  btn.className = 'filter-pill';
  btn.textContent = tag;
  filtersEl.appendChild(btn);
});

// Build project cards
const MOBILE_PROJECT_LIMIT = 3;
const projectCards = [];
projects.forEach((proj, i) => {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.style.transitionDelay = `${i * 80}ms`;
  card.dataset.tags = proj.tags.map(t => t.toLowerCase()).join(',');
  if (i >= MOBILE_PROJECT_LIMIT) card.classList.add('mobile-hidden');

  const tagHtml = proj.tags.map(t => `<span class="tag">${t}</span>`).join('');
  const linkHtml = [
    proj.url  ? `<a href="${proj.url}" target="_blank" rel="noopener">GitHub →</a>` : '',
    proj.demo ? `<a href="${proj.demo}" target="_blank" rel="noopener">Live demo →</a>` : '',
  ].filter(Boolean).join('');

  card.innerHTML = `
    <div class="project-name">${proj.name}</div>
    <p class="project-desc">${proj.description}</p>
    <div class="project-tags">${tagHtml}</div>
    ${linkHtml ? `<div class="project-links">${linkHtml}</div>` : ''}
  `;
  grid.appendChild(card);
  projectCards.push(card);
});

// Projects see-more toggle (mobile only) — sits inside grid spanning full width
const projSeeMore = document.createElement('button');
projSeeMore.className = 'see-more-btn see-more-btn--grid';
projSeeMore.textContent = 'See more projects';
grid.appendChild(projSeeMore);

projSeeMore.addEventListener('click', () => {
  const open = projSeeMore.classList.toggle('open');
  projectCards.forEach((card, i) => {
    if (i >= MOBILE_PROJECT_LIMIT) card.classList.toggle('mobile-show', open);
  });
  projSeeMore.textContent = open ? 'See less' : 'See more projects';
});

// "More on GitHub" card — always visible, immune to filtering
const moreCard = document.createElement('a');
moreCard.href = bio.github;
moreCard.target = '_blank';
moreCard.rel = 'noopener';
moreCard.className = 'project-card project-card--more';
moreCard.innerHTML = `
  <div class="project-name">More on GitHub</div>
  <p class="project-desc">Browse all my repositories and contributions.</p>
  <div class="more-arrow">→</div>
`;
grid.appendChild(moreCard);

// Filter logic (desktop only — pills are hidden on mobile)
filtersEl.addEventListener('click', e => {
  const pill = e.target.closest('.filter-pill');
  if (!pill) return;

  filtersEl.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
  pill.classList.add('active');

  const selected = pill.textContent === 'All' ? null : pill.textContent.toLowerCase();

  projectCards.forEach(card => {
    const match = !selected || card.dataset.tags.split(',').includes(selected);
    card.style.display = match ? '' : 'none';
  });
});

// ── Contact links ─────────────────────────────────────────────
const contactLinks = document.getElementById('contact-links');
const links = [
  { label: 'GitHub', href: bio.github },
  { label: 'Email', href: `mailto:${bio.email}` },
  ...(bio.linkedin ? [{ label: 'LinkedIn', href: bio.linkedin }] : []),
];
links.forEach(({ label, href }) => {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = label;
  a.className = 'btn btn-outline';
  if (!href.startsWith('mailto')) { a.target = '_blank'; a.rel = 'noopener'; }
  contactLinks.appendChild(a);
});

// ── Contact form ──────────────────────────────────────────────
const form     = document.getElementById('contact-form');
const submitBtn = document.getElementById('cf-submit');
const status   = document.getElementById('cf-status');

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
      status.textContent = 'Message sent! I\'ll get back to you soon.';
      status.className = 'form-status success';
      form.reset();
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
