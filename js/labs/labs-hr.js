export const LABS_HR = {
  'lab-fertigung': {
    title: 'Auftragszeit- & Losgrößen-Simulator',
    moduleId: 'mod-5',
    chapterId: 'ch-17',
    description: 'Berechne Auftragszeit (= Rüstzeit + Ausführungszeit) und beobachte, wie sich die Stückzeit pro Einheit durch größere Lose verteilt.',
    render(container) {
      let ruest = 45;
      let stueckzeit = 3;
      let los = 40;
      let sonst = 15;

      const draw = () => {
        const ausf = stueckzeit * los;
        const gesamt = ruest + ausf + sonst;
        const zeitProStk = gesamt / los;
        const wR = (ruest / gesamt) * 520;
        const wA = (ausf / gesamt) * 520;
        const wS = (sonst / gesamt) * 520;

        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Rüstzeit (einmalig):</span><strong>${ruest} Min.</strong></label>
              <input type="range" id="ftR" min="5" max="120" step="5" value="${ruest}" />
            </div>
            <div class="control-group">
              <label><span>Zeit pro Stück:</span><strong>${stueckzeit} Min.</strong></label>
              <input type="range" id="ftS" min="1" max="20" value="${stueckzeit}" />
            </div>
            <div class="control-group">
              <label><span>Losgröße (Menge):</span><strong>${los} Stk</strong></label>
              <input type="range" id="ftL" min="5" max="200" step="5" value="${los}" />
            </div>
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>Ausführungszeit</span><strong>${ausf} Min.</strong></div>
            <div class="lab-kpi"><span>Gesamte Auftragszeit</span><strong>${gesamt} Min. (${(gesamt / 60).toFixed(1)} h)</strong></div>
            <div class="lab-kpi"><span>Durchschnitt je Stück</span><strong>${zeitProStk.toFixed(2)} Min.</strong></div>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 560 72" aria-label="Zusammensetzung der Auftragszeit">
              <rect x="20" y="16" width="${wR}" height="28" fill="#d97706" rx="3"/>
              <rect x="${20 + wR}" y="16" width="${wA}" height="28" fill="#4f46e5"/>
              <rect x="${20 + wR + wA}" y="16" width="${wS}" height="28" fill="#059669" rx="3"/>
              <text x="20" y="62" font-size="11" fill="#d97706" font-weight="700">■ Rüstzeit (${ruest} Min.)</text>
              <text x="175" y="62" font-size="11" fill="#4f46e5" font-weight="700">■ Ausführungszeit (${ausf} Min.)</text>
              <text x="380" y="62" font-size="11" fill="#059669" font-weight="700">■ Sonstige (${sonst} Min.)</text>
            </svg>
          </div>
        `;
        container.querySelector('#ftR').oninput = (e) => { ruest = +e.target.value; draw(); };
        container.querySelector('#ftS').oninput = (e) => { stueckzeit = +e.target.value; draw(); };
        container.querySelector('#ftL').oninput = (e) => { los = +e.target.value; draw(); };
      };
      draw();
    },
  },

  'lab-lohn': {
    title: 'Lohnkosten- & Sozialabgaben-Aufschlüsselung',
    moduleId: 'mod-5',
    chapterId: 'ch-18',
    description: 'Berechne anhand der Referenzsätze aus dem Skript (KV 7,3 %, PV 1,525 %, AV 1,2 %, RV 9,3 % + geschätzte Lohnsteuer) die Aufteilung des Bruttogehalts.',
    render(container) {
      let brutto = 3500;
      let steuerPct = 15;
      const draw = () => {
        const kv = brutto * 0.073;
        const pv = brutto * 0.01525;
        const av = brutto * 0.012;
        const rv = brutto * 0.093;
        const sozial = kv + pv + av + rv;
        const steuer = (brutto * steuerPct) / 100;
        const netto = Math.max(0, brutto - sozial - steuer);
        const agGesamt = brutto + sozial; // vereinfachter paritätischer AG-Anteil zur Veranschaulichung

        const netW = (netto / brutto) * 520;
        const sozW = (sozial / brutto) * 520;
        const stW = (steuer / brutto) * 520;

        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Bruttogehalt / Monat:</span><strong>${brutto.toLocaleString('de-DE')} €</strong></label>
              <input type="range" id="lkBrutto" min="1800" max="8000" step="100" value="${brutto}" />
            </div>
            <div class="control-group">
              <label><span>Angenommene Lohnsteuer-Quote:</span><strong>${steuerPct} %</strong></label>
              <input type="range" id="lkTax" min="5" max="32" step="1" value="${steuerPct}" />
            </div>
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>Netto-Auszahlung (ca.)</span><strong style="color:var(--success)">${netto.toFixed(0)} €</strong></div>
            <div class="lab-kpi"><span>AN-Sozialabgaben (19,325 %)</span><strong>${sozial.toFixed(0)} €</strong></div>
            <div class="lab-kpi"><span>Lohnsteuer (ca.)</span><strong>${steuer.toFixed(0)} €</strong></div>
            <div class="lab-kpi"><span>AG-Gesamtlohnkosten (ca.)</span><strong>${agGesamt.toFixed(0)} €</strong></div>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 560 72" aria-label="Brutto-Aufteilung">
              <rect x="20" y="16" width="${netW}" height="28" fill="#059669" rx="3"/>
              <rect x="${20 + netW}" y="16" width="${sozW}" height="28" fill="#2563eb"/>
              <rect x="${20 + netW + sozW}" y="16" width="${stW}" height="28" fill="#d97706" rx="3"/>
              <text x="20" y="62" font-size="11" fill="#059669" font-weight="700">■ Netto (${Math.round(netto)} €)</text>
              <text x="190" y="62" font-size="11" fill="#2563eb" font-weight="700">■ Sozialabgaben (${Math.round(sozial)} €)</text>
              <text x="395" y="62" font-size="11" fill="#d97706" font-weight="700">■ Steuern (${Math.round(steuer)} €)</text>
            </svg>
          </div>
        `;
        container.querySelector('#lkBrutto').oninput = (e) => { brutto = +e.target.value; draw(); };
        container.querySelector('#lkTax').oninput = (e) => { steuerPct = +e.target.value; draw(); };
      };
      draw();
    },
  },

  'lab-maslow-fuehrung': {
    title: 'Maslow-Pyramide & Führungsstil-Explorer',
    moduleId: 'mod-5',
    chapterId: 'ch-19',
    description: 'Klicke auf die Stufen der Maslowschen Bedürfnispyramide, um harte und weiche Arbeitsplatzfaktoren zuzuordnen, und vergleiche Lewin & Weber.',
    render(container) {
      const levels = [
        { lvl: '5. Selbstverwirklichung', factor: 'Weich', color: '#7c3aed', desc: 'Persönliche Weiterentwicklung, spannende/interessante Arbeitsinhalte, Gestaltungsfreiheit (Fokus bei Berufserfahrenen).' },
        { lvl: '4. Wertschätzung & Anerkennung', factor: 'Gemischt', color: '#4f46e5', desc: 'Aufstiegschancen, Lob, Status und Verantwortung.' },
        { lvl: '3. Soziale Bedürfnisse', factor: 'Weich', color: '#2563eb', desc: 'Gute Beziehung zu Kollegen und Vorgesetzten, Wir-Gefühl im Team.' },
        { lvl: '2. Sicherheitsbedürfnisse', factor: 'Hart', color: '#059669', desc: 'Jobsicherheit, unbefristeter Vertrag, faire Arbeitsbedingungen, Lage/Wohnortnähe.' },
        { lvl: '1. Physiologische Grundbedürfnisse', factor: 'Hart', color: '#d97706', desc: 'Faires Gehalt zur Sicherung von Lebensunterhalt, Pausen- und Ruhezeiten (Fokus bei Neueinsteigern).' },
      ];
      let sel = 0;
      const draw = () => {
        const cur = levels[sel];
        container.innerHTML = `
          <div class="svg-stage">
            <svg viewBox="0 0 560 205" aria-label="Maslow Bedürfnispyramide">
              ${levels.map((l, i) => {
                const y = 12 + i * 36;
                const w = 160 + i * 75;
                const x = 280 - w / 2;
                const active = i === sel;
                return `
                  <g class="maslow-step" data-ms="${i}" style="cursor:pointer">
                    <rect x="${x}" y="${y}" width="${w}" height="31" rx="6" fill="${l.color}" opacity="${active ? '1' : '0.68'}" stroke="${active ? 'var(--ink)' : 'none'}" stroke-width="2"/>
                    <text x="280" y="${y + 20}" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">${l.lvl}</text>
                  </g>
                `;
              }).join('')}
            </svg>
          </div>
          <div class="callout callout-merksatz" style="margin-bottom:0">
            <div class="callout-title">${cur.lvl} · Faktor-Typ: ${cur.factor}</div>
            <div>${cur.desc}</div>
          </div>
        `;
        container.querySelectorAll('.maslow-step').forEach((g) => {
          g.onclick = () => { sel = +g.dataset.ms; draw(); };
        });
      };
      draw();
    },
  },
};
