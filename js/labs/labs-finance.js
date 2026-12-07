export const LABS_FINANCE = {
  'lab-bilanz': {
    title: 'Interaktive Bilanz-Waage (Aktiva vs. Passiva)',
    moduleId: 'mod-4',
    chapterId: 'ch-12',
    description: 'Ordne Bilanzposten der richtigen Seite zu und verändere Werte, um zu prüfen, dass Aktiva = Passiva stets im Gleichgewicht bleiben.',
    render(container) {
      const items = [
        { name: 'Maschinen & Gebäude (Anlagevermögen)', side: 'aktiva', val: 120000 },
        { name: 'Waren & Kassenbestand (Umlaufvermögen)', side: 'aktiva', val: 45000 },
        { name: 'Eigenkapital (Gezeichnetes Kapital + Rücklagen)', side: 'passiva', val: 95000 },
        { name: 'Bankdarlehen & Lieferantenschulden (Fremdkapital)', side: 'passiva', val: 70000 },
      ];
      const trainerPool = [
        { label: 'Kassenbestand (12.000 €)', correct: 'aktiva' },
        { label: 'Bankkredit (80.000 €)', correct: 'passiva' },
        { label: 'Fertigungsmaschine (50.000 €)', correct: 'aktiva' },
        { label: 'Eigenkapital der Gesellschafter', correct: 'passiva' },
        { label: 'Vorräte / Rohstoffe im Lager', correct: 'aktiva' },
      ];
      let tIdx = 0;
      let tFeedback = '';

      const draw = () => {
        const sumA = items.filter((i) => i.side === 'aktiva').reduce((a, b) => a + b.val, 0);
        const sumP = items.filter((i) => i.side === 'passiva').reduce((a, b) => a + b.val, 0);
        const balanced = sumA === sumP;
        const tp = trainerPool[tIdx];
        container.innerHTML = `
          <div class="compare-grid" style="margin-top:0">
            <div class="compare-col" style="border-top:4px solid var(--info)">
              <h4>Aktiva (Mittelverwendung) — ${sumA.toLocaleString('de-DE')} €</h4>
              ${items.filter((i) => i.side === 'aktiva').map((it) => `
                <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:0.86rem">
                  <span>${it.name}</span><strong style="white-space:nowrap;flex-shrink:0">${it.val.toLocaleString('de-DE')} €</strong>
                </div>
              `).join('')}
            </div>
            <div class="compare-col" style="border-top:4px solid var(--success)">
              <h4>Passiva (Mittelherkunft) — ${sumP.toLocaleString('de-DE')} €</h4>
              ${items.filter((i) => i.side === 'passiva').map((it) => `
                <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:0.86rem">
                  <span>${it.name}</span><strong style="white-space:nowrap;flex-shrink:0">${it.val.toLocaleString('de-DE')} €</strong>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Neue Maschine auf Bankkredit kaufen (+ €):</span></label>
              <div style="display:flex;gap:8px">
                <button class="btn btn-sm" id="buyAssetBtn">+ 20.000 € Aktiv-Passiv-Mehrung</button>
                <button class="btn btn-sm" id="resetBilBtn">Zurücksetzen</button>
              </div>
            </div>
            <div class="control-group">
              <label><span>Bilanz-Status:</span><strong style="color:var(--success)">${balanced ? 'Ausgeglichen ✓' : 'Ungleich!'}</strong></label>
              <span style="font-size:0.8rem;color:var(--ink-soft)">Bilanzsumme: ${sumA.toLocaleString('de-DE')} €</span>
            </div>
          </div>
          <div class="quiz-question-card" style="margin-bottom:0">
            <div style="font-size:0.78rem;color:var(--ink-soft)">Zuordnungs-Trainer (${tIdx + 1}/${trainerPool.length})</div>
            <h4 style="margin:4px 0 10px">Wohin gehört: „${tp.label}“?</h4>
            <div class="pill-tabs" style="margin-bottom:6px">
              <button class="pill-tab" data-bside="aktiva">Aktiva (Links: Vermögen)</button>
              <button class="pill-tab" data-bside="passiva">Passiva (Rechts: Kapital)</button>
            </div>
            ${tFeedback ? `<div class="quiz-explanation">${tFeedback}</div>` : ''}
            <button class="btn btn-sm" id="nextBilQ" style="margin-top:8px">Nächster Posten →</button>
          </div>
        `;
        container.querySelector('#buyAssetBtn').onclick = () => {
          items[0].val += 20000;
          items[3].val += 20000;
          draw();
        };
        container.querySelector('#resetBilBtn').onclick = () => {
          items[0].val = 120000;
          items[3].val = 70000;
          draw();
        };
        container.querySelectorAll('[data-bside]').forEach((b) => {
          b.onclick = () => {
            const ok = b.dataset.bside === tp.correct;
            tFeedback = ok
              ? `<strong>Richtig!</strong> „${tp.label}“ gehört auf die ${tp.correct === 'aktiva' ? 'Aktiva-Seite (Vermögen)' : 'Passiva-Seite (Eigen-/Fremdkapital)'}.`
              : `<strong>Falsch.</strong> Merke: Aktiva = Vermögen (links), Passiva = Kapital/Schulden (rechts).`;
            draw();
          };
        });
        container.querySelector('#nextBilQ').onclick = () => {
          tIdx = (tIdx + 1) % trainerPool.length;
          tFeedback = '';
          draw();
        };
      };
      draw();
    },
  },

  'lab-afa': {
    title: 'Abschreibungs-Rechner & Kurvenvergleich (AfA)',
    moduleId: 'mod-4',
    chapterId: 'ch-12',
    description: 'Vergleiche lineare, degressive und progressive Abschreibung live als Kurve und Jahreswert-Tabelle.',
    render(container) {
      let cost = 20000;
      let years = 5;
      let method = 'linear';

      const calcRows = () => {
        const rows = [];
        let book = cost;
        if (method === 'linear') {
          const afa = cost / years;
          for (let y = 1; y <= years; y++) {
            const end = Math.max(0, book - afa);
            rows.push({ y, start: book, afa, end });
            book = end;
          }
        } else if (method === 'degressiv') {
          const rate = 0.30;
          for (let y = 1; y <= years; y++) {
            const afa = y === years ? book : book * rate;
            const end = Math.max(0, book - afa);
            rows.push({ y, start: book, afa, end });
            book = end;
          }
        } else {
          // progressiv über Summe der Jahresziffern
          const sumDigits = (years * (years + 1)) / 2;
          for (let y = 1; y <= years; y++) {
            const afa = (cost * y) / sumDigits;
            const end = Math.max(0, book - afa);
            rows.push({ y, start: book, afa, end });
            book = end;
          }
        }
        return rows;
      };

      const draw = () => {
        const rows = calcRows();
        const maxAfa = Math.max(...rows.map((r) => r.afa), 1);
        const bars = rows.map((r, i) => {
          const bw = 420 / years - 12;
          const x = 60 + i * (420 / years);
          const h = (r.afa / maxAfa) * 130;
          const y = 165 - h;
          return `
            <rect x="${x}" y="${y}" width="${bw}" height="${h}" fill="var(--accent)" rx="4"/>
            <text x="${x + bw / 2}" y="182" text-anchor="middle" font-size="11" fill="currentColor">Jahr ${r.y}</text>
            <text x="${x + bw / 2}" y="${y - 5}" text-anchor="middle" font-size="10" fill="var(--ink-soft)">${Math.round(r.afa).toLocaleString('de-DE')} €</text>
          `;
        }).join('');

        container.innerHTML = `
          <div class="pill-tabs">
            <button class="pill-tab ${method === 'linear' ? 'active' : ''}" data-m="linear">Linear (konstant)</button>
            <button class="pill-tab ${method === 'degressiv' ? 'active' : ''}" data-m="degressiv">Degressiv (30 % v. Restwert)</button>
            <button class="pill-tab ${method === 'progressiv' ? 'active' : ''}" data-m="progressiv">Progressiv (steigend)</button>
          </div>
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Anschaffungskosten:</span><strong>${cost.toLocaleString('de-DE')} €</strong></label>
              <input type="range" id="afaCost" min="2000" max="100000" step="2000" value="${cost}" />
            </div>
            <div class="control-group">
              <label><span>Nutzungsdauer:</span><strong>${years} Jahre</strong></label>
              <input type="range" id="afaYears" min="3" max="10" value="${years}" />
            </div>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 540 195" aria-label="Abschreibungsverlauf">
              <line x1="45" y1="165" x2="500" y2="165" stroke="var(--border-strong)" stroke-width="1.5"/>
              ${bars}
            </svg>
          </div>
          <div class="table-wrap" style="margin-bottom:0">
            <table class="bwl-table">
              <thead><tr><th>Jahr</th><th>Buchwert Anfang</th><th>Abschreibung (AfA)</th><th>Restbuchwert Ende</th></tr></thead>
              <tbody>
                ${rows.map((r) => `
                  <tr>
                    <td>${r.y}</td>
                    <td>${r.start.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €</td>
                    <td><strong>${r.afa.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €</strong></td>
                    <td>${r.end.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
        container.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => { method = b.dataset.m; draw(); }; });
        container.querySelector('#afaCost').oninput = (e) => { cost = +e.target.value; draw(); };
        container.querySelector('#afaYears').oninput = (e) => { years = +e.target.value; draw(); };
      };
      draw();
    },
  },

  'lab-klr': {
    title: 'KLR-Trainer: Einzelkosten vs. Gemeinkosten & 3 Stufen',
    moduleId: 'mod-4',
    chapterId: 'ch-13',
    description: 'Ordne typische Kostenarten korrekt ein und simuliere die Gemeinkostenumlage auf zwei Produkte.',
    render(container) {
      let matA = 40;
      let matB = 65;
      let gemeinkosten = 12000;
      let shareA = 50;
      const quiz = [
        { item: 'Holzplatte für genau einen Schreibtisch', ans: 'einzel' },
        { item: 'Stromkosten der gesamten Fabrikhalle', ans: 'gemein' },
        { item: 'Gehalt der Geschäftsführung', ans: 'gemein' },
        { item: 'Speziallack für Produktlinie X', ans: 'einzel' },
      ];
      let qIdx = 0;
      let fb = '';

      const draw = () => {
        const gkA = Math.round((gemeinkosten * shareA) / 100);
        const gkB = gemeinkosten - gkA;
        const unitGkA = gkA / 100;
        const unitGkB = gkB / 100;
        const q = quiz[qIdx];
        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Einzelkosten Produkt A (100 Stk):</span><strong>${matA} €/Stk</strong></label>
              <input type="range" id="klrA" min="10" max="150" step="5" value="${matA}" />
            </div>
            <div class="control-group">
              <label><span>Gemeinkosten (Energie/Miete):</span><strong>${gemeinkosten.toLocaleString('de-DE')} €</strong></label>
              <input type="range" id="klrG" min="2000" max="30000" step="1000" value="${gemeinkosten}" />
            </div>
            <div class="control-group">
              <label><span>Kostenstellen-Anteil für Produkt A:</span><strong>${shareA} %</strong></label>
              <input type="range" id="klrShare" min="10" max="90" step="5" value="${shareA}" />
            </div>
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>Selbstkosten / Stk (Produkt A)</span><strong>${(matA + unitGkA).toFixed(2)} €</strong></div>
            <div class="lab-kpi"><span>Selbstkosten / Stk (Produkt B)</span><strong>${(matB + unitGkB).toFixed(2)} €</strong></div>
          </div>
          <div class="quiz-question-card" style="margin-bottom:0">
            <div style="font-size:0.78rem;color:var(--ink-soft)">Kostenarten-Check (${qIdx + 1}/${quiz.length})</div>
            <h4 style="margin:4px 0 8px">„${q.item}“ — Einzel- oder Gemeinkosten?</h4>
            <div class="pill-tabs" style="margin-bottom:6px">
              <button class="pill-tab" data-k="einzel">Einzelkosten (direkt)</button>
              <button class="pill-tab" data-k="gemein">Gemeinkosten (über Kostenstelle)</button>
            </div>
            ${fb ? `<div class="quiz-explanation">${fb}</div>` : ''}
            <button class="btn btn-sm" id="klrNext" style="margin-top:8px">Nächste Kostenart →</button>
          </div>
        `;
        container.querySelector('#klrA').oninput = (e) => { matA = +e.target.value; draw(); };
        container.querySelector('#klrG').oninput = (e) => { gemeinkosten = +e.target.value; draw(); };
        container.querySelector('#klrShare').oninput = (e) => { shareA = +e.target.value; draw(); };
        container.querySelectorAll('[data-k]').forEach((b) => {
          b.onclick = () => {
            const ok = b.dataset.k === q.ans;
            fb = ok ? '<strong>Korrekt!</strong>' : `<strong>Falsch.</strong> Das sind ${q.ans === 'einzel' ? 'Einzelkosten' : 'Gemeinkosten'}.`;
            draw();
          };
        });
        container.querySelector('#klrNext').onclick = () => { qIdx = (qIdx + 1) % quiz.length; fb = ''; draw(); };
      };
      draw();
    },
  },

  'lab-bep': {
    title: 'Break-even-Point & Rentabilitäts-Cockpit',
    moduleId: 'mod-4',
    chapterId: 'ch-14',
    description: 'Finde die Gewinnschwelle (BEP) im Live-Diagramm und prüfe gleichzeitig EKR, GKR & Umsatzrentabilität.',
    render(container) {
      let fix = 12000;
      let varC = 15;
      let price = 35;
      let qty = 850;
      let ek = 80000;
      let fk = 40000;

      const draw = () => {
        const margin = price - varC;
        const bep = margin > 0 ? Math.ceil(fix / margin) : null;
        const rev = price * qty;
        const totCost = fix + varC * qty;
        const profit = rev - totCost;
        const ekr = (profit / ek) * 100;
        const gkr = ((profit + fk * 0.05) / (ek + fk)) * 100;
        const ur = rev > 0 ? (profit / rev) * 100 : 0;

        const maxX = 1500;
        const maxY = Math.max(fix + varC * maxX, price * maxX, 1);
        const sx = (q) => 55 + (q / maxX) * 485;
        const sy = (v) => 190 - (v / maxY) * 160;
        const bepX = bep && bep <= maxX ? sx(bep) : null;
        const bepY = bep && bep <= maxX ? sy(bep * price) : null;

        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Fixkosten:</span><strong>${fix.toLocaleString('de-DE')} €</strong></label>
              <input type="range" id="bepFix" min="2000" max="30000" step="1000" value="${fix}" />
            </div>
            <div class="control-group">
              <label><span>Variable Kosten / Stk:</span><strong>${varC} €</strong></label>
              <input type="range" id="bepVar" min="5" max="40" step="1" value="${varC}" />
            </div>
            <div class="control-group">
              <label><span>Verkaufspreis / Stk:</span><strong>${price} €</strong></label>
              <input type="range" id="bepPrice" min="15" max="80" step="1" value="${price}" />
            </div>
            <div class="control-group">
              <label><span>Geplante Absatzmenge:</span><strong>${qty} Stk</strong></label>
              <input type="range" id="bepQty" min="0" max="1500" step="50" value="${qty}" />
            </div>
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>Break-even-Point</span><strong>${bep ? `${bep} Stück` : 'Kein BEP (Preis ≤ var. K.)'}</strong></div>
            <div class="lab-kpi"><span>Gewinn / Verlust bei ${qty} Stk</span><strong style="color:${profit >= 0 ? 'var(--success)' : 'var(--danger)'}">${profit.toLocaleString('de-DE')} €</strong></div>
            <div class="lab-kpi"><span>Eigenkapitalrentabilität (EK 80k)</span><strong>${ekr.toFixed(1)} %</strong></div>
            <div class="lab-kpi"><span>Umsatzrentabilität / GKR</span><strong>${ur.toFixed(1)} % / ${gkr.toFixed(1)} %</strong></div>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 580 220" aria-label="Break-even-Diagramm">
              <line x1="55" y1="190" x2="550" y2="190" stroke="var(--border-strong)" stroke-width="1.5"/>
              <line x1="55" y1="20" x2="55" y2="195" stroke="var(--border-strong)" stroke-width="1.5"/>
              <!-- Fixkosten -->
              <line x1="55" y1="${sy(fix)}" x2="540" y2="${sy(fix)}" stroke="var(--ink-soft)" stroke-dasharray="4 4"/>
              <!-- Gesamtkosten -->
              <line x1="55" y1="${sy(fix)}" x2="540" y2="${sy(fix + varC * maxX)}" stroke="#dc2626" stroke-width="2.5"/>
              <!-- Erlöse -->
              <line x1="55" y1="190" x2="540" y2="${sy(price * maxX)}" stroke="#059669" stroke-width="2.5"/>
              <!-- Aktuelle Menge -->
              <line x1="${sx(qty)}" y1="22" x2="${sx(qty)}" y2="190" stroke="var(--accent)" stroke-dasharray="3 3"/>
              ${bepX ? `<circle cx="${bepX}" cy="${bepY}" r="6" fill="var(--warning)" stroke="#fff" stroke-width="2"/>
                        <text x="${bepX}" y="${bepY - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--warning)">BEP: ${bep} Stk</text>` : ''}
              <text x="535" y="34" text-anchor="end" font-size="11" font-weight="700" fill="#059669">Erlöse</text>
              <text x="535" y="50" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">Gesamtkosten</text>
              <text x="300" y="210" text-anchor="middle" font-size="11" fill="var(--ink-soft)">Absatzmenge (0 – 1.500 Stück)</text>
            </svg>
          </div>
        `;
        container.querySelector('#bepFix').oninput = (e) => { fix = +e.target.value; draw(); };
        container.querySelector('#bepVar').oninput = (e) => { varC = +e.target.value; draw(); };
        container.querySelector('#bepPrice').oninput = (e) => { price = +e.target.value; draw(); };
        container.querySelector('#bepQty').oninput = (e) => { qty = +e.target.value; draw(); };
      };
      draw();
    },
  },

  'lab-finanzierung': {
    title: 'Finanzierungs-Matrix & Crowdfunding-Finder',
    moduleId: 'mod-4',
    chapterId: 'ch-15',
    description: 'Klicke auf ein Feld der 2×2-Finanzierungsmatrix (Innen/Außen × Eigen/Fremd) oder prüfe die 4 Crowdfunding-Varianten.',
    render(container) {
      const matrix = {
        ie: { title: 'Innen- + Eigenfinanzierung', items: 'Gewinnthesaurierung (einbehaltene Gewinne), Rücklagenbildung — stärkt Unabhängigkeit ohne externe Geldgeber.' },
        if: { title: 'Innen- + Fremdfinanzierung', items: 'Bildung von Pensions- oder Steuerrückstellungen; Finanzierung aus Abschreibungsgegenwerten.' },
        ae: { title: 'Außen- + Eigenfinanzierung', items: 'Einlagen neuer Gesellschafter, Aktienemission (Börsengang), Venture Capital, Crowdinvesting.' },
        af: { title: 'Außen- + Fremdfinanzierung', items: 'Bankkredit, KfW-Förderdarlehen (z. B. Gründerkredit ≥ 125.000 €), Factoring, Crowdlending.' },
      };
      let sel = 'ae';
      const draw = () => {
        const m = matrix[sel];
        container.innerHTML = `
          <div class="info-cards-grid" style="grid-template-columns:repeat(2,1fr)">
            ${Object.entries(matrix).map(([k, v]) => `
              <button class="info-card" data-fm="${k}" style="text-align:left;cursor:pointer;border-color:${k === sel ? 'var(--accent)' : 'var(--border)'};background:${k === sel ? 'var(--accent-soft)' : 'var(--surface)'}">
                <h4>${v.title}</h4>
              </button>
            `).join('')}
          </div>
          <div class="callout callout-merksatz" style="margin-bottom:0">
            <div class="callout-title">${m.title}</div>
            <div>${m.items}</div>
          </div>
        `;
        container.querySelectorAll('[data-fm]').forEach((b) => { b.onclick = () => { sel = b.dataset.fm; draw(); }; });
      };
      draw();
    },
  },

  'lab-ust': {
    title: 'Umsatzsteuer-Rechner (19 % / 7 % / 0 %) & Zuordnung',
    moduleId: 'mod-4',
    chapterId: 'ch-16',
    description: 'Rechne Netto ↔ Brutto für Regelsteuersatz (19 %), ermäßigten Satz (7 %) und Kleinunternehmer (0 %) um.',
    render(container) {
      let net = 100;
      let rate = 19;
      const items = [
        { name: 'Buch / Fachzeitschrift', rate: 7 },
        { name: 'Smartphone / Laptop', rate: 19 },
        { name: 'Grundnahrungsmittel (z. B. Brot)', rate: 7 },
        { name: 'Unternehmensberatung (Regelfall)', rate: 19 },
        { name: 'Leistung eines Kleinunternehmers (§ 19 UStG)', rate: 0 },
      ];
      let idx = 0;
      let fb = '';

      const draw = () => {
        const ust = (net * rate) / 100;
        const gross = net + ust;
        const it = items[idx];
        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Nettobetrag (€):</span><strong>${net.toFixed(2)} €</strong></label>
              <input type="range" id="ustNet" min="10" max="2000" step="10" value="${net}" />
            </div>
            <div class="control-group">
              <label><span>Steuersatz:</span></label>
              <select id="ustRate">
                <option value="19" ${rate === 19 ? 'selected' : ''}>19 % (Regelsteuersatz)</option>
                <option value="7" ${rate === 7 ? 'selected' : ''}>7 % (Ermäßigter Satz)</option>
                <option value="0" ${rate === 0 ? 'selected' : ''}>0 % (Kleinunternehmer / Befreit)</option>
              </select>
            </div>
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>Netto</span><strong>${net.toFixed(2)} €</strong></div>
            <div class="lab-kpi"><span>+ Umsatzsteuer (${rate} %)</span><strong>${ust.toFixed(2)} €</strong></div>
            <div class="lab-kpi"><span>Brutto-Endpreis</span><strong>${gross.toFixed(2)} €</strong></div>
          </div>
          <div class="quiz-question-card" style="margin-bottom:0">
            <div style="font-size:0.78rem;color:var(--ink-soft)">Steuersatz-Trainer (${idx + 1}/${items.length})</div>
            <h4 style="margin:4px 0 8px">Welcher USt-Satz gilt für: „${it.name}“?</h4>
            <div class="pill-tabs" style="margin-bottom:6px">
              <button class="pill-tab" data-ur="19">19 %</button>
              <button class="pill-tab" data-ur="7">7 %</button>
              <button class="pill-tab" data-ur="0">0 % (befreit)</button>
            </div>
            ${fb ? `<div class="quiz-explanation">${fb}</div>` : ''}
            <button class="btn btn-sm" id="ustNext" style="margin-top:8px">Nächstes Beispiel →</button>
          </div>
        `;
        container.querySelector('#ustNet').oninput = (e) => { net = +e.target.value; draw(); };
        container.querySelector('#ustRate').onchange = (e) => { rate = +e.target.value; draw(); };
        container.querySelectorAll('[data-ur]').forEach((b) => {
          b.onclick = () => {
            const ok = +b.dataset.ur === it.rate;
            fb = ok ? '<strong>Richtig!</strong>' : `<strong>Nicht ganz.</strong> Korrekt sind ${it.rate} %.`;
            draw();
          };
        });
        container.querySelector('#ustNext').onclick = () => { idx = (idx + 1) % items.length; fb = ''; draw(); };
      };
      draw();
    },
  },
};
