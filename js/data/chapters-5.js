export const CHAPTERS_5 = {
  'ch-17': {
    lead: 'Wie lange dauert ein Fertigungsauftrag — und wie plant man Material und Abläufe so, dass weder teure Lagerbestände noch Lieferengpässe entstehen? Hier greifen Fertigungszeiten und operative Produktionsplanung ineinander.',
    sections: [
      {
        title: 'Fertigungszeiten & Kalkulation',
        blocks: [
          {
            type: 'text',
            text: 'Fertigungszeiten bilden die Zeit für die Leistungserstellung ab, lassen sich eindeutig einem Produkt zuordnen und liefern das Grundgerüst für die Vorkalkulation.',
          },
          {
            type: 'callout',
            variant: 'formel',
            title: 'Grundformel der Auftragszeit',
            text: 'Auftragszeit = Rüstzeit (einmalige Grundeinrichtung) + Ausführungszeit (unmittelbare Produktherstellung = Menge × Stückzeit) [+ sonstige Fertigungszeiten]',
          },
          {
            type: 'bullets',
            items: [
              '<strong>Rüstzeit:</strong> Einmalige Vorbereitung und Einrichtung der Maschine/Arbeitsstation vor Produktionsbeginn (unabhängig von der Losgröße).',
              '<strong>Ausführungszeit:</strong> Zeit, die unmittelbar für die Herstellung der Einheiten genutzt wird (wächst proportional zur Stückzahl).',
              '<strong>Optimierungsmethoden:</strong> <em>Lean Production</em> (Vermeidung von Verschwendung) und <em>Just-In-Time (JIT)</em> (Material genau zum Bedarfszeitpunkt liefern).',
            ],
          },
        ],
      },
      {
        title: 'Produktionsplanung & Methoden',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: '1. Primärbedarf', text: 'Planungsperiode definieren, Absatzplanung durchführen und Produktionsplan für die verkaufsfähigen Endprodukte erstellen.' },
              { title: '2. Sekundärbedarf', text: 'Mengenplanung und Bedarfsermittlung für alle benötigten Rohstoffe, Bauteile und Baugruppen (abgeleitet aus Stücklisten).' },
              { title: '3. Produktionsprozessplanung', text: 'Konkrete Planung des zeitlichen und technischen Ablaufs bzw. der Durchführung an Maschinen und Arbeitsplätzen.' },
            ],
          },
          {
            type: 'callout',
            variant: 'merksatz',
            title: 'Methoden zur Produktionsverbesserung',
            text: 'Neben Just-In-Time (JIT) spielt Material Resource Planning (MRP) eine zentrale Rolle: MRP berechnet systematisch anhand von Stücklisten und Lagerbeständen, wann welche Materialien in welcher Menge bestellt oder gefertigt werden müssen.',
          },
          { type: 'lab', labId: 'lab-fertigung' },
        ],
      },
    ],
  },

  'ch-18': {
    lead: 'Personal verursacht nicht nur Löhne, sondern auch Lohnnebenkosten und rechtliche Pflichten. Arbeitsrecht, Compliance, Betriebsrat und Gewerkschaften regeln den fairen Ausgleich zwischen Arbeitgeber und Arbeitnehmer.',
    sections: [
      {
        title: 'Lohnkosten & Sozialabgaben',
        blocks: [
          {
            type: 'text',
            text: 'Lohnkosten umfassen alle Ausgaben eines Unternehmens für Mitarbeiter: Grundgehälter, Sozialversicherungsbeiträge, Boni und Zusatzleistungen. Effizientes Lohnkostenmanagement nutzt effiziente Personalplanung, leistungsbezogene Anreize, technologische Lösungen sowie Fortbildung und Entwicklung.',
          },
          {
            type: 'table',
            headers: ['Abzug / Abgabe', 'Arbeitnehmeranteil vom Brutto (Referenzwerte)', 'Hinweise'],
            rows: [
              ['Krankenversicherung (KV)', '7,3 % (+ halber Zusatzbeitrag)', 'Gesetzliche Krankenversicherung'],
              ['Pflegeversicherung (PV)', '1,525 % (Basisanteil)', 'Kinderlose zahlen ggf. Zuschlag'],
              ['Arbeitslosenversicherung (AV)', '1,2 %', 'Absicherung bei Arbeitslosigkeit'],
              ['Rentenversicherung (RV)', '9,3 %', 'Gesetzliche Altersvorsorge'],
              ['Steuern', 'Individuell nach Steuerklasse', 'Lohnsteuer, ggf. Solidaritätszuschlag & Kirchensteuer'],
            ],
          },
          { type: 'lab', labId: 'lab-lohn' },
        ],
      },
      {
        title: 'Arbeitsrecht, Compliance & Mitbestimmung',
        blocks: [
          {
            type: 'cards',
            items: [
              {
                title: 'Arbeitsverträge',
                bullets: [
                  'Schlüsselbestandteile: Arbeitszeiten, Gehalt, Aufgaben, Kündigungsbedingungen',
                  'Kostenimplikationen: Boni und Zusatzleistungen erhöhen Gesamtkosten',
                ],
              },
              {
                title: 'Rechte & Pflichten',
                bullets: [
                  'Rechte: Faires Gehalt, gute Bedingungen, Diskriminierungsschutz',
                  'Pflichten: Arbeitspflicht, Einhaltung der Regeln, ethisches Handeln',
                ],
              },
              {
                title: 'Compliance',
                bullets: [
                  'Pflicht zur Einhaltung aller Arbeitsgesetze und Vorschriften',
                  'Folgen bei Verstoß: Geldstrafen, Haftung oder Betriebsschließung',
                ],
              },
            ],
          },
          {
            type: 'bullets',
            items: [
              '<strong>Arbeitszeit & Urlaub:</strong> Regelarbeitszeit 8 Stunden pro Werktag, 30–45 Min. Pause, Überstunden nach Tarifvertrag; Mindesturlaub 4 Wochen (zusammenhängend zur Erholung; nachgewiesene Krankheitstage im Urlaub werden nicht als Urlaub abgezogen).',
              '<strong>Kündigung, Privatsphäre & Familie:</strong> Recht auf Gegendarstellung bei Abmahnung, gesetzlicher Kündigungsschutz & Kündigungsschutzklage; private Telefonnummer/E-Mail müssen nicht weitergegeben werden, kein heimliches Hinterherschnüffeln; 10 Tage bezahlte Freistellung bei kranken Kindern.',
            ],
          },
          {
            type: 'compare',
            leftTitle: 'Betriebsrat (innerbetrieblich)',
            leftItems: [
              'Gewählte Vertretung der Arbeitnehmer gegenüber dem Arbeitgeber im Betrieb',
              'Setzt Beteiligungs- und Mitbestimmungsrechte durch (ohne Betriebsrat fallen diese Rechte weg)',
              'Überwacht zugunsten der Beschäftigten geltende Gesetze, Verordnungen und Tarifverträge',
            ],
            rightTitle: 'Gewerkschaften (überbetrieblich)',
            rightItems: [
              'Handeln faire Tarifverträge mit Arbeitgebern/Verbänden aus',
              'Führen Verhandlungen und organisieren Arbeitskämpfe (z. B. Streiks)',
              'Bieten Mitgliedern oft kostenlosen Rechtsschutz bei Kündigungen und arbeitsrechtliche Beratung',
            ],
          },
        ],
      },
    ],
  },

  'ch-19': {
    lead: 'Wie unterscheidet sich ein echtes Projektteam von einer bloßen Arbeitsgruppe? Welche Führungsstile prägen Organisationen — und wie verändern harte sowie weiche Arbeitsplatzfaktoren die Motivation entlang der Maslow-Pyramide?',
    sections: [
      {
        title: 'Teams vs. Gruppen & effektive Teamarbeit',
        blocks: [
          {
            type: 'compare',
            leftTitle: 'Teamarbeit (z. B. Projektgruppe)',
            leftItems: [
              'Gemeinsames Ziel und klare, bekannte Rollenverteilung',
              'Gegenseitige Abhängigkeit bei der Zielerreichung',
              'Aktives Beitragen zur gemeinsamen Lösung & gemeinsame Verantwortung',
              'Ausgeprägtes „Wir-Gefühl“; nach außen klar abgegrenzt',
            ],
            rightTitle: 'Gruppenarbeit (z. B. Abteilung / Fließband)',
            rightItems: [
              'Oft ohne echtes gemeinsames Gesamtziel — eher individuelle Einzelziele',
              'Geringere Rollendifferenzierung, eher lockeres/unverbindliches Zusammenwirken',
              'Einzelne Verantwortung für eigenes Ergebnis',
              'Eher „Ich-Gefühl“ statt starker wechselseitiger Abhängigkeit',
            ],
          },
          {
            type: 'callout',
            variant: 'merksatz',
            title: '5 Schlüsselkomponenten effektiver Teams',
            text: '1. Klare Kommunikation · 2. Gemeinsame Ziele · 3. Rollenklarheit · 4. Vertrauen · 5. Konstruktives Konfliktmanagement. Wirkung: stärkere Unternehmenskultur, Innovation, Mitarbeiterbindung und höhere Produktivität durch Synergien.',
          },
        ],
      },
      {
        title: 'Führungsstile (Kurt Lewin & Max Weber) & Arbeitsplatzfaktoren',
        blocks: [
          {
            type: 'compare',
            leftTitle: 'Führungsstile nach Kurt Lewin',
            leftItems: [
              '<strong>Autoritär:</strong> Führungskraft entscheidet allein und weist an; schnell in Krisen, wenig Eigeninitiative.',
              '<strong>Kooperativ (demokratisch):</strong> Mitarbeiter wirken bei Entscheidungen mit; hohe Motivation und Akzeptanz.',
              '<strong>Laissez-faire:</strong> Weitgehende Freiheit ohne enge Vorgaben; fördert Kreativität, riskiert aber Orientierungslosigkeit.',
            ],
            rightTitle: 'Führungsstile nach Max Weber',
            rightItems: [
              '<strong>Autokratisch / patriarchalisch:</strong> Strenge Führungsperson mit Fürsorgepflicht („Vaterfigur“).',
              '<strong>Charismatisch:</strong> Führung wirkt durch außergewöhnliche Ausstrahlung und Vision der Person.',
              '<strong>Bürokratisch:</strong> Führung basiert auf festen Regeln, Gesetzen, Vorschriften und klarer Zuständigkeit.',
            ],
          },
          {
            type: 'bullets',
            items: [
              '<strong>Harte Arbeitsplatzfaktoren:</strong> Gehalt, Lage/Entfernung zum Wohnort, Aufstiegschancen, Jobsicherheit — besonders wichtig für Berufseinsteiger.',
              '<strong>Weiche Arbeitsplatzfaktoren:</strong> Interessante Arbeitsinhalte, Beziehung zu Kollegen und Vorgesetzten, persönliche Weiterentwicklung — rücken bei Berufserfahrenen stärker in den Fokus und spiegeln die höheren Stufen der <strong>Maslowschen Bedürfnispyramide</strong> (Wertschätzung & Selbstverwirklichung) wider.',
            ],
          },
          { type: 'lab', labId: 'lab-maslow-fuehrung' },
        ],
      },
    ],
  },
};
