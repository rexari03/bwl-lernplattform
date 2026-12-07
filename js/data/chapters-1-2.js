export const CHAPTERS_1_2 = {
  'ch-01': {
    lead: 'Betriebswirtschaftslehre (BWL) untersucht, wie einzelne Unternehmen mit knappen Ressourcen möglichst wirtschaftlich umgehen — im Gegensatz zur Volkswirtschaftslehre (VWL), die die gesamte Wirtschaft betrachtet.',
    sections: [
      {
        title: 'BWL vs. VWL & Produktionsfaktoren',
        blocks: [
          {
            type: 'text',
            text: 'Wirtschaften entsteht aus einem Grundproblem: Menschliche Bedürfnisse sind unbegrenzt, aber die verfügbaren Ressourcen sind knapp. Die BWL beschäftigt sich genau mit diesem Umgang mit Ressourcenknappheit auf Ebene des einzelnen Betriebs.',
          },
          {
            type: 'cards',
            items: [
              { title: 'Arbeit', text: 'Menschliche Arbeitskraft (ausführend und leitend/dispositiv), Wissen und Qualifikationen.' },
              { title: 'Kapital', text: 'Geldmittel sowie Sachkapital wie Maschinen, Gebäude, Werkzeuge und Anlagen.' },
              { title: 'Boden', text: 'Grundstücke, Standorte, Rohstoffe und natürliche Ressourcen.' },
            ],
          },
          {
            type: 'compare',
            leftTitle: 'BWL (Mikroebene: Betrieb)',
            leftItems: [
              'Betrachtet einzelne Unternehmen / Betriebe',
              'Fragt nach optimaler Produktion, Finanzierung, Organisation und Absatz',
              'Ziel: Wirtschaftlichkeit, Rentabilität, Gewinn & langfristige Sicherung',
            ],
            rightTitle: 'VWL (Makroebene: Gesamtwirtschaft)',
            rightItems: [
              'Betrachtet das Zusammenspiel aller Haushalte, Unternehmen und des Staates',
              'Analysiert Märkte, Konjunktur, Inflation, Arbeitsmarkt und BIP',
              'Fragt nach Wohlstand, Preisstabilität und Wirtschaftspolitik',
            ],
          },
        ],
      },
      {
        title: 'Das ökonomische Prinzip',
        blocks: [
          {
            type: 'text',
            text: 'Um trotz knapper Mittel erfolgreich zu wirtschaften, gilt das ökonomische (Rational-)Prinzip in zwei Ausprägungen:',
          },
          {
            type: 'compare',
            leftTitle: 'Maximumprinzip (Maximalprinzip)',
            leftItems: [
              'Gegebener, fester Input (Mittel sind fix)',
              'Ziel: Output (Ertrag/Nutzen) maximieren',
              'Beispiel: Mit einem festen Marketingbudget von 5.000 € möglichst viele Neukunden gewinnen.',
            ],
            rightTitle: 'Minimumprinzip (Minimalprinzip)',
            rightItems: [
              'Gegebener, fester Output (Ziel liegt fest)',
              'Ziel: Input (Aufwand/Kosten) minimieren',
              'Beispiel: 1.000 Stück eines Bauteils mit dem geringstmöglichen Material- und Zeitaufwand fertigen.',
            ],
          },
          {
            type: 'callout',
            variant: 'falle',
            title: 'Prüfungsfalle!',
            text: '„Mit minimalen Mitteln den maximalen Output erzielen“ ist ein klassischer Denkfehler — beides gleichzeitig lässt sich nicht optimieren. In Klausuren muss entweder der Input fest sein (Maximumprinzip) oder der Output fest sein (Minimumprinzip).',
          },
          { type: 'lab', labId: 'lab-oek-prinzip' },
        ],
      },
    ],
  },

  'ch-02': {
    lead: 'Volkswirtschaften und Unternehmen lassen sich in Wirtschaftssektoren einteilen. Über die Jahrzehnte hat in Deutschland ein tiefgreifender Strukturwandel vom Agrar- und Industriestaat zur Dienstleistungsgesellschaft stattgefunden.',
    sections: [
      {
        title: 'Die vier Wirtschaftssektoren',
        blocks: [
          {
            type: 'text',
            text: 'Die „Stärke“ eines Sektors wird anhand seines Anteils an den Erwerbstätigen bzw. an der Bruttowertschöpfung gemessen.',
          },
          {
            type: 'table',
            headers: ['Sektor', 'Beispiele', 'Kommentar & Bedeutung', 'Anteil (2019)'],
            rows: [
              ['Primär (Urproduktion)', 'Landwirtschaft, Forstwirtschaft, Fischerei, Rohstoffe', 'Wichtigster Sektor als „Fundament“ der Versorgung, heute kleinster Beschäftigungsanteil.', '~1,3 %'],
              ['Sekundär (Produzierendes Gewerbe)', 'Industrie, Baugewerbe, Energieversorgung, Handwerk', 'Verarbeitung von Rohstoffen zu Produkten; teilweise stark exportorientiert.', '~24,1 %'],
              ['Tertiär (Dienstleistungssektor)', 'Gastronomie, Handel, Informatik, Beamte, Beratung', 'Größter Sektor (~70 % der Bruttowertschöpfung); wuchs über Jahrzehnte stark.', '~74,5 %'],
              ['Quartär (Informationssektor)', 'Forschung, Entwicklung, Banken, Wissensdienste', 'Abgrenzung aus dem tertiären Sektor; keine fest definierten Grenzen, hohes Fachwissen nötig.', '< 1 % (oft unter Tertiär gezählt)'],
            ],
          },
        ],
      },
      {
        title: 'Strukturwandel in Deutschland (1950–2019)',
        blocks: [
          {
            type: 'text',
            text: 'Während die Zahl der Erwerbstätigen in Deutschland von 19,6 Mio. (1950) auf 45,2 Mio. (2019) stieg, schrumpften der primäre Sektor (24,6 % → 1,3 %) und der sekundäre Sektor (42,9 % → 24,1 %, mit einem Höhepunkt von 49,2 % im Jahr 1965), während der tertiäre Sektor von 32,5 % auf 74,5 % anwuchs.',
          },
          {
            type: 'callout',
            variant: 'merksatz',
            title: 'Merksatz (Drei-Sektoren-Hypothese)',
            text: 'Technischer Fortschritt und Produktivitätsgewinne in Landwirtschaft und Industrie setzen Arbeitskräfte frei, die verstärkt in Dienstleistungen (und wissensintensive Bereiche) abwandern.',
          },
          { type: 'lab', labId: 'lab-sektoren' },
        ],
      },
    ],
  },

  'ch-03': {
    lead: 'Bei der Unternehmensgründung stehen verschiedene Rechtsformen zur Auswahl. Sie unterscheiden sich grundlegend bei Haftung, Mindestkapital, Geschäftsführung, Handelsregisterpflicht, Steuern und Flexibilität.',
    sections: [
      {
        title: 'Grundkategorien der Rechtsformen',
        blocks: [
          {
            type: 'cards',
            items: [
              {
                title: 'Einzelunternehmen',
                bullets: [
                  'Gründung durch genau 1 Person, Inhaber führt allein',
                  'Keine Mindesteinlage, formlose/günstige Gründung (Gewerbeamt)',
                  'Unbeschränkte Haftung mit Geschäfts- und Privatvermögen',
                  'Wird bei Tod des Eigentümers aufgelöst; ab 250.000 € Umsatz (bzw. kaufmännischem Betrieb) HR-Eintragung als e.K. & Bilanzierung nötig',
                ],
              },
              {
                title: 'Personengesellschaften (GbR, OHG, KG)',
                bullets: [
                  'Zusammenschluss von mindestens 2 Personen',
                  'Keine gesetzliche Mindesteinlage',
                  'Persönliche, unbeschränkte Haftung (Ausnahme: Kommanditist bei der KG haftet nur bis Einlage)',
                  'Besteuerung: Einkommensteuer anteilig bei Gesellschaftern, USt & GewSt (mit Freibetrag) beim Betrieb',
                ],
              },
              {
                title: 'Kapitalgesellschaften (GmbH, UG, AG)',
                bullets: [
                  'Eigenständige juristische Person (überdauert Ausscheiden/Tod von Gesellschaftern)',
                  'Haftung beschränkt auf das Gesellschaftsvermögen',
                  'Fordern Kapitaleinlage (UG ab 1 €, GmbH 25.000 €, AG 50.000 €)',
                  'Buchführung nach HGB; Besteuerung als eigenes Rechtsobjekt (Körperschaft-, Gewerbe-, USt, Kapitalertragsteuer)',
                ],
              },
              {
                title: 'Gemeinnützige Gesellschaften (z.B. gGmbH)',
                bullets: [
                  'Verfolgen gemeinnützige, mildtätige oder kirchliche Zwecke',
                  'Befreit von bestimmten Steuern (z.B. Körperschaft- und Gewerbesteuer)',
                  'Gewinne müssen für den gemeinnützigen Zweck verwendet werden',
                ],
              },
            ],
          },
        ],
      },
      {
        title: 'Vergleich der 8 wichtigsten Rechtsformen',
        blocks: [
          {
            type: 'table',
            headers: ['Rechtsform', 'Gründerzahl', 'Mindestkapital', 'Haftung', 'Leitung / HR-Eintrag'],
            rows: [
              ['Einzelunternehmen (Nichtkaufmann)', '1', 'Keines', 'Unbeschränkt (Privatvermögen)', 'Alleinentscheidung Inhaber · HR: Nein'],
              ['Einzelkaufmann (e.K.)', '1', 'Keines', 'Unbeschränkt (Privatvermögen)', 'Inhaber (+ Prokura möglich) · HR: Ja'],
              ['GbR (Ges. bürgerlichen Rechts)', 'mind. 2', 'Keines', 'Gesellschafter persönlich & gesamtschuldnerisch', 'Gemeinsame Geschäftsführung · HR: Nein (eGbR optional)'],
              ['OHG (Offene Handelsgesellschaft)', 'mind. 2', 'Keines', 'Gesellschafter persönlich & gesamtschuldnerisch', 'Einzelgeschäftsführung · HR: Ja'],
              ['KG (Kommanditgesellschaft)', 'mind. 2', 'Keines (Kommanditist: Einlage)', 'Komplementär unbeschränkt; Kommanditist bis Einlage', 'Nur Komplementär führt Geschäfte · HR: Ja'],
              ['GmbH', 'mind. 1', '25.000 € (Mindesteinzahlung 12.500 €)', 'Nur Gesellschaftsvermögen (ab HR-Eintrag)', 'Geschäftsführer, Gesellschafterversammlung · HR: Ja'],
              ['UG (haftungsbeschränkt)', 'mind. 1', '1 € (volle Einzahlung, Bargründung)', 'Nur Gesellschaftsvermögen (Rücklagenpflicht)', 'Geschäftsführer, Musterprotokoll möglich · HR: Ja'],
              ['AG (Aktiengesellschaft)', 'mind. 1', '50.000 €', 'Nur Gesellschaftsvermögen', 'Vorstand, Aufsichtsrat, Hauptversammlung · HR: Ja'],
            ],
          },
        ],
      },
      {
        title: 'Betriebsarten & Flexibilität',
        blocks: [
          {
            type: 'compare',
            leftTitle: 'Auswirkungen auf Arbeitskraft & Größe',
            leftItems: [
              'Größere Unternehmen (z.B. AG, große GmbH) können deutlich mehr Mitarbeiter beschäftigen und Spezialisten einstellen.',
              'Kleinere Betriebe (z.B. Einzelunternehmen) arbeiten mit schlankeren Teams, tragen aber das Risiko konzentriert auf dem Inhaber.',
            ],
            rightTitle: 'Auswirkungen auf Kosten & Flexibilität',
            rightItems: [
              'Kleinere Unternehmen können schneller und flexibler auf Marktveränderungen reagieren, besitzen aber oft geringere finanzielle Stabilität.',
              'Große Kapitalgesellschaften sind stabiler und kreditwürdiger am Kapitalmarkt, haben aber höheren Verwaltungsaufwand und geringere Agilität.',
            ],
          },
          { type: 'lab', labId: 'lab-rechtsformen' },
        ],
      },
    ],
  },

  'ch-04': {
    lead: 'Unternehmen werden anhand von Mitarbeiterzahl, Jahresumsatz und weiteren Kennzahlen klassifiziert. In Deutschland prägen KMU die Unternehmenszahl, während Großunternehmen knapp die Hälfte der Arbeitsplätze stellen.',
    sections: [
      {
        title: 'Größenklassen & wirtschaftliche Bedeutung',
        blocks: [
          {
            type: 'table',
            headers: ['Unternehmensgröße', 'Mitarbeiter', 'Umsatz / Jahr', 'Typische Rolle', 'Anteil Unternehmen', 'Anteil Beschäftigte'],
            rows: [
              ['Kleinstunternehmen', '< 10 (1–9)', 'Bis 2 Mio. €', 'Lokale Betriebe, Start-ups, Handwerk', '~85 %', '~20 %'],
              ['Kleine Unternehmen', '10 – 49', 'Bis 10 Mio. €', 'Rückgrat der regionalen Wirtschaft', '~10 %', '~20 %'],
              ['Mittelständische Unternehmen', '50 – 249', '10 Mio. – 50 Mio. €', 'Spezialisierte Tech- & Industrie-KMU', '~3 %', '~18 %'],
              ['Großunternehmen', '≥ 250 (> 250)', '> 50 Mio. €', 'Weltweit bekannte Konzerne', '< 1 %', '~45 %'],
            ],
          },
          {
            type: 'callout',
            variant: 'falle',
            title: 'Prüfungsfalle: Kleinstunternehmen-Umsatzgrenze',
            text: 'Nach EU-KMU-Definition liegt die Umsatzgrenze für Kleinstunternehmen bei maximal 2 Mio. € (nicht 20.000 €, wie es in manchen Vorlesungs-Tippfehlern steht). Neben Mitarbeiterzahl und Umsatz werden branchenabhängig auch Gewinn, Bilanzsumme, Betriebsstätten und Eigenkapital zur Abgrenzung herangezogen.',
          },
          {
            type: 'bullets',
            items: [
              '<strong>Innovation & Wirtschaftskraft:</strong> Großunternehmen tragen einen überproportional großen Anteil an Forschung, Innovation, Export und Arbeitsplätzen (~45 %).',
              '<strong>Politische Einflussnahme:</strong> Größere Unternehmen besitzen mehr Marktmacht und engagieren sich über Verbände und Lobbyarbeit stärker politisch für ihre Interessen.',
            ],
          },
          { type: 'lab', labId: 'lab-kmu' },
        ],
      },
    ],
  },

  'ch-05': {
    lead: 'Unternehmensziele legen den angestrebten „Sollzustand“ fest. Sie bilden das Gerüst von der langfristigen Vision bis zu messbaren operativen SMART-Zielen.',
    sections: [
      {
        title: 'Formalziele, Sachziele & Ökonomische Ziele',
        blocks: [
          {
            type: 'text',
            text: 'Oberstes Ziel jedes Unternehmens ist die langfristige Erhaltung und Weiterentwicklung (Förderung des Betriebszwecks). Dafür werden Ziele in eine klare Hierarchie unterteilt:',
          },
          {
            type: 'compare',
            leftTitle: 'Formalziele (übergeordnet)',
            leftItems: [
              'Wirtschaftliche Erfolgsgrößen („Was wollen wir erreichen?“)',
              'Beispiele: Gewinn maximieren, höhere Produktivität, Rentabilität',
              'Lebensnotwendig für das Überleben des Unternehmens',
            ],
            rightTitle: 'Sachziele (Mittel zum Zweck)',
            rightItems: [
              'Konkrete Leistungserbringung („Wie erreichen wir die Formalziele?“)',
              'Richten sich nach der Unternehmensart und Branche',
              'Beispiel: Längere Öffnungszeiten einführen, um mehr Kunden und damit höheren Gewinn zu erzielen',
            ],
          },
          {
            type: 'cards',
            items: [
              { title: 'Ertragsziele', text: 'Messbar in Zahlen: Steigerung von Umsatz, Gewinn, Deckungsbeitrag und Kapitalrendite.' },
              { title: 'Marktziele', text: 'Wie stark sich das Unternehmen etabliert: Marktanteil, Marktwachstum, Kundenbindung.' },
              { title: 'Leistungsziele', text: 'Oft qualitativer/abstrakter: hohe Qualitätsstandards, Innovationsgrad, Sicherung von Arbeitsplätzen.' },
            ],
          },
        ],
      },
      {
        title: 'Zeithorizonte, Vision, Mission & SMART',
        blocks: [
          {
            type: 'bullets',
            items: [
              '<strong>Vision (langfristig, 10–25 Jahre):</strong> Der ideale Unternehmenszustand in ferner Zukunft — inspirierend, aber realistisch.',
              '<strong>Mission (Unternehmenszweck):</strong> Wofür das Unternehmen heute steht (z. B. Googles Mission: Informationen weltweit zu organisieren und zugänglich zu machen).',
              '<strong>Mittelfristige & kurzfristige Ziele:</strong> Leiten sich aus Vision & Mission ab, berücksichtigen Marktentwicklung und werden nach der <strong>SMART-Formel</strong> operationalisiert.',
              '<strong>Praxis-Einflussfaktoren:</strong> Ein guter Standort stärkt den Absatz, eine falsche Zielgruppenfestlegung senkt den Umsatz, und der Technologiefaktor erfordert laufende Investitionen in Maschinen zur Wahrung der Konkurrenzfähigkeit.',
            ],
          },
          {
            type: 'callout',
            variant: 'merksatz',
            title: 'Die SMART-Kriterien',
            text: 'S = Specific (Spezifisch) · M = Measurable (Messbar) · A = Achievable (Erreichbar) · R = Relevant (Relevant) · T = Timeframe / Time-bound (Terminiert).',
          },
          { type: 'lab', labId: 'lab-smart' },
        ],
      },
    ],
  },

  'ch-06': {
    lead: 'Soll ein Unternehmen primär den Gewinn seiner Eigentümer maximieren oder die Interessen aller betroffenen Gruppen ausgleichen? Genau diesen Gegensatz beschreiben Shareholder- und Stakeholder-Ansatz.',
    sections: [
      {
        title: 'Begriffe & Aktionärsformen',
        blocks: [
          {
            type: 'bullets',
            items: [
              '<strong>Stakeholder (Anspruchsgruppen):</strong> Alle Personen, Gruppen oder Institutionen, die ein Interesse am Unternehmen haben oder von dessen Entscheidungen betroffen sind (z. B. Eigentümer, Mitarbeiter, Kunden, Lieferanten, Banken, Staat, Konkurrenz).',
              '<strong>Shareholder (Anteilseigner/Aktionäre):</strong> Eigenkapitalgeber, die Anteile am Unternehmen besitzen und primär am finanziellen Erfolg (Return on Investment) interessiert sind.',
              '<strong>Stammaktien vs. Vorzugsaktien:</strong> Stammaktionäre besitzen Stimmrecht in der Hauptversammlung; Vorzugsaktionäre verzichten meist auf das Stimmrecht und erhalten dafür eine höhere oder vorrangige Dividende.',
              '<strong>Shareholder Value („Aktionärswert“):</strong> Marktwert des Eigenkapitals eines börsennotierten Unternehmens — der Wert, der den Shareholdern zusteht.',
            ],
          },
          {
            type: 'table',
            headers: ['Merkmal', 'Stakeholder-Ansatz', 'Shareholder-Ansatz'],
            rows: [
              ['Ziel', 'Ausgeglichene Zufriedenheit aller Beteiligten', 'Maximierung von Gewinn & Aktionärswert (ROI)'],
              ['Umsetzung', 'Offene Kommunikation, Einbindung, Ausgleich der Interessen', 'Umsatz steigern, Kosten senken, Kapitalrendite erhöhen'],
              ['Folgen & Wirkung', 'Langfristige Stabilität, verbindet Erfolg mit sozialer & ökologischer Verantwortung', 'Andere Ziele (z. B. Umwelt/Soziales) werden oft nachrangig behandelt'],
            ],
          },
          {
            type: 'callout',
            variant: 'falle',
            title: 'Prüfungsfalle!',
            text: 'Verwechsle niemals Stakeholder („stake“ = Einsatz/Anspruch) mit Shareholder („share“ = Aktie/Anteil). Jeder Shareholder ist auch ein Stakeholder — aber nicht jeder Stakeholder hält Anteile am Unternehmen.',
          },
          { type: 'lab', labId: 'lab-stakeholder' },
        ],
      },
    ],
  },

  'ch-07': {
    lead: 'Organisationsentwicklung (OE) ist ein langfristiger, systemorientierter Prozess zur Veränderung von Strukturen und Verhalten. Sie basiert auf Lernfähigkeit, direkter Mitwirkung und praktischer Erfahrung.',
    sections: [
      {
        title: 'Die 5 Phasen der Organisationsentwicklung',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: '1. Vorbereitung', text: 'Analyse der Ausgangslage, Definition von Vision & Zielen, Planung und Ressourcenallokation.' },
              { title: '2. Kommunikation', text: 'Klare Botschaften an Mitarbeiter über den Wandel, um Gerüchte zu vermeiden und Konsens zu schaffen.' },
              { title: '3. Umsetzung', text: 'Schrittweise Einführung der Maßnahmen unter hierarchieübergreifender Beteiligung.' },
              { title: '4. Überwachung', text: 'Testen der Veränderungen, Bewertung des Fortschritts und gezielte Anpassung.' },
              { title: '5. Abschluss', text: 'Einordnen der Resultate, Kommunikation der Ergebnisse und Integration in die Unternehmenskultur.' },
            ],
          },
        ],
      },
      {
        title: 'Top-Down vs. Bottom-Up & Kurt Lewins 3-Phasen-Modell',
        blocks: [
          {
            type: 'compare',
            leftTitle: 'Top-Down-Strategie (Spitze → Basis)',
            leftItems: [
              'Führungskräfte erarbeiten Pläne und Vorgaben',
              'Mitarbeiter sollen die Vorgaben umsetzen',
              'Vorteil: Schnelle Entscheidung; Risiko: starker Mitarbeiter-Widerstand, Wandel kann „versanden“',
            ],
            rightTitle: 'Bottom-Up-Strategie (Basis → Spitze)',
            rightItems: [
              'Mitarbeiter entwickeln eigene Vorstellungen zur Veränderung',
              'Hohe Partizipation senkt Widerstand und erhöht Akzeptanz',
              'Ideale Praxis: Kombination (Gegenstromverfahren) mit Führungskoordination',
            ],
          },
          {
            type: 'cards',
            items: [
              { title: '1. Unfreeze (Auftauen)', text: 'Bestehende Gewohnheiten in Frage stellen, Problembewusstsein wecken und Motivationsdruck schaffen.' },
              { title: '2. Change (Verändern)', text: 'Neue Ideen einführen, Prozesse anpassen und durch Schulung/Kommunikation Widerstände abbauen.' },
              { title: '3. Refreeze (Einfrieren)', text: 'Neue Zustände, Verhaltensweisen und Routinen stabilisieren, damit kein Rückfall in alte Muster passiert.' },
            ],
          },
          { type: 'lab', labId: 'lab-lewin' },
        ],
      },
    ],
  },

  'ch-08': {
    lead: 'Während die Aufbauorganisation das statische Gerüst eines Unternehmens (Abteilungen, Stellen, Weisungsbefugnisse) festlegt, regelt die Ablauforganisation die dynamischen Arbeitsprozesse in Raum und Zeit.',
    sections: [
      {
        title: 'Aufbauorganisation: Drei klassische Grundformen',
        blocks: [
          {
            type: 'text',
            text: 'Die Aufbauorganisation bildet die hierarchische Grundordnung unter Einbeziehung von Informations-, Weisungsfluss und Machtbefugnissen.',
          },
          {
            type: 'table',
            headers: ['Organisationsform', 'Strukturprinzip', 'Vorteile', 'Nachteile'],
            rows: [
              ['Funktionale Aufbauorganisation', 'Gliederung nach Funktionen (Einkauf, Produktion, Vertrieb, Finanzen); strikte Hierarchie (Einliniensystem).', 'Klare Zuständigkeiten, hohe Spezialisierung, eindeutige Weisungswege.', 'Lange Kommunikationswege, Abteilungsdenken („Silodenken“).'],
              ['Spartenorganisation (Divisional)', 'Gliederung nach Produkten, Regionen oder Kundengruppen; Sparten sind für eigene Gewinne verantwortlich.', 'Marktnähe, schnelle Reaktion, klare Ergebnisverantwortung pro Sparte.', 'Doppelarbeit (jede Sparte braucht eigene Funktionen), höherer Koordinationsbedarf.'],
              ['Matrixorganisation', 'Kreuzung zweier Dimensionen (z. B. Funktion + Projekt/Produkt); Mitarbeiter haben 2 Vorgesetzte.', 'Sehr flexibel, fördert Zusammenarbeit und Wissenstransfer.', 'Kompetenzkonflikte durch Doppelunterstellung, hoher Abstimmungsaufwand.'],
            ],
          },
        ],
      },
      {
        title: 'Ablauforganisation: Raum-zeitliche Prozessgestaltung',
        blocks: [
          {
            type: 'text',
            text: 'Die Ablauforganisation beantwortet: Wann, wo, womit und in welcher Abfolge wird eine Aufgabe erledigt? Ziel ist die Optimierung von Auslastung und Effizienz sowie die Reduktion von Kosten.',
          },
          {
            type: 'cards',
            items: [
              { title: 'Funktionsorientiert', text: 'Arbeitsabläufe werden in einzelne Arbeitsschritte zerlegt und deren logische Reihenfolge festgelegt.' },
              { title: 'Zeitorientiert', text: 'Zeitliche Abstimmung aller Vorgänge unter Berücksichtigung maschineller, personeller und technischer Kapazitäten.' },
              { title: 'Raumorientiert', text: 'Raumanordnung und Arbeitsplatzgestaltung zur Minimierung von Transport- und Bewegungswegen.' },
            ],
          },
          { type: 'lab', labId: 'lab-organigramm' },
        ],
      },
    ],
  },
};
