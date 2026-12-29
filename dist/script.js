const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => {
  if (!event.target.closest('.menu-toggle, #navigation')) closeMenu();
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.menu-toggle, #navigation')) closeMenu();
});
window.matchMedia('(max-width: 880px)').addEventListener('change', closeMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
const portraitControls = document.querySelectorAll('[data-portrait-switch]');
const familyPhotos = [
  {
    scene: 'matchday', src: 'assets/adi-and-eitan-matchday.jpg?v=ce1a99056b9c', width: 640, height: 640,
    alt: 'Adi Rosenstock on the left with his dad, Eitan Rosenstock, on the right at the 2022 Qatar World Cup',
    caption: 'With my dad at the 2022 Qatar World Cup.', nextLabel: 'Show the family photo at Cerro Chirripó in 2017',
    dadArrow: 'M84 1 C96 13 91 25 77 33 Q70 37 67 43 M66 37 67 43 73 41'
  },
  {
    scene: 'hike', src: 'assets/rosenstock-family-chirripo.jpg?v=eeedc2a7537d', width: 1024, height: 768,
    alt: 'The Rosenstock family at Cerro Chirripó, Costa Rica’s highest point, in 2017, with dad Eitan on the left and mom Katherine on the right',
    caption: 'Family at Cerro Chirripó, Costa Rica’s highest point, in 2017.', nextLabel: 'Show dad and me at the 2022 Qatar World Cup',
    dadArrow: 'M16 1 C31 10 33 24 22 36 M23 30 22 36 28 34'
  }
];
let familyPhotoIndex = 0;
function switchFamilyPhoto() {
  familyPhotoIndex = (familyPhotoIndex + 1) % familyPhotos.length;
  const photo = familyPhotos[familyPhotoIndex];
  const portrait = document.querySelector('#hero-portrait');
  portrait.src = photo.src;
  portrait.alt = photo.alt;
  portrait.width = photo.width;
  portrait.height = photo.height;
  document.querySelector('.portrait-photo').dataset.scene = photo.scene;
  document.querySelector('#portrait-caption').textContent = photo.caption;
  document.querySelector('#mom-annotation').hidden = photo.scene !== 'hike';
  document.querySelectorAll('#dad-annotation .parent-arrow path').forEach(path => path.setAttribute('d', photo.dadArrow));
  portraitControls.forEach(control => {
    control.setAttribute('aria-label', control.id === 'portrait-switch' ? 'Switch photo. ' + photo.nextLabel : photo.nextLabel);
  });
}
portraitControls.forEach(control => control.addEventListener('click', switchFamilyPhoto));
const projects = {
  northwestern: {
    category: 'Education · Expected June 2027', title: 'Northwestern University',
    lead: 'B.A. in Computer Science, Data Science, and Economics at the Weinberg College of Arts and Sciences.',
    sections: [
      ['Three ways to think about a problem', 'Computer Science gives me the tools to build. Data Science helps me find patterns and test assumptions. Economics connects those models to the decisions people make.'],
      ['Beyond the classroom', 'Investment research with Northwestern Capital Management and TAMID, quantitative trading in IMC Prosperity 3, and independent software projects.']
    ], outcome: 'Class of 2027 · 3.7 cumulative GPA · 3.9 major GPA.', links: []
  },
  bloomberg: {
    category: 'Bloomberg · New York, NY', title: 'Incoming Software Engineer',
    lead: 'After graduating from Northwestern, I’ll return to Bloomberg in July 2027.',
    sections: [
      ['Data Engineer Intern', 'From June to August 2026, I worked on the Company Financials – Consumer team in Princeton, New Jersey. I built a Python and SQL pipeline that checked more than 2.3 million financial records across 860 companies and 1,489 fields. It surfaced over 21,000 data quality updates.'],
      ['Checking discrepancies against SEC filings', 'I connected AI agents to Bloomberg’s data lake through a custom MCP server. The agents could check flagged records against XBRL data extracted from 10-K and 10-Q filings.']
    ], outcome: 'The system resolved 71% of flagged cases automatically, cut manual review by over 63%, and saved about 200 analyst hours per month.', links: [['Bloomberg website', 'https://www.bloomberg.com/'], ['View recommendation letter', 'assets/bloomberg-recommendation-letter.pdf']]
  },
  banterboost: {
    category: 'BanterBoost · Founder & sole engineer', title: 'Football data, with a point of view.',
    lead: 'A personal interest became a product: live Fantasy Premier League analytics built around the rivalries that make a mini-league worth following.',
    sections: [
      ['The problem', 'A league table tells you who is winning, but leaves you to work out why. Captain choices, bench points, transfers, and differentials are scattered across teams and fixtures.'],
      ['What I built', 'An end-to-end platform with FPL data pipelines, live scores, mini-league stories, team comparisons, season analysis, and transfer planning. The Pundit explains league decisions and writes gameweek roasts from actual league data. I also built Google sign-in, subscription payments, and the interface.'],
      ['Forecasts with traceable sources', 'The analytics product estimates expected points, goals, assists, and clean sheets over upcoming matches. Player comparisons and squad-specific transfer suggestions sit alongside available Kalshi, Polymarket, and sportsbook quotes. Every number names its source; experimental model estimates stay separate from market prices.'],
      ['One decision that matters', 'League facts are calculated before they reach The Pundit. Direct statistical questions use typed, league-scoped code; generated stories are grounded in those facts. Forecast methodology and accuracy evidence are visible in the product.']
    ], outcome: 'Built and launched independently in September 2026.', links: [['Explore the product', 'https://fplbanterboost.com'], ['Explore current analytics', 'https://fplbanterboost.com/l/2267404/analytics']]
  }
};
const dialog = document.querySelector('#project-dialog');
const dialogContent = document.querySelector('#dialog-content');
let lastProjectButton;
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.project];
  if (!project) return;
  lastProjectButton = button;
  dialogContent.replaceChildren();
  function add(tag, className, text, parent = dialogContent) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    parent.append(element);
    return element;
  }
  add('p', 'dialog-kicker', project.category);
  const title = add('h2', '', project.title);
  title.id = 'dialog-title';
  add('p', 'dialog-lead', project.lead);
  project.sections.forEach(([heading, body]) => {
    const section = add('div', 'dialog-section', '');
    add('h3', '', heading, section);
    add('p', '', body, section);
  });
  add('p', 'dialog-outcome', project.outcome);
  if (project.links.length) {
    const links = add('div', 'dialog-links', '');
    project.links.forEach(([label, href]) => {
      const anchor = add('a', '', label, links);
      anchor.href = href;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    });
  }
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const box = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  lastProjectButton?.focus();
});
document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  const email = 'adirosenstock2026@u.northwestern.edu';
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(email);
    status.textContent = 'Email address copied.';
  } catch {
    status.textContent = 'Select the address above to copy it, or use the email link.';
  }
});
document.querySelector('#year').textContent = String(new Date().getFullYear());
const banterPreview = document.querySelector('#banterboost-preview');
const banterViews = {
  analytics: { src: 'https://fplbanterboost.com/l/2267404/analytics', title: 'BanterBoost live analytics and odds', label: 'Open live site for BanterBoost analytics and odds in a new tab', caption: 'Explore the live analytics. Sign-in opens BanterBoost in a new tab.' },
  league: { src: 'https://fplbanterboost.com/l/2267404', title: 'BanterBoost live mini-league', label: 'Open live site for BanterBoost live league in a new tab', caption: 'Explore the live league. Sign-in opens BanterBoost in a new tab.' }
};
document.querySelectorAll('[data-banter-view]').forEach(button => button.addEventListener('click', () => {
  const view = banterViews[button.dataset.banterView];
  banterPreview.src = view.src;
  banterPreview.title = view.title;
  const openLink = document.querySelector('#banterboost-open');
  openLink.href = view.src;
  openLink.setAttribute('aria-label', view.label);
  document.querySelector('#banterboost-preview-caption').textContent = view.caption;
  document.querySelectorAll('[data-banter-view]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
}));

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionToggle = document.querySelector('#motion-toggle');
let motionPaused = false;
try { motionPaused = localStorage.getItem('adi-motion-paused') === 'true'; } catch { /* Optional preference storage. */ }
function updateMotion() {
  const paused = motionPaused || motionPreference.matches;
  document.body.classList.toggle('motion-paused', paused);
  motionToggle.setAttribute('aria-pressed', String(paused));
  motionToggle.disabled = motionPreference.matches;
  motionToggle.querySelector('span').textContent = motionPreference.matches ? 'Motion reduced' : paused ? 'Resume motion' : 'Pause motion';
  motionToggle.querySelector('path').setAttribute('d', paused ? 'm8 5 11 7-11 7Z' : 'M9 5v14M15 5v14');
}
updateMotion();
function toggleMotion() {
  motionPaused = !motionPaused;
  try { localStorage.setItem('adi-motion-paused', String(motionPaused)); } catch { /* Motion still works without storage. */ }
  updateMotion();
}
motionToggle.addEventListener('click', toggleMotion);
document.addEventListener('portfolio:toggle-motion', toggleMotion);
motionPreference.addEventListener('change', updateMotion);
window.addEventListener('storage', event => {
  if (event.key !== 'adi-motion-paused') return;
  motionPaused = event.newValue === 'true';
  updateMotion();
});
const sceneObserver = new IntersectionObserver(([entry]) => {
  document.querySelector('.hero-scene').classList.toggle('motion-offscreen', !entry.isIntersecting);
});
sceneObserver.observe(document.querySelector('.hero-scene'));

// Keep each filter shareable. Direct project anchors take priority over a filter.
const filters = document.querySelector('.project-filters');
const topics = [...filters.querySelectorAll('button')];
const workCards = [...document.querySelectorAll('[data-topics]')];
const count = document.querySelector('#work-count');
filters.hidden = false;

function filterWork(topic) {
  let total = 0;
  for (const card of workCards) {
    card.hidden = topic !== 'all' && !card.dataset.topics.split(' ').includes(topic);
    if (!card.hidden) total++;
  }
  for (const button of topics) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === topic));
  }
  count.textContent = total + (total === 1 ? ' project' : ' projects');
  const demo = document.querySelector('#brief-home-demo');
  if (demo.closest('article').hidden && demo.hasAttribute('src')) {
    demo.removeAttribute('src');
    demo.hidden = true;
    document.querySelector('[data-brief-play]').hidden = false;
  }
}

