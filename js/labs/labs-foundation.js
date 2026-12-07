export const LABS_FOUNDATION = {
  'lab-oek-prinzip': {
    title: 'Ökonomisches Prinzip: Szenario-Trainer & Ressourcen-Simulator',
    moduleId: 'mod-1',
    chapterId: 'ch-01',
    description: 'Prüfe reale BWL-Situationen auf Maximum- vs. Minimumprinzip und teste, wie Input und Output zusammenhängen.',
    render(container) {
      const scenarios = [
        { text: 'Mit einem festen Werbebudget von 2.000 € möglichst viele Neukunden gewinnen.', answer: 'max', explain: 'Input (2.000 €) ist fix → Output (Neukunden) wird maximiert = Maximumprinzip.' },
        { text: 'Genau 1.000 Pakete so günstig und schnell wie möglich ausliefern.', answer: 'min', explain: 'Output (1.000 Pakete) steht fest → Input (Kosten/Zeit) wird minimiert = Minimumprinzip.' },
        { text: 'In 4 Wochen Lernzeit die bestmögliche BWL-Klausurnote erreichen.', answer: 'max', explain: 'Input (4 Wochen Zeit) ist fix → Output (Note) wird maximiert = Maximumprinzip.' },
        { text: 'Einen definierten Qualitätsstandard mit minimalem Rohstoffeinsatz erfüllen.', answer: 'min', explain: 'Output (Qualitätsstandard) ist fix → Input (Rohstoffe) wird minimiert = Minimumprinzip.' },
        { text: 'Mit minimalen Kosten gleichzeitig den maximalen Gewinn ohne Obergrenze erreichen.', answer: 'invalid', explain: 'Unmöglich! Es darf immer nur eine Größe optimiert werden, während die andere fix ist.' },
      ];
      let idx = 0;
      let feedback = '';
      let budget = 5000;
      let costPerUnit = 25;

      const draw = () => {
        const s = scenarios[idx];
        const maxOutput = Math.floor(budget / costPerUnit);
        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Budget (Input fix):</span><span>${budget.toLocaleString('de-DE')} €</span></label>
              <input type="range" id="oekBudget" min="1000" max="15000" step="500" value="${budget}" />
            </div>
            <div class="control-group">
              <label><span>Kosten pro Stück:</span><span>${costPerUnit} €</span></label>
              <input type="range" id="oekCost" min="10" max="100" step="5" value="${costPerUnit}" />
            </div>
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>Maximaler Output bei festem Budget</span><strong>${maxOutput} Stück</strong></div>
            <div class="lab-kpi"><span>Minimaler Input für 200 Stück</span><strong>${(200 * costPerUnit).toLocaleString('de-DE')} €</strong></div>
          </div>
          <div class="quiz-question-card" style="margin-top:12px;margin-bottom:0">
            <div style="font-size:0.78rem;color:var(--ink-soft);margin-bottom:6px">Szenario ${idx + 1} von ${scenarios.length}</div>
            <h4>„${s.text}“</h4>
            <div class="pill-tabs" style="margin-bottom:8px">
              <button class="pill-tab" data-ans="max">Maximumprinzip</button>
              <button class="pill-tab" data-ans="min">Minimumprinzip</button>
              <button class="pill-tab" data-ans="invalid">Unmöglich / Denkfehler</button>
            </div>
            ${feedback ? `<div class="quiz-explanation">${feedback}</div>` : ''}
            <div style="margin-top:10px">
              <button class="btn btn-sm" id="oekNextBtn">Nächstes Szenario →</button>
            </div>
          </div>
        `;
        container.querySelector('#oekBudget').oninput = (e) => { budget = +e.target.value; draw(); };
        container.querySelector('#oekCost').oninput = (e) => { costPerUnit = +e.target.value; draw(); };
        container.querySelectorAll('[data-ans]').forEach((btn) => {
          btn.onclick = () => {
            const ok = btn.dataset.ans === s.answer;
            feedback = `<strong>${ok ? 'Richtig!' : 'Nicht ganz.'}</strong> ${s.explain}`;
            draw();
          };
        });
        container.querySelector('#oekNextBtn').onclick = () => {
          idx = (idx + 1) % scenarios.length;
          feedback = '';
          draw();
        };
      };
      draw();
    },
  },

  'lab-sektoren': {
    title: 'Strukturwandel-Explorer (Deutschland 1950–2019)',
    moduleId: 'mod-1',
    chapterId: 'ch-02',
    description: 'Bewege den Jahres-Slider (bpb-Daten) und beobachte den historischen Wandel von Primär-, Sekundär- und Tertiärsektor.',
    render(container) {
      const years = [
        { year: 1950, emp: 19.6, p: 24.6, s: 42.9, t: 32.5 },
        { year: 1965, emp: 26.8, p: 10.7, s: 49.2, t: 40.1 },
        { year: 1980, emp: 27.4, p: 5.1, s: 41.1, t: 53.8 },
        { year: 1995, emp: 38.0, p: 2.3, s: 31.9, t: 65.9 },
        { year: 2010, emp: 41.0, p: 1.6, s: 24.4, t: 74.0 },
        { year: 2019, emp: 45.2, p: 1.3, s: 24.1, t: 74.5 },
      ];
      let activeIdx = 5;

      const draw = () => {
        const cur = years[activeIdx];
        const barsSvg = years.map((d, i) => {
          const x = 48 + i * 95;
          const hT = d.t * 2.1;
          const hS = d.s * 2.1;
          const hP = d.p * 2.1;
          const yT = 240 - hT;
          const yS = yT - hS;
          const yP = yS - hP;
          const isSel = i === activeIdx;
          return `
            <g class="sector-bar-col" data-i="${i}" style="cursor:pointer;opacity:${isSel ? 1 : 0.65}">
              <rect x="${x}" y="${yP}" width="54" height="${Math.max(hP, 2)}" fill="#f59e0b" rx="2"/>
              <rect x="${x}" y="${yS}" width="54" height="${hS}" fill="#1e40af"/>
              <rect x="${x}" y="${yT}" width="54" height="${hT}" fill="#15803d" rx="2"/>
              ${isSel ? `<rect x="${x - 3}" y="${yP - 3}" width="60" height="${hP + hS + hT + 6}" fill="none" stroke="var(--accent)" stroke-width="2.5" rx="4"/>` : ''}
              <text x="${x + 27}" y="262" text-anchor="middle" font-size="12" font-weight="${isSel ? '700' : '500'}" fill="currentColor">${d.year}</text>
              <text x="${x + 27}" y="22" text-anchor="middle" font-size="11" fill="var(--ink-soft)">${d.emp} Mio.</text>
            </g>
          `;
        }).join('');

        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Jahr auswählen:</span><strong>${cur.year} (${cur.emp} Mio. Erwerbstätige)</strong></label>
              <input type="range" id="secYearRange" min="0" max="${years.length - 1}" value="${activeIdx}" />
            </div>
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>Primärer Sektor (Agrar)</span><strong style="color:#d97706">${cur.p} %</strong></div>
            <div class="lab-kpi"><span>Sekundärer Sektor (Industrie)</span><strong style="color:#2563eb">${cur.s} %</strong></div>
            <div class="lab-kpi"><span>Tertiärer Sektor (Dienste)</span><strong style="color:#059669">${cur.t} %</strong></div>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 640 280" aria-label="Wirtschaftssektoren 1950 bis 2019">
              <line x1="34" y1="240" x2="615" y2="240" stroke="var(--border-strong)" stroke-width="1.5"/>
              ${barsSvg}
            </svg>
          </div>
          <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:10px;font-size:0.82rem">
            <span><strong style="color:#f59e0b">■</strong> Primärer Sektor (Land-/Forstwirtschaft)</span>
            <span><strong style="color:#1e40af">■</strong> Sekundärer Sektor (Produzierendes Gewerbe)</span>
            <span><strong style="color:#15803d">■</strong> Tertiärer Sektor (Dienstleistungen; Quartär &lt;1 %)</span>
          </div>
        `;
        container.querySelector('#secYearRange').oninput = (e) => { activeIdx = +e.target.value; draw(); };
        container.querySelectorAll('.sector-bar-col').forEach((g) => {
          g.onclick = () => { activeIdx = +g.dataset.i; draw(); };
        });
      };
      draw();
    },
  },

  'lab-rechtsformen': {
    title: 'Rechtsform-Berater & Vergleichsmatrix',
    moduleId: 'mod-1',
    chapterId: 'ch-03',
    description: 'Finde die passende Rechtsform für dein Vorhaben anhand von Gründerzahl, Haftungswunsch und Startkapital.',
    render(container) {
      const forms = [
        { name: 'Einzelunternehmen', cat: 'Einzel', founders: 1, cap: 0, limited: false, hr: 'Nein (ab 250k € Umsatz e.K.)', tax: 'ESt, USt, ggf. GewSt', note: 'Schnell & günstig, volle Kontrolle, volle Privathaftung.' },
        { name: 'Einzelkaufmann (e.K.)', cat: 'Einzel', founders: 1, cap: 0, limited: false, hr: 'Ja', tax: 'ESt, USt, GewSt', note: 'Kaufmännisches Einzelunternehmen, Prokura möglich.' },
        { name: 'GbR', cat: 'Person', founders: 2, cap: 0, limited: false, hr: 'Nein (eGbR optional)', tax: 'ESt (anteilig), USt, GewSt', note: 'Einfacher Zusammenschluss von ≥ 2 Personen, volle Haftung.' },
        { name: 'OHG', cat: 'Person', founders: 2, cap: 0, limited: false, hr: 'Ja', tax: 'ESt (anteilig), USt, GewSt', note: 'Handelsgewerbe mit ≥ 2 voll haftenden Gesellschaftern.' },
        { name: 'KG', cat: 'Person', founders: 2, cap: 0, limited: 'teilweise', hr: 'Ja', tax: 'ESt (anteilig), USt, GewSt', note: 'Komplementär haftet voll, Kommanditist nur bis zur Einlage.' },
        { name: 'UG (haftungsbeschränkt)', cat: 'Kapital', founders: 1, cap: 1, limited: true, hr: 'Ja', tax: 'KSt, GewSt, USt, KapESt', note: 'Ab 1 € Startkapital, beschränkte Haftung, Ansparpflicht.' },
        { name: 'GmbH', cat: 'Kapital', founders: 1, cap: 25000, limited: true, hr: 'Ja', tax: 'KSt, GewSt, USt, KapESt', note: 'Hohes Ansehen, 25.000 € Stammkapital (12.500 € Einzahlung).' },
        { name: 'AG', cat: 'Kapital', founders: 1, cap: 50000, limited: true, hr: 'Ja', tax: 'KSt, GewSt, USt, KapESt', note: 'Kapitalbeschaffung über Aktien, Vorstand + Aufsichtsrat + HV.' },
      ];
      let founders = '1';
      let wantLimited = 'egal';
      let maxCap = 25000;

      const draw = () => {
        const matches = forms.filter((f) => {
          if (founders === '1' && f.founders > 1) return false;
          if (wantLimited === 'ja' && f.limited !== true) return false;
          if (wantLimited === 'nein' && f.limited === true) return false;
          if (f.cap > maxCap) return false;
          return true;
        });
        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Gründerzahl</span></label>
              <select id="rfFounders">
                <option value="1" ${founders === '1' ? 'selected' : ''}>Alleine (1 Person)</option>
                <option value="2+" ${founders === '2+' ? 'selected' : ''}>Team (≥ 2 Personen)</option>
              </select>
            </div>
            <div class="control-group">
              <label><span>Haftungsbeschränkung gewünscht?</span></label>
              <select id="rfLimit">
                <option value="egal" ${wantLimited === 'egal' ? 'selected' : ''}>Egal / Alle zeigen</option>
                <option value="ja" ${wantLimited === 'ja' ? 'selected' : ''}>Ja (nur Firmenvermögen)</option>
                <option value="nein" ${wantLimited === 'nein' ? 'selected' : ''}>Nein / nicht nötig</option>
              </select>
            </div>
            <div class="control-group">
              <label><span>Verfügbares Kapital:</span><strong>${maxCap.toLocaleString('de-DE')} €</strong></label>
              <input type="range" id="rfCap" min="0" max="60000" step="5000" value="${maxCap}" />
            </div>
          </div>
          <div class="table-wrap">
            <table class="bwl-table">
              <thead><tr><th>Rechtsform</th><th>Min.-Kapital</th><th>Haftung</th><th>HR-Eintrag</th><th>Besonderheit</th></tr></thead>
              <tbody>
                ${matches.length ? matches.map((f) => `
                  <tr>
                    <td><strong>${f.name}</strong></td>
                    <td>${f.cap.toLocaleString('de-DE')} €</td>
                    <td>${f.limited === true ? 'Beschränkt' : f.limited === 'teilweise' ? 'Gemischt (KG)' : 'Unbeschränkt'}</td>
                    <td>${f.hr}</td>
                    <td>${f.note}</td>
                  </tr>
                `).join('') : '<tr><td colspan="5">Keine Rechtsform erfüllt diese strenge Kombination — erhöhe das Kapital oder lockere einen Filter.</td></tr>'}
              </tbody>
            </table>
          </div>
        `;
        container.querySelector('#rfFounders').onchange = (e) => { founders = e.target.value; draw(); };
        container.querySelector('#rfLimit').onchange = (e) => { wantLimited = e.target.value; draw(); };
        container.querySelector('#rfCap').oninput = (e) => { maxCap = +e.target.value; draw(); };
      };
      draw();
    },
  },

  'lab-kmu': {
    title: 'KMU-Klassifikator & Größenvergleich',
    moduleId: 'mod-1',
    chapterId: 'ch-04',
    description: 'Stelle Mitarbeiterzahl und Jahresumsatz ein, um ein Unternehmen nach EU-Kriterien einzuordnen.',
    render(container) {
      let ma = 35;
      let umsatz = 4.5; // Mio €
      const draw = () => {
        let cls = 'Großunternehmen';
        let info = 'Macht < 1 % aller Unternehmen aus, stellt aber ~45 % aller Arbeitsplätze.';
        let badgeColor = '#dc2626';
        if (ma < 10 && umsatz <= 2) {
          cls = 'Kleinstunternehmen';
          info = '~85 % aller Unternehmen in Deutschland, ~20 % der Beschäftigten.';
          badgeColor = '#059669';
        } else if (ma < 50 && umsatz <= 10) {
          cls = 'Kleines Unternehmen';
          info = '~10 % aller Unternehmen, ~20 % der Beschäftigten (Rückgrat der Wirtschaft).';
          badgeColor = '#2563eb';
        } else if (ma < 250 && umsatz <= 50) {
          cls = 'Mittelständisches Unternehmen';
          info = '~3 % aller Unternehmen, ~18 % der Beschäftigten (z. B. spezialisierte Tech-Betriebe).';
          badgeColor = '#d97706';
        }
        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Mitarbeiterzahl:</span><strong>${ma} MA</strong></label>
              <input type="range" id="kmuMa" min="1" max="400" value="${ma}" />
            </div>
            <div class="control-group">
              <label><span>Jahresumsatz:</span><strong>${umsatz.toFixed(1)} Mio. €</strong></label>
              <input type="range" id="kmuUms" min="0.2" max="80" step="0.2" value="${umsatz}" />
            </div>
          </div>
          <div class="callout" style="border-left-color:${badgeColor};margin-bottom:14px">
            <div class="callout-title">Einstufung: ${cls}</div>
            <div>${info}</div>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 600 130" aria-label="Unternehmensanteile vs Beschäftigtenanteile">
              <text x="10" y="24" font-size="12" font-weight="700" fill="currentColor">Anteil an Unternehmen (~%)</text>
              <rect x="10" y="32" width="476" height="22" fill="#059669" rx="3"/>
              <rect x="488" y="32" width="56" height="22" fill="#2563eb"/>
              <rect x="546" y="32" width="17" height="22" fill="#d97706"/>
              <rect x="565" y="32" width="6" height="22" fill="#dc2626" rx="2"/>
              <text x="240" y="47" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">Kleinst ~85%</text>
              <text x="10" y="84" font-size="12" font-weight="700" fill="currentColor">Anteil an Beschäftigten (~%)</text>
              <rect x="10" y="92" width="110" height="22" fill="#059669" rx="3"/>
              <rect x="122" y="92" width="110" height="22" fill="#2563eb"/>
              <rect x="234" y="92" width="100" height="22" fill="#d97706"/>
              <rect x="336" y="92" width="250" height="22" fill="#dc2626" rx="3"/>
              <text x="65" y="107" text-anchor="middle" font-size="11" fill="#fff">~20%</text>
              <text x="177" y="107" text-anchor="middle" font-size="11" fill="#fff">~20%</text>
              <text x="284" y="107" text-anchor="middle" font-size="11" fill="#fff">~18%</text>
              <text x="461" y="107" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">Groß ~45%</text>
            </svg>
          </div>
        `;
        container.querySelector('#kmuMa').oninput = (e) => { ma = +e.target.value; draw(); };
        container.querySelector('#kmuUms').oninput = (e) => { umsatz = +e.target.value; draw(); };
      };
      draw();
    },
  },

  'lab-smart': {
    title: 'SMART-Ziel-Prüfer & Formal-/Sachziel-Check',
    moduleId: 'mod-2',
    chapterId: 'ch-05',
    description: 'Teste konkrete Zielformulierungen auf alle 5 SMART-Kriterien.',
    render(container) {
      const checks = { S: true, M: true, A: true, R: true, T: false };
      let preset = 0;
      const presets = [
        { title: '„Wir wollen den Online-Umsatz im Segment B2B bis zum 31.12. um 15 % steigern.“', S: true, M: true, A: true, R: true, T: true },
        { title: '„Wir wollen irgendwie bekannter werden.“', S: false, M: false, A: true, R: true, T: false },
        { title: '„Wir möchten unseren Gewinn nächstes Jahr verzehnfachen.“', S: true, M: true, A: false, R: true, T: true },
      ];
      const labels = {
        S: ['Specific', 'Konkret und eindeutig formuliert?'],
        M: ['Measurable', 'In Zahlen oder klaren Indikatoren messbar?'],
        A: ['Achievable', 'Mit den vorhandenen Mitteln erreichbar?'],
        R: ['Relevant', 'Zahlt auf Vision, Mission & Formalziele ein?'],
        T: ['Timeframe', 'Mit klarem Enddatum / Zeitrahmen versehen?'],
      };
      const applyPreset = (i) => {
        preset = i;
        Object.assign(checks, presets[i]);
      };
      applyPreset(0);
      const draw = () => {
        const score = Object.values(checks).filter(Boolean).length;
        container.innerHTML = `
          <div class="pill-tabs">
            ${presets.map((p, i) => `<button class="pill-tab ${i === preset ? 'active' : ''}" data-pre="${i}">Beispiel ${i + 1}</button>`).join('')}
          </div>
          <div class="callout callout-beispiel" style="margin-top:0">${presets[preset].title}</div>
          <div class="info-cards-grid">
            ${Object.entries(labels).map(([k, [name, desc]]) => `
              <button class="info-card" data-key="${k}" style="text-align:left;cursor:pointer;border-color:${checks[k] ? 'var(--success)' : 'var(--border)'}">
                <h4>${k} — ${name} ${checks[k] ? '✓' : '✗'}</h4>
                <p>${desc}</p>
              </button>
            `).join('')}
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>SMART-Score</span><strong>${score} / 5 Kriterien erfüllt</strong></div>
            <div class="lab-kpi"><span>Bewertung</span><strong>${score === 5 ? 'Vollständig SMART' : score >= 3 ? 'Nachschärfen nötig' : 'Unbrauchbar vage'}</strong></div>
          </div>
        `;
        container.querySelectorAll('[data-pre]').forEach((b) => {
          b.onclick = () => { applyPreset(+b.dataset.pre); draw(); };
        });
        container.querySelectorAll('[data-key]').forEach((b) => {
          b.onclick = () => { checks[b.dataset.key] = !checks[b.dataset.key]; draw(); };
        });
      };
      draw();
    },
  },

  'lab-stakeholder': {
    title: 'Stakeholder- vs. Shareholder-Waage',
    moduleId: 'mod-2',
    chapterId: 'ch-06',
    description: 'Simuliere eine Unternehmensentscheidung (z. B. Standortverlagerung oder Nachhaltigkeitsinvestition) und sieh die Auswirkungen auf beide Perspektiven.',
    render(container) {
      let focus = 50; // 0 = rein Shareholder, 100 = rein Stakeholder
      const draw = () => {
        const shortProfit = Math.round(92 - focus * 0.35);
        const socialEco = Math.round(25 + focus * 0.7);
        const longStability = Math.round(45 + focus * 0.45);
        const mode = focus < 35 ? 'Starker Shareholder-Fokus' : focus > 65 ? 'Ausgeprägter Stakeholder-Ansatz' : 'Ausbalanciertes Modell';
        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Ausrichtung: Shareholder (0) ↔ Stakeholder (100)</span><strong>${focus}</strong></label>
              <input type="range" id="shSlider" min="0" max="100" value="${focus}" />
            </div>
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>Strategieprofil</span><strong>${mode}</strong></div>
            <div class="lab-kpi"><span>Kurzfristiger ROI / Dividende</span><strong>${shortProfit} / 100</strong></div>
            <div class="lab-kpi"><span>Soziale &amp; ökologische Akzeptanz</span><strong>${socialEco} / 100</strong></div>
            <div class="lab-kpi"><span>Langfristige Stabilität</span><strong>${longStability} / 100</strong></div>
          </div>
          <p class="lab-desc" style="margin-bottom:0">
            <strong>Merke:</strong> Der Stakeholder-Ansatz schließt Gewinnorientierung nicht aus — er verbindet den Shareholder-Ansatz mit sozialer und ökologischer Verantwortung für langfristigen Erfolg.
          </p>
        `;
        container.querySelector('#shSlider').oninput = (e) => { focus = +e.target.value; draw(); };
      };
      draw();
    },
  },

  'lab-lewin': {
    title: 'Kurt Lewin 3-Phasen-Modell & Top-Down / Bottom-Up',
    moduleId: 'mod-2',
    chapterId: 'ch-07',
    description: 'Erkunde jede Phase des Wandels und vergleiche Top-Down mit Bottom-Up.',
    render(container) {
      const phases = [
        { name: '1. Unfreeze (Auftauen)', color: '#d97706', text: 'Alte Gewohnheiten hinterfragen, Unzufriedenheit/Notwendigkeit aufzeigen und Motivationsdruck schaffen.' },
        { name: '2. Change (Verändern)', color: '#2563eb', text: 'Neue Ideen & Prozesse einführen, durch Schulungen und offene Kommunikation Widerstände abbauen.' },
        { name: '3. Refreeze (Stabilisieren)', color: '#059669', text: 'Neue Zustände im Alltag verankern, Erfolge kommunizieren und Rückfälle verhindern.' },
      ];
      let active = 0;
      let strategy = 'top';
      const draw = () => {
        const p = phases[active];
        container.innerHTML = `
          <div class="pill-tabs">
            ${phases.map((ph, i) => `<button class="pill-tab ${i === active ? 'active' : ''}" data-ph="${i}">${ph.name}</button>`).join('')}
          </div>
          <div class="callout" style="border-left-color:${p.color};margin-top:0">
            <div class="callout-title">${p.name}</div>
            <div>${p.text}</div>
          </div>
          <div class="pill-tabs" style="margin-top:14px">
            <button class="pill-tab ${strategy === 'top' ? 'active' : ''}" data-st="top">Top-Down-Strategie</button>
            <button class="pill-tab ${strategy === 'bot' ? 'active' : ''}" data-st="bot">Bottom-Up-Strategie</button>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 600 155" aria-label="Top-Down vs Bottom-Up">
              ${strategy === 'top'
                ? `<polygon points="150,15 450,15 300,140" fill="rgba(217,119,6,0.18)" stroke="#d97706" stroke-width="2"/>
                   <text x="300" y="45" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Führungskräfte (Spitze)</text>
                   <text x="300" y="75" text-anchor="middle" font-size="12" fill="var(--ink-muted)">Pläne &amp; Vorgaben werden nach unten durchgedrückt ↓</text>
                   <text x="300" y="105" text-anchor="middle" font-size="12" fill="#dc2626" font-weight="600">Risiko: Mitarbeiter-Widerstand, Wandel versandet</text>`
                : `<polygon points="300,15 450,140 150,140" fill="rgba(5,150,105,0.18)" stroke="#059669" stroke-width="2"/>
                   <text x="300" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Mitarbeiter / Basis entwickeln Ideen ↑</text>
                   <text x="300" y="92" text-anchor="middle" font-size="12" fill="var(--ink-muted)">Hohe Partizipation, weniger Widerstand, starker Konsens</text>`}
            </svg>
          </div>
        `;
        container.querySelectorAll('[data-ph]').forEach((b) => { b.onclick = () => { active = +b.dataset.ph; draw(); }; });
        container.querySelectorAll('[data-st]').forEach((b) => { b.onclick = () => { strategy = b.dataset.st; draw(); }; });
      };
      draw();
    },
  },

  'lab-organigramm': {
    title: 'Interaktiver Organigramm-Umschalter',
    moduleId: 'mod-2',
    chapterId: 'ch-08',
    description: 'Schalte zwischen Funktionaler, Sparten- und Matrixorganisation um und vergleiche die Weisungswege.',
    render(container) {
      let type = 'funktional';
      const details = {
        funktional: 'Strikte Hierarchie nach Funktionen (Beschaffung, Produktion, Vertrieb). Klare Zuständigkeit, aber Silodenken möglich.',
        sparte: 'Gliederung nach Produktsparten (z. B. Pkw, Lkw, E-Mobilität). Jede Sparte ist selbst für ihren Gewinn verantwortlich.',
        matrix: 'Zwei Vorgesetzte: funktional (vertikal) + projektbezogen (horizontal). Sehr flexibel, erfordert aber Konfliktlösung bei Doppelunterstellung.',
      };
      const draw = () => {
        let svg = '';
        if (type === 'funktional') {
          svg = `
            <rect x="230" y="12" width="140" height="34" rx="6" fill="var(--accent)"/><text x="300" y="34" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Geschäftsleitung</text>
            <line x1="300" y1="46" x2="300" y2="70" stroke="var(--border-strong)" stroke-width="2"/>
            <line x1="100" y1="70" x2="500" y2="70" stroke="var(--border-strong)" stroke-width="2"/>
            ${[['Einkauf', 40], ['Produktion', 240], ['Vertrieb', 440]].map(([lbl, x]) => `
              <line x1="${x + 60}" y1="70" x2="${x + 60}" y2="90" stroke="var(--border-strong)" stroke-width="2"/>
              <rect x="${x}" y="90" width="120" height="36" rx="6" fill="var(--surface-alt)" stroke="var(--border-strong)"/>
              <text x="${x + 60}" y="113" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">${lbl}</text>
            `).join('')}
          `;
        } else if (type === 'sparte') {
          svg = `
            <rect x="230" y="12" width="140" height="34" rx="6" fill="#059669"/><text x="300" y="34" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Konzernleitung</text>
            <line x1="300" y1="46" x2="300" y2="66" stroke="var(--border-strong)" stroke-width="2"/>
            <line x1="110" y1="66" x2="490" y2="66" stroke="var(--border-strong)" stroke-width="2"/>
            ${[['Sparte A (Gewinn A)', 40], ['Sparte B (Gewinn B)', 230], ['Sparte C (Gewinn C)', 420]].map(([lbl, x]) => `
              <line x1="${x + 70}" y1="66" x2="${x + 70}" y2="85" stroke="var(--border-strong)" stroke-width="2"/>
              <rect x="${x}" y="85" width="140" height="38" rx="6" fill="var(--surface-alt)" stroke="#059669" stroke-width="1.5"/>
              <text x="${x + 70}" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">${lbl}</text>
              <text x="${x + 70}" y="138" text-anchor="middle" font-size="10.5" fill="var(--ink-soft)">Einkauf · Prod. · Vertrieb</text>
            `).join('')}
          `;
        } else {
          svg = `
            <rect x="200" y="10" width="180" height="30" rx="6" fill="#7c3aed"/><text x="290" y="30" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="700">Unternehmensleitung</text>
            ${[['Entwicklung', 190], ['Produktion', 330], ['Vertrieb', 470]].map(([lbl, x]) => `
              <rect x="${x - 50}" y="52" width="100" height="28" rx="5" fill="var(--surface-alt)" stroke="var(--border-strong)"/>
              <text x="${x}" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">${lbl}</text>
              <line x1="${x}" y1="80" x2="${x}" y2="155" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3"/>
            `).join('')}
            ${[['Projekt Alpha', 100], ['Projekt Beta', 138]].map(([lbl, y]) => `
              <rect x="20" y="${y - 14}" width="100" height="26" rx="5" fill="var(--surface-alt)" stroke="#d97706"/>
              <text x="70" y="${y + 3}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${lbl}</text>
              <line x1="120" y1="${y}" x2="520" y2="${y}" stroke="#d97706" stroke-width="1.5"/>
            `).join('')}
            <circle cx="190" cy="100" r="6" fill="var(--accent)"/>
            <circle cx="330" cy="138" r="6" fill="var(--accent)"/>
            <text x="330" y="170" text-anchor="middle" font-size="11" fill="var(--ink-soft)">Schnittpunkte = 2 Vorgesetzte (funktional &amp; projektbezogen)</text>
          `;
        }
        container.innerHTML = `
          <div class="pill-tabs">
            <button class="pill-tab ${type === 'funktional' ? 'active' : ''}" data-t="funktional">Funktionale Organisation</button>
            <button class="pill-tab ${type === 'sparte' ? 'active' : ''}" data-t="sparte">Spartenorganisation</button>
            <button class="pill-tab ${type === 'matrix' ? 'active' : ''}" data-t="matrix">Matrixorganisation</button>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 600 180" aria-label="Organigramm">${svg}</svg>
          </div>
          <p class="lab-desc" style="margin-top:10px;margin-bottom:0">${details[type]}</p>
        `;
        container.querySelectorAll('[data-t]').forEach((b) => { b.onclick = () => { type = b.dataset.t; draw(); }; });
      };
      draw();
    },
  },
};
