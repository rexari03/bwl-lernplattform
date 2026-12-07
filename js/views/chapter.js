import { CHAPTER_META, getChapterMeta, getModuleById } from '../data/modules.js';
import { CHAPTERS } from '../data/chapters.js';
import { QUIZ_QUESTIONS } from '../data/quiz.js';
import { mountLab } from '../labs/labs-core.js';
import { isChapterCompleted, toggleChapterDone, setLastChapter, recordQuizAnswer } from '../state.js';

function renderBlock(block) {
  switch (block.type) {
    case 'text':
      return `<p class="block-text">${block.text}</p>`;
    case 'bullets':
      return `<ul class="block-bullets">${block.items.map((it) => `<li>${it}</li>`).join('')}</ul>`;
    case 'table':
      return `
        <div class="table-wrap">
          <table class="bwl-table">
            <thead><tr>${block.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>
              ${block.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    case 'cards':
      return `
        <div class="info-cards-grid">
          ${block.items.map((it) => `
            <div class="info-card">
              <h4>${it.title}</h4>
              ${it.text ? `<p>${it.text}</p>` : ''}
              ${it.bullets ? `<ul>${it.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    case 'compare':
      return `
        <div class="compare-grid">
          <div class="compare-col">
            <h4>${block.leftTitle}</h4>
            <ul>${block.leftItems.map((i) => `<li>${i}</li>`).join('')}</ul>
          </div>
          <div class="compare-col">
            <h4>${block.rightTitle}</h4>
            <ul>${block.rightItems.map((i) => `<li>${i}</li>`).join('')}</ul>
          </div>
        </div>
      `;
    case 'callout':
      return `
        <div class="callout callout-${block.variant || 'merksatz'}">
          ${block.title ? `<div class="callout-title">${block.title}</div>` : ''}
          <div>${block.text}</div>
        </div>
      `;
    case 'steps':
      return `
        <div class="steps-list">
          ${block.items.map((st, idx) => `
            <div class="step-item">
              <div class="step-num">${idx + 1}</div>
              <div class="step-body">
                <strong>${st.title}</strong>
                <span>${st.text}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    case 'lab':
      return `<div class="lab-placeholder" data-lab-id="${block.labId}"></div>`;
    default:
      return '';
  }
}

export function renderChapter(chapterId, container, onProgressChange) {
  const meta = getChapterMeta(chapterId);
  const content = CHAPTERS[chapterId];
  if (!meta || !content) {
    container.innerHTML = `<div class="callout callout-falle">Kapitel „${chapterId}“ nicht gefunden.</div>`;
    return;
  }
  setLastChapter(chapterId);
  const mod = getModuleById(meta.moduleId);
  const idx = CHAPTER_META.findIndex((c) => c.id === chapterId);
  const prev = idx > 0 ? CHAPTER_META[idx - 1] : null;
  const next = idx < CHAPTER_META.length - 1 ? CHAPTER_META[idx + 1] : null;
  const done = isChapterCompleted(chapterId);
  const questions = QUIZ_QUESTIONS.filter((q) => q.chapterId === chapterId);

  container.innerHTML = `
    <div class="chapter-header-card">
      <div class="chapter-meta-row">
        <span class="badge" style="background:${mod.color};color:#fff">
          Modul ${mod.num}: ${mod.title} · Kapitel ${meta.num}
        </span>
        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:0.82rem;color:var(--ink-soft)">⏱ ca. ${meta.readingMinutes} Min.</span>
          <button class="btn btn-sm ${done ? 'btn-success' : 'btn-primary'}" id="toggleDoneBtn">
            ${done ? '✓ Gemeistert' : 'Als gemeistert markieren'}
          </button>
        </div>
      </div>
      <h1>${meta.title}</h1>
      <p class="chapter-lead">${content.lead}</p>
    </div>

    ${content.sections.map((sec, sIdx) => `
      <section class="chapter-section">
        <h2>
          <span class="section-index-dot" style="background:${mod.color}">${sIdx + 1}</span>
          <span>${sec.title}</span>
        </h2>
        ${sec.blocks.map(renderBlock).join('')}
      </section>
    `).join('')}

    <section class="quiz-box" id="chapterQuizBox">
      <h2 style="margin:0 0 6px;font-size:1.2rem">Wissenscheck zu Kapitel ${meta.num}</h2>
      <p style="margin:0 0 16px;font-size:0.88rem;color:var(--ink-muted)">
        Teste dein Verständnis mit ${questions.length} Prüfungsfragen direkt zu diesem Kapitel.
      </p>
      <div id="chapterQuizList"></div>
    </section>

    <div class="chapter-nav-footer">
      <div>
        ${prev ? `<a href="#chapter/${prev.id}" class="btn">← Kap. ${prev.num}: ${prev.shortTitle}</a>` : `<a href="#dashboard" class="btn">← Zur Übersicht</a>`}
      </div>
      <div>
        ${next ? `<a href="#chapter/${next.id}" class="btn btn-primary">Kap. ${next.num}: ${next.shortTitle} →</a>` : `<a href="#exam" class="btn btn-primary">Zum Klausur-Simulator →</a>`}
      </div>
    </div>
  `;

  // Mount interactive labs inside sections
  container.querySelectorAll('.lab-placeholder').forEach((el) => {
    mountLab(el.dataset.labId, el);
  });

  // Mastered toggle
  const doneBtn = container.querySelector('#toggleDoneBtn');
  doneBtn.onclick = () => {
    const nowDone = toggleChapterDone(chapterId);
    doneBtn.className = `btn btn-sm ${nowDone ? 'btn-success' : 'btn-primary'}`;
    doneBtn.textContent = nowDone ? '✓ Gemeistert' : 'Als gemeistert markieren';
    onProgressChange();
  };

  // Render chapter mini-quiz
  const quizList = container.querySelector('#chapterQuizList');
  const answered = new Map();
  const drawQuiz = () => {
    quizList.innerHTML = questions.map((q, qIdx) => {
      const sel = answered.get(q.id);
      const isAnswered = sel !== undefined;
      return `
        <div class="quiz-question-card">
          <h4>${qIdx + 1}. ${q.question}</h4>
          <div class="quiz-options">
            ${q.options.map((opt, oIdx) => {
              let cls = 'quiz-option';
              if (isAnswered) {
                if (oIdx === q.correctIndex) cls += ' correct';
                else if (oIdx === sel) cls += ' wrong';
              }
              return `
                <button class="${cls}" data-qid="${q.id}" data-oidx="${oIdx}" ${isAnswered ? 'disabled' : ''}>
                  <span style="font-family:var(--font-mono);font-weight:700">${String.fromCharCode(65 + oIdx)}</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${isAnswered ? `<div class="quiz-explanation"><strong>${sel === q.correctIndex ? 'Richtig!' : 'Nicht ganz.'}</strong> ${q.explanation}</div>` : ''}
        </div>
      `;
    }).join('');

    quizList.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.onclick = () => {
        const qid = btn.dataset.qid;
        const oidx = +btn.dataset.oidx;
        const q = questions.find((x) => x.id === qid);
        answered.set(qid, oidx);
        recordQuizAnswer(qid, oidx === q.correctIndex);
        onProgressChange();
        drawQuiz();
      };
    });
  };
  drawQuiz();
}
