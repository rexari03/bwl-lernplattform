import { MODULES, getChapterMeta, getModuleById } from '../data/modules.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { getState, setCardStatus } from '../state.js';

export function renderFlashcards(container, onProgressChange) {
  let modFilter = 'all';
  let statusFilter = 'all'; // 'all' | 'learning' | 'known'
  let deck = [...FLASHCARDS];
  let idx = 0;
  let flipped = false;

  const rebuildDeck = () => {
    const mastery = getState().flashcardMastery;
    deck = FLASHCARDS.filter((c) => {
      if (modFilter !== 'all' && c.moduleId !== modFilter) return false;
      const st = mastery[c.id] || 'learning';
      if (statusFilter === 'known' && st !== 'known') return false;
      if (statusFilter === 'learning' && st === 'known') return false;
      return true;
    });
    idx = 0;
    flipped = false;
  };

  const shuffleDeck = () => {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    idx = 0;
    flipped = false;
    draw();
  };

  const draw = () => {
    const mastery = getState().flashcardMastery;
    const knownCount = FLASHCARDS.filter((c) => mastery[c.id] === 'known').length;
    const card = deck[idx];
    const mod = card ? getModuleById(card.moduleId) : null;
    const ch = card ? getChapterMeta(card.chapterId) : null;
    const cardStatus = card ? mastery[card.id] : null;

    container.innerHTML = `
      <div class="chapter-header-card">
        <div class="hero-kicker">Active Recall Training</div>
        <h1>Karteikarten-Deck (${FLASHCARDS.length} Karten)</h1>
        <p class="chapter-lead">
          Klicke auf eine Karte (oder drücke <code>Leertaste</code>), um die Antwort aufzudecken.
          Nutze <code>←</code> / <code>→</code> zum Navigieren.
        </p>
        <div class="pill-tabs" style="margin-top:14px">
          <button class="pill-tab ${modFilter === 'all' ? 'active' : ''}" data-mf="all">Alle Module</button>
          ${MODULES.map((m) => `<button class="pill-tab ${modFilter === m.id ? 'active' : ''}" data-mf="${m.id}">Modul ${m.num}</button>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <div class="pill-tabs" style="margin-bottom:0">
            <button class="pill-tab ${statusFilter === 'all' ? 'active' : ''}" data-sf="all">Alle (${FLASHCARDS.length})</button>
            <button class="pill-tab ${statusFilter === 'learning' ? 'active' : ''}" data-sf="learning">Noch üben</button>
            <button class="pill-tab ${statusFilter === 'known' ? 'active' : ''}" data-sf="known">Gewusst (${knownCount})</button>
          </div>
          <button class="btn btn-sm" id="fcShuffleBtn">🔀 Mischen</button>
        </div>
      </div>

      ${!card ? `
        <div class="callout callout-merksatz">
          <div class="callout-title">Keine Karten in diesem Filter</div>
          <div>Wähle „Alle“ oder wechsle das Modul, um weiterzulernen.</div>
        </div>
      ` : `
        <div style="max-width:680px;margin:0 auto">
          <div style="display:flex;justify-content:space-between;font-size:0.84rem;color:var(--ink-soft);margin-bottom:8px">
            <span>Karte ${idx + 1} von ${deck.length}</span>
            <span>${cardStatus === 'known' ? '✓ Gewusst' : cardStatus === 'learning' ? '↻ Noch üben' : 'Neu'}</span>
          </div>
          <div class="progress-track" style="margin-bottom:14px">
            <div class="progress-fill" style="width:${Math.round(((idx + 1) / deck.length) * 100)}%"></div>
          </div>

          <div class="flashcard-stage" id="fcStage">
            <div class="flashcard-inner ${flipped ? 'flipped' : ''}" id="fcInner" tabindex="0" role="button" aria-label="Karteikarte umdrehen">
              <div class="flashcard-face flashcard-front">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                  <span class="badge" style="background:${mod.color};color:#fff">Modul ${mod.num} · Kap. ${ch.num}</span>
                  <span style="font-size:0.78rem;color:var(--ink-soft)">Hinweis: ${card.hint}</span>
                </div>
                <div class="flashcard-body">${card.front}</div>
                <div style="text-align:center;font-size:0.8rem;color:var(--ink-soft)">Klicken zum Umdrehen ↻</div>
              </div>

              <div class="flashcard-face flashcard-back">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                  <span class="badge" style="background:var(--surface);border:1px solid var(--border)">Antwort</span>
                  <a href="#chapter/${ch.id}" class="btn btn-sm" onclick="event.stopPropagation()">Kapitel ${ch.num} ↗</a>
                </div>
                <div class="flashcard-body">${card.back}</div>
                <div style="text-align:center;font-size:0.8rem;color:var(--ink-soft)">Bewerte deinen Wissensstand unten</div>
              </div>
            </div>
          </div>

          <div class="flashcard-controls">
            <button class="btn" id="fcPrevBtn">← Zurück</button>
            <button class="btn" id="fcFlipBtn">Umdrehen</button>
            <button class="btn" id="fcLearnBtn" style="border-color:var(--warning);color:var(--warning)">↻ Nochmal üben</button>
            <button class="btn btn-success" id="fcKnownBtn">✓ Gewusst</button>
            <button class="btn" id="fcNextBtn">Weiter →</button>
          </div>
        </div>
      `}
    `;

    container.querySelectorAll('[data-mf]').forEach((b) => {
      b.onclick = () => { modFilter = b.dataset.mf; rebuildDeck(); draw(); };
    });
    container.querySelectorAll('[data-sf]').forEach((b) => {
      b.onclick = () => { statusFilter = b.dataset.sf; rebuildDeck(); draw(); };
    });
    container.querySelector('#fcShuffleBtn').onclick = shuffleDeck;

    if (!card) return;
    const flip = () => {
      flipped = !flipped;
      const inner = container.querySelector('#fcInner');
      if (inner) inner.classList.toggle('flipped', flipped);
    };
    const next = () => { idx = (idx + 1) % deck.length; flipped = false; draw(); };
    const prev = () => { idx = (idx - 1 + deck.length) % deck.length; flipped = false; draw(); };

    container.querySelector('#fcInner').onclick = flip;
    container.querySelector('#fcFlipBtn').onclick = flip;
    container.querySelector('#fcNextBtn').onclick = next;
    container.querySelector('#fcPrevBtn').onclick = prev;
    container.querySelector('#fcKnownBtn').onclick = () => {
      setCardStatus(card.id, 'known');
      onProgressChange();
      next();
    };
    container.querySelector('#fcLearnBtn').onclick = () => {
      setCardStatus(card.id, 'learning');
      onProgressChange();
      next();
    };

    const onKey = (e) => {
      if (!container.querySelector('#fcInner')) {
        window.removeEventListener('keydown', onKey);
        return;
      }
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      if (e.code === 'Space') { e.preventDefault(); flip(); }
      else if (e.code === 'ArrowRight') { next(); }
      else if (e.code === 'ArrowLeft') { prev(); }
    };
    window.removeEventListener('keydown', window.__bwlFcKeyHandler);
    window.__bwlFcKeyHandler = onKey;
    window.addEventListener('keydown', onKey);
  };

  rebuildDeck();
  draw();
}
