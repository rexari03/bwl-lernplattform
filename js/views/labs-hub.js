import { MODULES, getChapterMeta, getModuleById } from '../data/modules.js';
import { LABS, mountLab } from '../labs/labs-core.js';

export function renderLabsHub(container, focusedLabId = null) {
  if (focusedLabId && LABS[focusedLabId]) {
    const lab = LABS[focusedLabId];
    const ch = getChapterMeta(lab.chapterId);
    const mod = getModuleById(lab.moduleId);
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px">
        <a href="#labs" class="btn btn-sm">← Alle 20 Labore</a>
        <a href="#chapter/${ch.id}" class="btn btn-sm btn-primary">Zum Kapitel ${ch.num}: ${ch.shortTitle} →</a>
      </div>
      <div style="margin-bottom:8px">
        <span class="badge" style="background:${mod.color};color:#fff">Modul ${mod.num}: ${mod.title}</span>
      </div>
      <div id="focusedLabHost"></div>
    `;
    mountLab(focusedLabId, container.querySelector('#focusedLabHost'));
    return;
  }

  let activeMod = 'all';
  const entries = Object.entries(LABS);

  const draw = () => {
    const filtered = activeMod === 'all' ? entries : entries.filter(([, l]) => l.moduleId === activeMod);
    container.innerHTML = `
      <div class="chapter-header-card">
        <div class="hero-kicker">Interaktive Simulationen</div>
        <h1>Alle ${entries.length} BWL-Labore im Überblick</h1>
        <p class="chapter-lead">
          Experimentiere direkt mit Kennzahlen, Kurven, Organigrammen und Entscheidungsmatrizen.
        </p>
        <div class="pill-tabs" style="margin-top:16px;margin-bottom:0">
          <button class="pill-tab ${activeMod === 'all' ? 'active' : ''}" data-m="all">Alle (${entries.length})</button>
          ${MODULES.map((m) => `<button class="pill-tab ${activeMod === m.id ? 'active' : ''}" data-m="${m.id}">Modul ${m.num}</button>`).join('')}
        </div>
      </div>

      <div class="hub-grid">
        ${filtered.map(([id, lab]) => {
          const mod = getModuleById(lab.moduleId);
          const ch = getChapterMeta(lab.chapterId);
          return `
            <article class="hub-card">
              <div>
                <span class="badge" style="background:${mod.color};color:#fff;margin-bottom:8px">
                  Modul ${mod.num} · Kap. ${ch.num}
                </span>
                <h3 style="margin:4px 0 6px;font-size:1.03rem">${lab.title}</h3>
                <p style="margin:0;font-size:0.86rem;color:var(--ink-muted)">${lab.description}</p>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <a href="#labs/${id}" class="btn btn-primary btn-sm">Labor öffnen →</a>
                <a href="#chapter/${ch.id}" class="btn btn-sm">Kapitel</a>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
    container.querySelectorAll('[data-m]').forEach((b) => {
      b.onclick = () => { activeMod = b.dataset.m; draw(); };
    });
  };
  draw();
}
