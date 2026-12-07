export const CHAPTERS_3 = {
  'ch-09': {
    lead: 'Sobald mindestens zwei Unternehmen um dieselben Kunden konkurrieren, entsteht Wettbewerb. Die Anzahl der Anbieter auf einem Markt bestimmt die Marktform — und damit Preisbildung, Innovationsdruck und Marktmacht.',
    sections: [
      {
        title: 'Funktionen des Wettbewerbs & Marktformen',
        blocks: [
          {
            type: 'text',
            text: 'Funktionierender Wettbewerb treibt Unternehmen zu vier positiven Markteffekten: höherer Kundenzufriedenheit, laufender Qualitätsverbesserung, Innovationen und Preissenkungen.',
          },
          {
            type: 'table',
            headers: ['Merkmal', 'Polypol', 'Oligopol', 'Monopol'],
            rows: [
              ['Beschreibung', 'Viele kleine Anbieter treffen auf viele Nachfrager.', 'Wenige große Anbieter treffen auf viele Nachfrager.', 'Ein großer Anbieter trifft auf viele Nachfrager.'],
              ['Vorteile', 'Starke Weiterentwicklung, niedriger Preis, großes Angebot.', 'Preisstabilität, starker Innovationsreiz, hohe Leistungsfähigkeit.', 'Hoher Profit, teils hohe Qualität durch Skaleneffekte, kein Verdrängungsdruck.'],
              ['Nachteile', 'Sehr hohe Konkurrenz, oft geringer Profit pro Anbieter.', 'Schwerer Markteintritt, Reaktionszwang, Risiko illegaler Preisabsprachen & Verdrängungswettbewerb.', 'Keine Preisstabilität (Preismacht beim Monopolisten), geringe Auswahl, fehlender Wettbewerb.'],
              ['Beispiele', 'Landwirtschaftlicher Markt, Gastronomie.', 'Automobilindustrie, Mineralöl-, Computer-, Brauereiindustrie, Flugzeugbau.', 'Lokale Netze, frühere Telekommunikation, staatliche Monopole.'],
            ],
          },
          {
            type: 'callout',
            variant: 'merksatz',
            title: 'Vollkommener Markt (theoretisches Idealmodell)',
            text: 'Ein vollkommener Markt setzt homogene Güter, völlige Markttransparenz, fehlende Präferenzen (sachlich, räumlich, zeitlich, persönlich) und unendlich schnelle Anpassung voraus — in der Realität dient er als Vergleichsmaßstab.',
          },
        ],
      },
      {
        title: 'Kartelle: Illegale vs. Legale Absprachen',
        blocks: [
          {
            type: 'compare',
            leftTitle: 'Illegale Kartelle (verboten)',
            leftItems: [
              'Vereinbarung mehrerer Unternehmen zur Erzielung eines unrechtmäßigen wirtschaftlichen Profits',
              'Beispiele: Preisabsprachen, Gebietsaufteilungen, Angebotsbeschränkungen',
              'Werden durch das Kartellamt (GWB) streng sanktioniert',
            ],
            rightTitle: 'Legale Kartelle (Ausnahmen)',
            rightItems: [
              'Vereinbarungen von Unternehmen, die dem Dienst der Allgemeinheit oder Effizienz ohne Verbraucherschaden dienen',
              'Beispiele: Normen-/Typenkartelle zur Vereinheitlichung technischer Standards oder gesetzlich erlaubte Kooperationen',
            ],
          },
          { type: 'lab', labId: 'lab-marktformen' },
        ],
      },
    ],
  },

  'ch-10': {
    lead: 'Bevor ein Unternehmen neue Märkte erschließt oder einen Standort eröffnet, muss es Marktpotenzial, Markteintrittsbarrieren, die strategische Wachstumsrichtung und die Standortlage präzise bewerten.',
    sections: [
      {
        title: 'Marktpotenzial vs. Marktvolumen & Eintrittsbarrieren',
        blocks: [
          {
            type: 'compare',
            leftTitle: 'Marktpotenzial (theoretisches Maximum)',
            leftItems: [
              'Maximal mögliche, kaufkraftgestützte Aufnahmefähigkeit eines Marktes (100 % Marktsättigung)',
              'Schätzgröße für die theoretisch erreichbare Marktgröße',
            ],
            rightTitle: 'Marktvolumen (tatsächliche Realität)',
            rightItems: [
              'Tatsächlich realisierte Absatz- bzw. Umsatzmenge aller Anbieter in einem Zeitraum',
              'Steuert Produktentwicklung, Markterschließung, Investitionen & Marketingbudgets',
            ],
          },
          {
            type: 'text',
            text: 'Um Markteintrittsbarrieren (z. B. Kapitalbedarf, Patente, Kundenbindung etablierter Anbieter) zu überwinden, prüft man vier Kernfaktoren: Marktpotenzial, Standort, Wettbewerbssituation im Zielmarkt und Kundenanforderungen.',
          },
          {
            type: 'cards',
            items: [
              { title: 'Marktdurchdringung', text: 'Bestehendes Produkt im bestehenden Markt stärker absetzen (z. B. mehr Werbung, Rabatte).' },
              { title: 'Marktentwicklung', text: 'Bestehendes Produkt in ein neues Marktsegment oder eine neue Region einführen.' },
              { title: 'Produktentwicklung', text: 'Neues Produkt für den bereits bestehenden Kundenstamm/Markt entwickeln.' },
              { title: 'Diversifikation', text: 'Neues Produkt in völlig neuen Märkten einführen — höchste Chance, höchstes Risiko.' },
            ],
          },
        ],
      },
      {
        title: 'Standortwahl, 1A/1B/1C-Lagen & Online-Standort',
        blocks: [
          {
            type: 'text',
            text: 'Der Standort ist der geographische Ort, an dem Produktionsfaktoren eingesetzt werden. Das Risiko hängt von der Maßnahme ab: Unternehmensgründung (großes Risiko), komplette Verlagerung (mittleres Risiko), Verlagerung von Teilbereichen (geringes Risiko).',
          },
          {
            type: 'table',
            headers: ['Lage', 'Passantenfrequenz', 'Mietniveau', 'Typisches Sortiment & Umfeld'],
            rows: [
              ['1A-Lage (Top-City)', '> 75 % des Spitzenwertes', 'Sehr hohe Einzelmieten', 'Fußgängerzonen; kaufbereite Laufkundschaft; Mode, Schuhe, Bücher, Geschenkartikel, Fast-Food, Reisebüros; internationale Ketten.'],
              ['1B-Lage (Nebenlage)', '50 % – 75 % des Spitzenwertes', 'Deutlich geringere Mieten', 'Zu-/Abläufe der 1A-Lage; täglicher & spezieller Bedarf (Apotheke, Bäcker, Brautmode, Spielwaren), Gastronomie, Dienstleistungen.'],
              ['1C-Lage (Randlage)', '< 50 % des Spitzenwertes', 'Geringste Einzelmieten', 'Ab-/Zuläufe der 1B-Lage; oft Leerstand & Defizite im Straßenbild; einseitiges Sortiment, unregelmäßige Frequenz.'],
            ],
          },
          {
            type: 'callout',
            variant: 'beispiel',
            title: '„Geschäftslagen“ im Internet (Domain & SEO)',
            text: 'Im E-Commerce entspricht die Domain dem physischen Standort: Je klarer und näher der Domainname an Produkt und Unternehmensname liegt — und je weiter oben man in der Onlinesuche (SEO) steht —, desto erfolgreicher die „1A-Lage im Netz“.',
          },
          { type: 'lab', labId: 'lab-standort-ansoff' },
        ],
      },
    ],
  },

  'ch-11': {
    lead: 'Der Marketingmix vereint die vier klassischen Instrumente (4 Ps: Product, Price, Place, Promotion). Alle vier müssen auf Marktbedingungen, Marktforschung und die Gesamtstrategie abgestimmt sein.',
    sections: [
      {
        title: 'Die 4 Ps, Anpassung & Integration',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Product (Produktpolitik)', text: 'Was das Produkt oder die Dienstleistung besonders macht (Qualität, Design, Service, Sortiment).' },
              { title: 'Price (Preispolitik)', text: 'Wie viel das Produkt kostet, Rabatte, Zahlungsbedingungen und Preisstrategie.' },
              { title: 'Place (Distributionspolitik)', text: 'Wo und über welche Absatzwege und Logistik das Produkt verfügbar ist.' },
              { title: 'Promotion (Kommunikationspolitik)', text: 'Wie das Produkt beworben und im Markt bekannt gemacht wird.' },
            ],
          },
          {
            type: 'bullets',
            items: [
              '<strong>Anpassung:</strong> Laufende Ausrichtung an Marktbedingungen (Wettbewerb, Nachfrage) mithilfe regelmäßiger Marktforschung.',
              '<strong>Integration:</strong> Abstimmung aller 4 Ps auf die Gesamtziele des Unternehmens sowie Konsistenz in der Markenbotschaft.',
            ],
          },
        ],
      },
      {
        title: '1. Produktpolitik & Produktlebenszyklus (PLZ)',
        blocks: [
          {
            type: 'text',
            text: 'Die Produktpolitik ist im Produktmanagement angesiedelt und verfolgt Gewinnmaximierung, Wachstum, Marktanteilssteigerung und Imageverbesserung.',
          },
          {
            type: 'bullets',
            items: [
              '<strong>Produktgestaltung (3 Ebenen):</strong> Produktkern (Eigenschaften/Funktionen) → Formales Produkt (Design/Verpackung) → Erweitertes Produkt (Garantie, Montage, Servicegestaltung).',
              '<strong>Sortimentsgestaltung:</strong> Sortimentsbreite (Anzahl verschiedener Produktlinien) und Sortimentstiefe (Anzahl Varianten je Linie).',
              '<strong>5 Maßnahmen im Lebenszyklus:</strong> Produktinnovation (neu), Produktvariation (verbessern), Produktdifferenzierung (zusätzliche Variante), Produktdiversifikation (neues Feld), Produkteliminierung (aus dem Markt nehmen).',
            ],
          },
          {
            type: 'table',
            headers: ['PLZ-Phase', 'Umsatz & Gewinn', 'Charakteristik & Maßnahmen'],
            rows: [
              ['I. Einführung', 'Geringer Umsatz, zunächst Verluste (hohe F&E/Marketingkosten)', 'Neue Innovation wird bekannt gemacht; Fokus auf Kommunikation & Distribution.'],
              ['II. Wachstum', 'Stark steigender Umsatz, Gewinn überschreitet Nullinie', 'Nachfrage wächst rasant, erste Wettbewerber treten ein; Sortiment erweitern.'],
              ['III. Reife', 'Umsatz erreicht Maximum, Gewinnrate beginnt zu sinken', 'Produkt wird zum Massenprodukt; Konkurrenz steigt; Produktvariation & -differenzierung.'],
              ['IV. Sättigung', 'Umsatz stagniert/sinkt leicht, Gewinn fällt deutlich', 'Markt gesättigt, Produktion nimmt teils ab; Preiskampf oder Relaunch.'],
              ['V. Degeneration (Rückgang)', 'Umsatz & Gewinn sinken stark bis Verlust', 'Nachfolgeprodukte verdrängen das Produkt; Vorbereitung der Produkteliminierung.'],
            ],
          },
          { type: 'lab', labId: 'lab-plz' },
        ],
      },
      {
        title: '2. Preis-, 3. Kommunikations- & 4. Distributionspolitik',
        blocks: [
          {
            type: 'compare',
            leftTitle: 'Preispolitik (3 Orientierungen · 4 Arten · 3 Strategien)',
            leftItems: [
              '<strong>Orientierung:</strong> Kosten, Konkurrenz, Konsumenten.',
              '<strong>4 Arten:</strong> Kostenorientiert (Preisuntergrenze), Marktorientiert (Konkurrenz + Konsument), Konkurrenzorientiert, Nachfrageorientiert (Preiselastizität).',
              '<strong>3 Strategien:</strong> Festpreisstrategie (fixer Preis), Preiswettbewerbsstrategie (dynamische Anpassung), Preisabfolgestrategie (planmäßige Änderung, z. B. Skimming/Penetration).',
            ],
            rightTitle: 'Kommunikations- & Distributionspolitik',
            rightItems: [
              '<strong>Kommunikation:</strong> Klassische Werbung, Direktmarketing, Verkaufsförderung, Sponsoring; ökonomische & außerökonomische Ziele via Zielgruppenanalyse.',
              '<strong>Distribution – Aufgaben:</strong> Absatzweg (direkt vs. indirekt), Absatzorgane (betriebseigen, -fremd, -gebunden), Absatzlogistik (Transport, Lager, Auftragsabwicklung).',
              '<strong>Distributions-Zieldreieck:</strong> Spannung zwischen Kostenminimierung, großer Marktpräsenz und hoher Einflussnahme.',
            ],
          },
        ],
      },
    ],
  },
};
