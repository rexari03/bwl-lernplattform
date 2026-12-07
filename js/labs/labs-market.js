export const LABS_MARKET = {
  'lab-marktformen': {
    title: 'Marktformen-Simulator (Monopol ↔ Oligopol ↔ Polypol)',
    moduleId: 'mod-3',
    chapterId: 'ch-09',
    description: 'Verändere die Anzahl der Wettbewerber auf dem Markt und beobachte die Wirkung auf Preisdruck, Auswahl, Profit und Kartellrisiko.',
    render(container) {
      let providers = 5;
      const draw = () => {
        let form = 'Oligopol';
        let pressure = 'Mittel (Reaktionszwang)';
        let choice = 'Mittel';
        let pricePower = 'Hoch (Kartell-/Abspracherisiko)';
        let ex = 'Automobil-, Brauerei- oder Mineralölindustrie';
        if (providers === 1) {
          form = 'Monopol';
          pressure = 'Keiner (kein Wettbewerb)';
          choice = 'Sehr gering';
          pricePower = 'Maximal beim Anbieter';
          ex = 'Lokale Netze, staatliche Monopole';
        } else if (providers > 15) {
          form = 'Polypol';
          pressure = 'Sehr hoch (Preiskampf)';
          choice = 'Sehr groß';
          pricePower = 'Gering (Preisnehmer)';
          ex = 'Landwirtschaft, Gastronomie, Einzelhandel';
        }
        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Anzahl der Anbieter (bei vielen Nachfragern):</span><strong>${providers}</strong></label>
              <input type="range" id="mfSlider" min="1" max="50" value="${providers}" />
            </div>
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>Marktform</span><strong>${form}</strong></div>
            <div class="lab-kpi"><span>Wettbewerbsdruck</span><strong>${pressure}</strong></div>
            <div class="lab-kpi"><span>Kundenauswahl</span><strong>${choice}</strong></div>
            <div class="lab-kpi"><span>Preismacht Anbieter</span><strong>${pricePower}</strong></div>
          </div>
          <p class="lab-desc" style="margin-bottom:0"><strong>Typische Beispiele:</strong> ${ex}</p>
        `;
        container.querySelector('#mfSlider').oninput = (e) => { providers = +e.target.value; draw(); };
      };
      draw();
    },
  },

  'lab-standort-ansoff': {
    title: 'Ansoff-Matrix & 1A/1B/1C-Standort-Explorer',
    moduleId: 'mod-3',
    chapterId: 'ch-10',
    description: 'Klicke auf Strategiefelder der Ansoff-Matrix und vergleiche innerstädtische Standortlagen.',
    render(container) {
      const cells = {
        md: { title: 'Marktdurchdringung', sub: 'Bestehendes Produkt · Bestehender Markt', desc: 'Absatz beim vorhandenen Kundenstamm steigern (z. B. durch Aktionen, höhere Kaufrate).' },
        me: { title: 'Marktentwicklung', sub: 'Bestehendes Produkt · Neues Marktsegment', desc: 'Vorhandenes Produkt in neuen Regionen oder Zielgruppen einführen.' },
        pe: { title: 'Produktentwicklung', sub: 'Neues Produkt · Bestehender Markt', desc: 'Innovative Produkte oder Varianten für bestehende Kunden entwickeln.' },
        di: { title: 'Diversifikation', sub: 'Neues Produkt · Neuer Markt', desc: 'Vorstoß in völlig neue Produkt- und Marktfelder — höchste Chance, höchstes Risiko.' },
      };
      const lagen = {
        '1A': { freq: '> 75 % Spitzenwert', miete: 'Sehr hoch', text: 'Fußgängerzone, kaufbereite Laufkundschaft: Mode, Schuhe, Bücher, Fast-Food, internationale Ketten.' },
        '1B': { freq: '50–75 % Spitzenwert', miete: 'Deutlich geringer', text: 'Zu-/Abläufe zu 1A: täglicher & spezieller Bedarf (Apotheke, Bäcker, Brautmode, Spielwaren, Gastro).' },
        '1C': { freq: '< 50 % Spitzenwert', miete: 'Geringste Miete', text: 'Randlagen: teils Leerstand, unregelmäßige Frequenz, einseitiges Sortiment.' },
      };
      let selCell = 'me';
      let selLage = '1A';
      const draw = () => {
        const c = cells[selCell];
        const l = lagen[selLage];
        container.innerHTML = `
          <div class="info-cards-grid" style="grid-template-columns:repeat(2,1fr)">
            ${Object.entries(cells).map(([k, v]) => `
              <button class="info-card" data-cell="${k}" style="text-align:left;cursor:pointer;border-color:${k === selCell ? 'var(--accent)' : 'var(--border)'};background:${k === selCell ? 'var(--accent-soft)' : 'var(--surface)'}">
                <h4>${v.title}</h4>
                <p>${v.sub}</p>
              </button>
            `).join('')}
          </div>
          <div class="callout callout-merksatz" style="margin-top:8px">
            <div class="callout-title">${c.title}</div>
            <div>${c.desc}</div>
          </div>
          <div class="pill-tabs" style="margin-top:14px">
            ${Object.keys(lagen).map((k) => `<button class="pill-tab ${k === selLage ? 'active' : ''}" data-lage="${k}">${k}-Lage</button>`).join('')}
          </div>
          <div class="lab-kpi-row">
            <div class="lab-kpi"><span>Passantenfrequenz</span><strong>${l.freq}</strong></div>
            <div class="lab-kpi"><span>Mietniveau</span><strong>${l.miete}</strong></div>
          </div>
          <p class="lab-desc" style="margin-bottom:0">${l.text}</p>
        `;
        container.querySelectorAll('[data-cell]').forEach((b) => { b.onclick = () => { selCell = b.dataset.cell; draw(); }; });
        container.querySelectorAll('[data-lage]').forEach((b) => { b.onclick = () => { selLage = b.dataset.lage; draw(); }; });
      };
      draw();
    },
  },

  'lab-plz': {
    title: 'Interaktiver Produktlebenszyklus (PLZ) & 4P-Kompass',
    moduleId: 'mod-3',
    chapterId: 'ch-11',
    description: 'Fahre durch alle 5 Phasen des Produktlebenszyklus und sieh Umsatz-, Gewinn- und Gewinnratenverlauf sowie passende Maßnahmen.',
    render(container) {
      let t = 52; // 0..100
      const phases = [
        { max: 18, name: 'Phase I: Einführung', advice: 'Hohe F&E- und Werbekosten führen anfangs zu Verlusten. Fokus auf Bekanntheit & Distribution.' },
        { max: 42, name: 'Phase II: Wachstum', advice: 'Umsatz steigt rasant, Gewinnschwelle wird überschritten. Produktvariation & Sortimentsausbau starten.' },
        { max: 66, name: 'Phase III: Reife', advice: 'Umsatz erreicht Maximum, Konkurrenz nimmt zu, Gewinnrate sinkt bereits. Differenzierung nutzen!' },
        { max: 84, name: 'Phase IV: Sättigung', advice: 'Markt gesättigt, Preisdruck hoch. Relaunch prüfen oder Kosten streng optimieren.' },
        { max: 101, name: 'Phase V: Degeneration', advice: 'Nachfrage schrumpft, Gewinn bricht ein. Geordnete Produkteliminierung vorbereiten.' },
      ];
      const draw = () => {
        const phase = phases.find((p) => t <= p.max);
        // Curve functions for SVG (x from 40 to 560, baseline y = 175)
        const revPts = [];
        const profPts = [];
        for (let i = 0; i <= 100; i += 4) {
          const x = 40 + i * 5.2;
          const rev = 175 - 130 * Math.exp(-Math.pow((i - 60) / 34, 2));
          const prof = 175 - (105 * Math.exp(-Math.pow((i - 48) / 24, 2)) - 25 * Math.exp(-Math.pow((i - 8) / 14, 2)));
          revPts.push(`${x.toFixed(1)},${rev.toFixed(1)}`);
          profPts.push(`${x.toFixed(1)},${prof.toFixed(1)}`);
        }
        const cx = 40 + t * 5.2;
        container.innerHTML = `
          <div class="lab-controls">
            <div class="control-group">
              <label><span>Zeitpunkt im Produktlebenszyklus:</span><strong>${phase.name}</strong></label>
              <input type="range" id="plzSlider" min="2" max="98" value="${t}" />
            </div>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 600 220" aria-label="Produktlebenszyklus">
              ${[18, 42, 66, 84].map((p) => `<line x1="${40 + p * 5.2}" y1="20" x2="${40 + p * 5.2}" y2="195" stroke="var(--border)" stroke-dasharray="4 4"/>`).join('')}
              <line x1="40" y1="175" x2="565" y2="175" stroke="var(--border-strong)" stroke-width="1.5"/>
              <line x1="40" y1="20" x2="40" y2="205" stroke="var(--border-strong)" stroke-width="1.5"/>
              <polyline fill="none" stroke="#dc2626" stroke-width="3" points="${revPts.join(' ')}"/>
              <polyline fill="none" stroke="#059669" stroke-width="3" points="${profPts.join(' ')}"/>
              <line x1="${cx}" y1="18" x2="${cx}" y2="195" stroke="var(--accent)" stroke-width="2"/>
              <circle cx="${cx}" cy="24" r="5" fill="var(--accent)"/>
              <text x="90" y="210" font-size="10.5" fill="var(--ink-soft)">I. Einführung</text>
              <text x="195" y="210" font-size="10.5" fill="var(--ink-soft)">II. Wachstum</text>
              <text x="315" y="210" font-size="10.5" fill="var(--ink-soft)">III. Reife</text>
              <text x="415" y="210" font-size="10.5" fill="var(--ink-soft)">IV. Sättigung</text>
              <text x="495" y="210" font-size="10.5" fill="var(--ink-soft)">V. Rückgang</text>
              <text x="555" y="45" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">Umsatz</text>
              <text x="555" y="62" text-anchor="end" font-size="11.5" font-weight="700" fill="#059669">Gewinn</text>
            </svg>
          </div>
          <div class="callout callout-merksatz" style="margin-bottom:0">
            <div class="callout-title">${phase.name}</div>
            <div>${phase.advice}</div>
          </div>
        `;
        container.querySelector('#plzSlider').oninput = (e) => { t = +e.target.value; draw(); };
      };
      draw();
    },
  },
};
