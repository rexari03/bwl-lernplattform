import { MODULES, getChapterMeta, getModuleById } from '../data/modules.js';
import { QUIZ_QUESTIONS } from '../data/quiz.js';
import { recordQuizAnswer } from '../state.js';

export function renderExam(container, onProgressChange) {
  let stage = 'setup'; // 'setup' | 'running' | 'result'
  let scopeMod = 'all';
  let count = 20;
  let useTimer = true;
  let questions = [];
  let answers = {};
  let current = 0;
  let secondsLeft = 0;
  let timerId = null;

  const stopTimer = () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const startExam = () => {
    const pool = scopeMod === 'all'
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.moduleId === scopeMod);
    const chosenCount = count === 'all' ? pool.length : Math.min(Number(count), pool.length);
    questions = shuffle(pool).slice(0, chosenCount);
    answers = {};
    current = 0;
    stage = 'running';
    stopTimer();
    if (useTimer) {
      secondsLeft = chosenCount * 45;
      timerId = setInterval(() => {
        if (!container.querySelector('#examTimerBadge')) {
          stopTimer();
          return;
        }
        secondsLeft -= 1;
        const badge = container.querySelector('#examTimerBadge');
        if (badge) badge.textContent = formatTime(Math.max(0, secondsLeft));
        if (secondsLeft <= 0) {
          finishExam();
        }
      }, 1000);
    }
    draw();
  };

  const finishExam = () => {
    stopTimer();
    questions.forEach((q) => {
      if (answers[q.id] !== undefined) {
        recordQuizAnswer(q.id, answers[q.id] === q.correctIndex);
      }
    });
    onProgressChange();
    stage = 'result';
    draw();
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const draw = () => {
    if (stage === 'setup') {
      const avail = scopeMod === 'all' ? QUIZ_QUESTIONS.length : QUIZ_QUESTIONS.filter((q) => q.moduleId === scopeMod).length;
      container.innerHTML = `
        <div class="chapter-header-card">
          <div class="hero-kicker">Prüfungsvorbereitung</div>
          <h1>BWL Klausur-Simulator</h1>
          <p class="chapter-lead">
            Stelle dir deine Probeklausur aus ${QUIZ_QUESTIONS.length} geprüften Fragen zusammen — mit Auswertung nach Modulen und Musterlösungen.
          </p>
        </div>

        <div class="chapter-section">
          <h2>Klausur konfigurieren</h2>
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Themenbereich</span></label>
              <select id="exScope">
                <option value="all" ${scopeMod === 'all' ? 'selected' : ''}>Alle 5 Module (${QUIZ_QUESTIONS.length} Fragen)</option>
                ${MODULES.map((m) => `<option value="${m.id}" ${scopeMod === m.id ? 'selected' : ''}>Modul ${m.num}: ${m.title}</option>`).join('')}
              </select>
            </div>
            <div class="control-group">
              <label><span>Anzahl der Fragen (verfügbar: ${avail})</span></label>
              <select id="exCount">
                <option value="10" ${count === 10 ? 'selected' : ''}>10 Fragen (Kurztest)</option>
                <option value="20" ${count === 20 ? 'selected' : ''}>20 Fragen (Standard)</option>
                <option value="40" ${count === 40 ? 'selected' : ''}>40 Fragen (Intensiv)</option>
                <option value="all" ${count === 'all' ? 'selected' : ''}>Alle verfügbaren (${avail})</option>
              </select>
            </div>
            <div class="control-group">
              <label><span>Zeitlimit (45 Sek. / Frage)</span></label>
              <select id="exTimer">
                <option value="yes" ${useTimer ? 'selected' : ''}>Mit Timer</option>
                <option value="no" ${!useTimer ? 'selected' : ''}>Ohne Zeitdruck</option>
              </select>
            </div>
          </div>
          <button class="btn btn-primary" id="exStartBtn">Probeklausur starten →</button>
        </div>
      `;
      container.querySelector('#exScope').onchange = (e) => { scopeMod = e.target.value; draw(); };
      container.querySelector('#exCount').onchange = (e) => { count = e.target.value === 'all' ? 'all' : +e.target.value; };
      container.querySelector('#exTimer').onchange = (e) => { useTimer = e.target.value === 'yes'; };
      container.querySelector('#exStartBtn').onclick = startExam;
      return;
    }

    if (stage === 'running') {
      const q = questions[current];
      const mod = getModuleById(q.moduleId);
      const ch = getChapterMeta(q.chapterId);
      const answeredCount = Object.keys(answers).length;
      const sel = answers[q.id];

      container.innerHTML = `
        <div class="chapter-header-card">
          <div class="chapter-meta-row">
            <span class="badge" style="background:${mod.color};color:#fff">
              Frage ${current + 1} / ${questions.length} · Kap. ${ch.num}
            </span>
            <div style="display:flex;gap:10px;align-items:center">
              ${useTimer ? `<span class="badge" id="examTimerBadge" style="background:var(--surface-alt);border:1px solid var(--border)">${formatTime(secondsLeft)}</span>` : ''}
              <button class="btn btn-sm btn-primary" id="exSubmitBtn">Abgeben (${answeredCount}/${questions.length})</button>
            </div>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${Math.round(((current + 1) / questions.length) * 100)}%"></div>
          </div>
        </div>

        <div class="chapter-section">
          <h2 style="margin-bottom:14px">${q.question}</h2>
          <div class="quiz-options">
            ${q.options.map((opt, oIdx) => `
              <button class="quiz-option ${sel === oIdx ? 'selected' : ''}" data-oidx="${oIdx}">
                <span style="font-family:var(--font-mono);font-weight:700">${String.fromCharCode(65 + oIdx)}</span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
          <div class="chapter-nav-footer" style="margin-top:18px">
            <button class="btn" id="exPrevBtn" ${current === 0 ? 'disabled' : ''}>← Vorherige</button>
            <div style="display:flex;gap:8px">
              ${current < questions.length - 1
                ? `<button class="btn btn-primary" id="exNextBtn">Nächste Frage →</button>`
                : `<button class="btn btn-success" id="exFinishBtn">Klausur auswerten ✓</button>`}
            </div>
          </div>
        </div>

        <div class="chapter-section">
          <div style="font-size:0.82rem;color:var(--ink-soft);margin-bottom:8px">Fragen-Navigator</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${questions.map((item, i) => `
              <button class="btn btn-sm ${i === current ? 'btn-primary' : ''}" data-jump="${i}" style="min-width:36px;${answers[item.id] !== undefined && i !== current ? 'border-color:var(--success)' : ''}">
                ${i + 1}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      container.querySelectorAll('.quiz-option').forEach((b) => {
        b.onclick = () => {
          answers[q.id] = +b.dataset.oidx;
          draw();
        };
      });
      container.querySelectorAll('[data-jump]').forEach((b) => {
        b.onclick = () => { current = +b.dataset.jump; draw(); };
      });
      const prevBtn = container.querySelector('#exPrevBtn');
      if (prevBtn) prevBtn.onclick = () => { if (current > 0) { current -= 1; draw(); } };
      const nextBtn = container.querySelector('#exNextBtn');
      if (nextBtn) nextBtn.onclick = () => { current += 1; draw(); };
      const finishBtn = container.querySelector('#exFinishBtn');
      if (finishBtn) finishBtn.onclick = finishExam;
      container.querySelector('#exSubmitBtn').onclick = finishExam;
      return;
    }

    // Result stage
    const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((correctCount / questions.length) * 100);
    const passed = pct >= 50;

    container.innerHTML = `
      <div class="chapter-header-card">
        <div class="hero-kicker">Klausur-Auswertung</div>
        <h1>${correctCount} von ${questions.length} richtig (${pct} %) — ${passed ? 'Bestanden ✓' : 'Weiter üben!'}</h1>
        <p class="chapter-lead">
          ${pct >= 85 ? 'Hervorragend! Du beherrschst die BWL-Grundlagen sehr sicher.'
            : pct >= 65 ? 'Solide Leistung — wiederhole gezielt die markierten Lücken.'
            : 'Nutze die Erklärungen unten und die interaktiven Labore zur Wiederholung.'}
        </p>
        <div class="hero-actions" style="margin-top:14px">
          <button class="btn btn-primary" id="exRetryBtn">Neue Probeklausur starten</button>
          <a href="#dashboard" class="btn">Zur Übersicht</a>
        </div>
      </div>

      <div class="chapter-section">
        <h2>Ergebnis nach Modulen</h2>
        <div class="info-cards-grid">
          ${MODULES.map((m) => {
            const mQs = questions.filter((q) => q.moduleId === m.id);
            if (!mQs.length) return '';
            const mOk = mQs.filter((q) => answers[q.id] === q.correctIndex).length;
            const mPct = Math.round((mOk / mQs.length) * 100);
            return `
              <div class="info-card">
                <h4>Modul ${m.num}: ${m.title}</h4>
                <p><strong>${mOk} / ${mQs.length}</strong> (${mPct} %)</p>
                <div class="progress-track" style="margin-top:8px">
                  <div class="progress-fill" style="width:${mPct}%;background:${m.color}"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="chapter-section">
        <h2>Musterlösungen &amp; Erklärungen</h2>
        ${questions.map((q, i) => {
          const sel = answers[q.id];
          const ok = sel === q.correctIndex;
          const ch = getChapterMeta(q.chapterId);
          return `
            <div class="quiz-question-card">
              <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;font-size:0.78rem">
                <span style="color:${ok ? 'var(--success)' : 'var(--danger)'};font-weight:700">
                  ${ok ? '✓ Richtig' : sel === undefined ? '— Nicht beantwortet' : '✗ Falsch'}
                </span>
                <a href="#chapter/${ch.id}" style="color:var(--accent)">Kap. ${ch.num}: ${ch.shortTitle} ↗</a>
              </div>
              <h4>${i + 1}. ${q.question}</h4>
              <div style="font-size:0.86rem;margin-bottom:6px">
                <div><strong>Richtige Antwort:</strong> ${q.options[q.correctIndex]}</div>
                ${!ok && sel !== undefined ? `<div style="color:var(--danger)"><strong>Deine Wahl:</strong> ${q.options[sel]}</div>` : ''}
              </div>
              <div class="quiz-explanation">${q.explanation}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    container.querySelector('#exRetryBtn').onclick = () => { stage = 'setup'; draw(); };
  };

  draw();
}