function restoreWork() {
  const url = new URL(location.href);
  const target = document.getElementById(url.hash.slice(1))?.closest('[data-topics]');
  let topic = url.searchParams.get('work');
  if (!topics.some(button => button.dataset.filter === topic)) topic = 'all';
  if (target && topic !== 'all' && !target.dataset.topics.split(' ').includes(topic)) {
    topic = 'all';
    url.searchParams.delete('work');
    history.replaceState(null, '', url);
  }
  filterWork(topic);
}

for (const button of topics) {
  button.addEventListener('click', () => {
    const topic = button.dataset.filter;
    if (button.getAttribute('aria-pressed') === 'true') return;
    const url = new URL(location.href);
    if (topic === 'all') url.searchParams.delete('work');
    else url.searchParams.set('work', topic);
    url.hash = 'projects';
    history.pushState(null, '', url);
    filterWork(topic);
    scheduleProgress();
  });
}
restoreWork();
window.addEventListener('popstate', () => {
  restoreWork();
  scheduleProgress();
});
for (const link of document.querySelectorAll('a[href="#banterboost"]')) {
  link.addEventListener('click', () => {
    // Reveal the target before the browser calculates the anchor's position.
    if (document.getElementById('banterboost').hidden) filterWork('all');
  });
}

// Keep tool names and categories searchable without maintaining a second list.
const toolSearch = document.querySelector('.tool-search');
const toolQuery = toolSearch.querySelector('input');
const clearSearch = toolSearch.querySelector('button');
const toolStatus = document.querySelector('.tool-status');
const toolList = document.querySelector('#tool-list');
const toolSuggestions = document.querySelector('.tool-suggestions');
const skillGroups = [...document.querySelectorAll('.skill-group')];
const skillColumns = document.querySelectorAll('.skill-column');
function filterToolkit() {
  const query = toolQuery.value.trim().toLowerCase();
  // C and R are languages in their own right.
  const singleLanguage = query === 'c' || query === 'r';
  let total = 0;
  for (const group of skillGroups) {
    const category = group.querySelector('h3').textContent.toLowerCase();
    const showCategory = query.length > 1 && category.includes(query);
    let matches = 0;
    for (const skill of group.querySelectorAll('.skill-pill')) {
      const name = skill.textContent.toLowerCase();
      skill.hidden = singleLanguage ? name !== query : !showCategory && !name.includes(query);
      if (!skill.hidden) matches++;
    }
    group.hidden = matches === 0;
    total += matches;
  }
  for (const column of skillColumns) column.hidden = !column.querySelector('.skill-group:not([hidden])');
  clearSearch.hidden = !toolQuery.value;
  toolSuggestions.hidden = total !== 0;
  toolStatus.textContent = !query ? '' : total === 0 ? 'No matching tools or skills' :
    total === 1 ? '1 match' : total + ' matches';
  // On wide screens the search field can stay in view as the results scroll past.
  if (document.activeElement === toolQuery && toolList.getBoundingClientRect().top < 80) {
    toolList.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
}
toolSearch.hidden = false;
toolQuery.addEventListener('input', filterToolkit);
function setToolQuery(value) {
  toolQuery.value = value;
  toolQuery.focus({ preventScroll: true });
  filterToolkit();
}
clearSearch.addEventListener('click', () => setToolQuery(''));
for (const suggestion of toolSuggestions.querySelectorAll('button')) {
  suggestion.addEventListener('click', () => setToolQuery(suggestion.textContent));
}
filterToolkit();

const sections = [...document.querySelectorAll('main section[id]')];
const menuLinks = [...navigation.querySelectorAll('a'), document.querySelector('.nav-contact')];
let currentSection;
const pageProgressBar = document.querySelector('.portfolio-progress');
let progressFrame = 0;
function updateScrollProgress() {
  progressFrame = 0;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pageProgress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  const percentage = Math.round(pageProgress * 100);
  const marker = Math.max(100, window.innerHeight * .3);
  const section = pageProgress >= .9999
    ? sections.at(-1)
    : sections.findLast(item => item.getBoundingClientRect().top <= marker);
  if (currentSection !== section) {
    currentSection = section;
    for (const link of menuLinks) {
      if (section && link.hash === '#' + section.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  document.documentElement.style.setProperty('--page-progress', String(pageProgress));
  document.documentElement.style.setProperty('--page-progress-percent', `${pageProgress * 100}%`);
  pageProgressBar.setAttribute('aria-valuenow', String(percentage));
  pageProgressBar.setAttribute('aria-valuetext', `${percentage}% explored`);
}
function scheduleProgress() {
  if (!progressFrame) progressFrame = requestAnimationFrame(updateScrollProgress);
}
window.addEventListener('scroll', scheduleProgress, { passive: true });
window.addEventListener('resize', scheduleProgress);
updateScrollProgress();
new ResizeObserver(scheduleProgress).observe(document.body);
