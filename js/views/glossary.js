import { getChapterMeta } from '../data/modules.js';
import { GLOSSARY, FORMULAS } from '../data/glossary.js';

export function renderGlossary(container) {
  let tab = 'terms'; // 'terms' | 'formulas'
  let query = '';

  const sortedGlossary = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, 'de'));

  const draw = () => {
    const q = query.trim().toLowerCase();
    const filteredTerms = sortedGlossary.filter((g) =>
      !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
    );
    const filteredFormulas = FORMULAS.filter((f) =>
      !q || f.name.toLowerCase().includes(q) || f.formula.toLowerCase().includes(q) || f.note.toLowerCase().includes(q)
    );

    container.innerHTML = `
      <div class="chapter-header-card">
        <div class="hero-kicker">Nachschlagewerk</div>
        <h1>BWL-Glossar &amp; Formelsammlung</h1>
        <p class="chapter-lead">
          Alle wichtigen Fachbegriffe (${GLOSSARY.length}) und Prüfungsformeln (${FORMULAS.length}) direkt verlinkt mit dem passenden Kapitel.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-top:14px">
          <div class="pill-tabs" style="margin-bottom:0">
            <button class="pill-tab ${tab === 'terms' ? 'active' : ''}" data-gt="terms">Glossar A–Z (${filteredTerms.length})</button>
            <button class="pill-tab ${tab === 'formulas' ? 'active' : ''}" data-gt="formulas">Formelsammlung (${filteredFormulas.length})</button>
          </div>
          <div class="search-box" style="min-width:260px;flex:1;max-width:340px">
            <span class="search-icon">⌕</span>
            <input type="search" id="glossaryFilterInput" placeholder="Begriff oder Formel filtern…" value="${query.replace(/"/g, '&quot;')}" />
          </div>
        </div>
      </div>

      ${tab === 'terms' ? `
        <div class="glossary-grid">
          ${filteredTerms.map((g) => {
            const ch = getChapterMeta(g.chapterId);
            return `
              <article class="glossary-card">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                  <h4>${g.term}</h4>
                  <a href="#chapter/${ch.id}" class="search-badge" title="${ch.title}">Kap. ${ch.num} ↗</a>
                </div>
                <p>${g.def}</p>
              </article>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="module-roadmap">
          ${filteredFormulas.map((f) => {
            const ch = getChapterMeta(f.chapterId);
            return `
              <article class="module-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px">
                  <h3 style="margin:0;font-size:1.05rem">${f.name}</h3>
                  <a href="#chapter/${ch.id}" class="btn btn-sm">Kap. ${ch.num}: ${ch.shortTitle} ↗</a>
                </div>
                <div class="callout callout-formel" style="margin:8px 0">${f.formula}</div>
                <p style="margin:0;font-size:0.86rem;color:var(--ink-muted)">${f.note}</p>
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;

    container.querySelectorAll('[data-gt]').forEach((b) => {
      b.onclick = () => { tab = b.dataset.gt; draw(); };
    });
    const inp = container.querySelector('#glossaryFilterInput');
    inp.oninput = (e) => {
      query = e.target.value;
      const pos = inp.selectionStart;
      draw();
      const nextInp = container.querySelector('#glossaryFilterInput');
      if (nextInp) {
        nextInp.focus();
        nextInp.setSelectionRange(pos, pos);
      }
    };
  };

  draw();
}
