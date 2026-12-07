import { MODULES, CHAPTER_META, getChapterMeta } from '../data/modules.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { QUIZ_QUESTIONS } from '../data/quiz.js';
import { LABS } from '../labs/labs-core.js';
import { getState, getOverallProgress, isChapterCompleted, resetProgress } from '../state.js';

export function renderDashboard(container, onRefreshAll) {
  const state = getState();
  const prog = getOverallProgress(CHAPTER_META.length);
  const lastMeta = getChapterMeta(state.lastChapterId) || CHAPTER_META[0];
  const nextUnfinished = CHAPTER_META.find((c) => !isChapterCompleted(c.id)) || lastMeta;

  container.innerHTML = `
    <section class="hero-banner">
      <div>
        <div class="hero-kicker">Vollständige BWL-Lernplattform</div>
        <h1>Alle BWL-Grundlagen anschaulich verstehen &amp; trainieren</h1>
        <p>
          5 strukturierte Module, 19 kompakte Kapitel, ${Object.keys(LABS).length} interaktive Simulationen,
          ${FLASHCARDS.length} Karteikarten und ${QUIZ_QUESTIONS.length} Klausurfragen — inkl. korrigierter Prüfungsfallen.
        </p>
        <div class="hero-actions">
          <a href="#chapter/${nextUnfinished.id}" class="btn btn-primary">
            ${prog.done > 0 ? `Weiterlernen: Kap. ${nextUnfinished.num}` : 'Starten mit Kapitel 1'} →
          </a>
          <a href="#exam" class="btn">Klausur-Simulator</a>
          <a href="#labs" class="btn">Alle ${Object.keys(LABS).length} Labore</a>
        </div>
      </div>

      <div class="hero-stats-card">
        <div class="progress-row">
          <span>Gesamtfortschritt</span>
          <strong>${prog.pct} %</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${prog.pct}%"></div>
        </div>
        <div class="stat-grid-mini">
          <div class="stat-mini">
            <strong>${prog.done} / ${prog.totalChapters}</strong>
            <span>Kapitel gemeistert</span>
          </div>
          <div class="stat-mini">
            <strong>${prog.knownCards} / ${FLASHCARDS.length}</strong>
            <span>Karten gewusst</span>
          </div>
          <div class="stat-mini">
            <strong>${prog.quizCorrect} / ${QUIZ_QUESTIONS.length}</strong>
            <span>Fragen richtig</span>
          </div>
          <div class="stat-mini">
            <strong>${Object.keys(LABS).length}</strong>
            <span>Interaktive Labore</span>
          </div>
        </div>
        ${prog.done > 0 || prog.quizAnswered > 0 || prog.knownCards > 0
          ? `<button class="btn btn-sm" id="resetProgressBtn">Lernstand zurücksetzen</button>`
          : ''}
      </div>
    </section>

    <section class="quick-tiles">
      <a href="#chapter/${lastMeta.id}" class="quick-tile">
        <span class="quick-tile-icon">📖</span>
        <strong>Zuletzt gelesen</strong>
        <span>Kap. ${lastMeta.num}: ${lastMeta.shortTitle}</span>
      </a>
      <a href="#labs" class="quick-tile">
        <span class="quick-tile-icon">◈</span>
        <strong>Interaktive Labore</strong>
        <span>Bilanz, BEP, AfA, PLZ, Maslow &amp; mehr</span>
      </a>
      <a href="#flashcards" class="quick-tile">
        <span class="quick-tile-icon">⧉</span>
        <strong>Karteikarten-Deck</strong>
        <span>${FLASHCARDS.length} Lernkarten mit 3D-Flip</span>
      </a>
      <a href="#glossary" class="quick-tile">
        <span class="quick-tile-icon">§</span>
        <strong>Glossar &amp; Formeln</strong>
        <span>A–Z Nachschlagewerk &amp; Kennzahlen</span>
      </a>
    </section>

    <div class="section-heading">
      <h2>Lehrplan nach Modulen</h2>
      <span style="font-size:0.85rem;color:var(--ink-soft)">Alle Themen aus Vorlesungsskript &amp; Zusammenfassung</span>
    </div>

    <div class="module-roadmap">
      ${MODULES.map((mod) => {
        const chs = CHAPTER_META.filter((c) => c.moduleId === mod.id);
        const modDone = chs.filter((c) => isChapterCompleted(c.id)).length;
        return `
          <article class="module-card">
            <div class="module-card-header">
              <div class="module-title-group">
                <div class="module-badge-num" style="background:${mod.color}">${mod.num}</div>
                <div>
                  <h3>${mod.title}</h3>
                  <p>${mod.description}</p>
                </div>
              </div>
              <span class="badge" style="background:var(--surface-alt);border:1px solid var(--border)">
                ${modDone} / ${chs.length} gemeistert
              </span>
            </div>
            <div class="chapter-tile-grid">
              ${chs.map((c) => {
                const done = isChapterCompleted(c.id);
                return `
                  <a href="#chapter/${c.id}" class="chapter-tile">
                    <div>
                      <div class="chapter-tile-top">
                        <span>KAPITEL ${String(c.num).padStart(2, '0')}</span>
                        <span class="chapter-check ${done ? 'done' : ''}" title="${done ? 'Gemeistert' : 'Offen'}">✓</span>
                      </div>
                      <h4>${c.title}</h4>
                      <p>${c.subtitle}</p>
                    </div>
                    <div class="chapter-tile-footer">
                      <span>⏱ ${c.readingMinutes} Min.</span>
                      <span>${c.labIds.length} Labor${c.labIds.length > 1 ? 'e' : ''} · Quiz</span>
                    </div>
                  </a>
                `;
              }).join('')}
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;

  const resetBtn = container.querySelector('#resetProgressBtn');
  if (resetBtn) {
    resetBtn.onclick = () => {
      resetProgress();
      onRefreshAll();
    };
  }
}
