import { MODULES, CHAPTER_META, getChapterMeta } from './data/modules.js';
import { GLOSSARY } from './data/glossary.js';
import { LABS } from './labs/labs-core.js';
import { getState, setTheme, toggleTheme, isChapterCompleted, getOverallProgress } from './state.js';
import { renderDashboard } from './views/dashboard.js';
import { renderChapter } from './views/chapter.js';
import { renderLabsHub } from './views/labs-hub.js';
import { renderFlashcards } from './views/flashcards.js';
import { renderExam } from './views/exam.js';
import { renderGlossary } from './views/glossary.js';

const mainContent = document.getElementById('mainContent');
const sidebar = document.getElementById('sidebar');
const sidebarBackdrop = document.getElementById('sidebarBackdrop');
const sidebarCurriculum = document.getElementById('sidebarCurriculum');
const topbarBreadcrumb = document.getElementById('topbarBreadcrumb');
const globalSearchInput = document.getElementById('globalSearchInput');
const searchDropdown = document.getElementById('searchDropdown');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');

// Initialize theme
setTheme(getState().theme || 'light');
updateThemeIcon();

function updateThemeIcon() {
  themeIcon.textContent = getState().theme === 'dark' ? '☀' : '☾';
}

themeToggleBtn.onclick = () => {
  toggleTheme();
  updateThemeIcon();
};

// Mobile drawer
function setDrawer(open) {
  sidebar.classList.toggle('open', open);
  sidebarBackdrop.classList.toggle('open', open);
}
document.getElementById('mobileMenuBtn').onclick = () => setDrawer(true);
document.getElementById('sidebarCloseBtn').onclick = () => setDrawer(false);
sidebarBackdrop.onclick = () => setDrawer(false);

function updateProgressIndicators() {
  const prog = getOverallProgress(CHAPTER_META.length);
  document.getElementById('sidebarProgressPct').textContent = `${prog.pct}%`;
  document.getElementById('sidebarProgressFill').style.width = `${prog.pct}%`;
  document.getElementById('sidebarProgressMeta').textContent = `${prog.done} von ${prog.totalChapters} Kapiteln gemeistert`;
  document.getElementById('topbarProgressText').textContent = `${prog.done} / ${prog.totalChapters}`;
}

function buildSidebar(activeRoute, activeId) {
  sidebarCurriculum.innerHTML = MODULES.map((mod) => {
    const chs = CHAPTER_META.filter((c) => c.moduleId === mod.id);
    return `
      <div class="sidebar-module">
        <button class="sidebar-module-btn" type="button">
          <span class="sidebar-module-title">
            <span class="module-dot" style="background:${mod.color}"></span>
            <span>${mod.num}. ${mod.title}</span>
          </span>
        </button>
        <div class="sidebar-chapters">
          ${chs.map((c) => {
            const isAct = activeRoute === 'chapter' && activeId === c.id;
            const done = isChapterCompleted(c.id);
            return `
              <a href="#chapter/${c.id}" class="sidebar-chapter-link ${isAct ? 'active' : ''}">
                <span><span class="sidebar-chapter-num">${String(c.num).padStart(2, '0')}</span>${c.shortTitle}</span>
                <span class="chapter-check ${done ? 'done' : ''}">✓</span>
              </a>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.nav-pill[data-route]').forEach((el) => {
    el.classList.toggle('active', el.dataset.route === activeRoute);
  });

  sidebar.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setDrawer(false));
  });
}

function parseRoute() {
  const hash = (window.location.hash || '#dashboard').replace(/^#/, '');
  const [route, param] = hash.split('/');
  return { route: route || 'dashboard', param: param || null };
}

function renderRoute() {
  const { route, param } = parseRoute();
  updateProgressIndicators();
  buildSidebar(route, param);

  if (route === 'chapter' && param) {
    const meta = getChapterMeta(param);
    topbarBreadcrumb.textContent = meta ? `Kapitel ${meta.num}: ${meta.shortTitle}` : 'Kapitel';
    renderChapter(param, mainContent, () => {
      updateProgressIndicators();
      buildSidebar('chapter', param);
    });
  } else if (route === 'labs') {
    topbarBreadcrumb.textContent = param && LABS[param] ? `Labor: ${LABS[param].title}` : '20 Interaktive Labore';
    renderLabsHub(mainContent, param);
  } else if (route === 'flashcards') {
    topbarBreadcrumb.textContent = 'Karteikarten-Deck';
    renderFlashcards(mainContent, updateProgressIndicators);
  } else if (route === 'exam') {
    topbarBreadcrumb.textContent = 'Klausur-Simulator';
    renderExam(mainContent, updateProgressIndicators);
  } else if (route === 'glossary') {
    topbarBreadcrumb.textContent = 'Glossar & Formelsammlung';
    renderGlossary(mainContent);
  } else {
    topbarBreadcrumb.textContent = 'Übersicht & Lehrplan';
    renderDashboard(mainContent, renderRoute);
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('hashchange', renderRoute);

// Global instant search
const searchIndex = [
  ...CHAPTER_META.map((c) => ({
    type: 'Kapitel',
    title: `Kap. ${c.num}: ${c.title}`,
    sub: c.subtitle,
    searchText: `${c.title} ${c.subtitle} ${c.keywords.join(' ')}`.toLowerCase(),
    href: `#chapter/${c.id}`,
  })),
  ...Object.entries(LABS).map(([id, lab]) => ({
    type: 'Labor',
    title: lab.title,
    sub: lab.description,
    searchText: `${lab.title} ${lab.description}`.toLowerCase(),
    href: `#labs/${id}`,
  })),
  ...GLOSSARY.map((g) => ({
    type: 'Glossar',
    title: g.term,
    sub: g.def,
    searchText: `${g.term} ${g.def}`.toLowerCase(),
    href: `#chapter/${g.chapterId}`,
  })),
];

function updateSearchDropdown() {
  const q = globalSearchInput.value.trim().toLowerCase();
  if (!q) {
    searchDropdown.classList.add('hidden');
    return;
  }
  const hits = searchIndex.filter((it) => it.searchText.includes(q)).slice(0, 10);
  if (!hits.length) {
    searchDropdown.innerHTML = `<div class="search-item"><span class="search-item-sub">Keine Treffer für „${q}“</span></div>`;
  } else {
    searchDropdown.innerHTML = hits.map((h) => `
      <a class="search-item" href="${h.href}">
        <div style="min-width:0">
          <div class="search-item-title">${h.title}</div>
          <div class="search-item-sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${h.sub}</div>
        </div>
        <span class="search-badge">${h.type}</span>
      </a>
    `).join('');
  }
  searchDropdown.classList.remove('hidden');
  searchDropdown.querySelectorAll('a').forEach((a) => {
    a.onclick = () => {
      searchDropdown.classList.add('hidden');
      globalSearchInput.value = '';
    };
  });
}

globalSearchInput.addEventListener('input', updateSearchDropdown);
globalSearchInput.addEventListener('focus', updateSearchDropdown);
document.addEventListener('click', (e) => {
  if (!e.target.closest('.topbar-search-wrap')) {
    searchDropdown.classList.add('hidden');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
    e.preventDefault();
    globalSearchInput.focus();
  }
  if (e.key === 'Escape') {
    searchDropdown.classList.add('hidden');
    globalSearchInput.blur();
  }
});

// Initial render
renderRoute();
