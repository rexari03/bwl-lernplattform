export const CHAPTERS_4 = {
  'ch-12': {
    lead: 'Bilanz und Gewinn- und Verlustrechnung (GuV) bilden gemeinsam das Herzstück des Jahresabschlusses nach HGB. Abschreibungen erfassen dabei den planmäßigen oder außerplanmäßigen Wertverlust von Anlagegütern.',
    sections: [
      {
        title: 'Die Bilanz: Aktiva vs. Passiva',
        blocks: [
          {
            type: 'text',
            text: 'Die Bilanz ist eine stichtagsbezogene Gegenüberstellung von Vermögenswerten (Mittelverwendung) und Kapital/Schulden (Mittelherkunft). Beide Seiten müssen am Bilanzstichtag exakt dieselbe Bilanzsumme aufweisen.',
          },
          {
            type: 'compare',
            leftTitle: 'Aktiva (Linke Seite: Mittelverwendung)',
            leftItems: [
              '<strong>Anlagevermögen:</strong> Langfristig im Betrieb (Grundstücke, Gebäude, Maschinen, Fuhrpark, Patente)',
              '<strong>Umlaufvermögen:</strong> Kurzfristig gebunden (Vorräte/Waren, Forderungen, Kasse, Bankguthaben)',
            ],
            rightTitle: 'Passiva (Rechte Seite: Mittelherkunft)',
            rightItems: [
              '<strong>Eigenkapital:</strong> Gezeichnetes Kapital, Rücklagen, Jahresüberschuss (gehört den Eigentümern)',
              '<strong>Fremdkapital:</strong> Rückstellungen & Verbindlichkeiten (Bankkredite, Lieferantenschulden)',
            ],
          },
          {
            type: 'callout',
            variant: 'falle',
            title: 'Prüfungsfalle aus Vorlesungsnotizen korrigiert!',
            text: 'Merke dir felsenfest: Aktiva (links) = Anlage- & Umlaufvermögen! Passiva (rechts) = Eigen- & Fremdkapital! In manchen fehlerhaften Mitschriften sind beide Spaltenüberschriften vertauscht — in der Klausur kostet dieser Dreher sofort Punkte.',
          },
          { type: 'lab', labId: 'lab-bilanz' },
        ],
      },
      {
        title: 'Gewinn- und Verlustrechnung (GuV)',
        blocks: [
          {
            type: 'text',
            text: 'Während die Bilanz eine Stichtagsaufnahme ist, zeigt die GuV das wirtschaftliche Ergebnis eines Zeitraums (i. d. R. Geschäftsjahr): Erträge minus Aufwendungen = Jahresüberschuss (Gewinn) oder Jahresfehlbetrag (Verlust), der sich anschließend im Eigenkapital der Bilanz wiederfindet.',
          },
          {
            type: 'compare',
            leftTitle: 'Gesamtkostenverfahren (GKV)',
            leftItems: [
              'Stellt Umsatzerlöse, Bestandsveränderungen und aktivierte Eigenleistungen den gesamten Aufwendungen der Periode gegenüber.',
              'Gliederung nach Aufwandsarten (Material, Personal, AfA).',
            ],
            rightTitle: 'Umsatzkostenverfahren (UKV)',
            rightItems: [
              'Stellt lediglich die Umsatzerlöse den Herstellungskosten der tatsächlich verkauften Produkte gegenüber.',
              'Gliederung nach Funktionsbereichen (Produktion, Vertrieb, Verwaltung).',
            ],
          },
          {
            type: 'callout',
            variant: 'merksatz',
            title: 'Darstellungsformen',
            text: 'Beide Verfahren (GKV und UKV) führen zum exakt gleichen Jahresergebnis! Dargestellt wird die GuV in Kontoform (T-Konto) oder Staffelform (für Kapitalgesellschaften nach HGB vorgeschrieben).',
          },
        ],
      },
      {
        title: 'Abschreibungen (AfA) & GWG',
        blocks: [
          {
            type: 'text',
            text: 'Abschreibungen erfassen den Wertverlust von Vermögensgegenständen über ihre Nutzungsdauer und mindern als Aufwand den Gewinn in der GuV (geregelt im HGB/EStG).',
          },
          {
            type: 'table',
            headers: ['Verfahren', 'Funktionsweise', 'Anwendung'],
            rows: [
              ['Linear (planmäßig)', 'Jedes Jahr der gleiche Abschreibungsbetrag: Anschaffungskosten / Nutzungsdauer.', 'Standardverfahren bei abnutzbarem Anlagevermögen (z. B. Maschinen).'],
              ['Degressiv', 'Abschreibungsbetrag sinkt jährlich (fester Prozentsatz vom Restbuchwert oder fallender Betrag).', 'Bei starkem anfänglichem Wertverlust (z. B. IT, Fahrzeuge).'],
              ['Leistungsabschreibung', 'Richtet sich nach tatsächlicher Nutzung (z. B. gefahrene km oder Maschinenstunden).', 'Wenn Verschleiß stark von Auslastung abhängt; Beträge schwanken jährlich.'],
              ['Progressiv', 'Gegenstück zur degressiven AfA: Betrag steigt jährlich an.', 'Selten; z. B. bei erst langsam voll ausgelasteten Anlagen.'],
              ['Außerplanmäßig', 'Sofortige Sonderabschreibung nach strengem Niederstwertprinzip bei unerwarteter Wertminderung.', 'Einzige zulässige AfA-Art bei nicht abnutzbarem Anlagevermögen (z. B. Grundstücke).'],
            ],
          },
          {
            type: 'callout',
            variant: 'beispiel',
            title: 'Geringwertige Wirtschaftsgüter (GWG)',
            text: 'Geringwertige Güter unter 1.000 € (genauer: bis 800 € netto Sofortabschreibung bzw. 250–1.000 € Sammelposten über 5 Jahre) können direkt im Anschaffungsjahr als Aufwand oder gemeinsam über einen Sammelposten abgeschrieben werden.',
          },
          { type: 'lab', labId: 'lab-afa' },
        ],
      },
    ],
  },

  'ch-13': {
    lead: 'Die Kosten- und Leistungsrechnung (KLR) ist das interne Rechnungswesen. In drei aufeinanderfolgenden Stufen beantwortet sie: Welche Kosten sind angefallen, wo sind sie entstanden und welches Produkt trägt sie?',
    sections: [
      {
        title: 'Die drei Stufen der KLR',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: '1. Kostenartenrechnung („Welche Kosten sind angefallen?“)', text: 'Gliedert alle Kosten in Kategorien wie Material-, Personal-, Produktions- oder Energiekosten und trennt strikt zwischen Einzelkosten und Gemeinkosten.' },
              { title: '2. Kostenstellenrechnung („Wo sind die Gemeinkosten angefallen?“)', text: 'Ordnet die nicht direkt zurechenbaren Gemeinkosten (z. B. Strom, Miete, Verwaltung) den verursachenden Unternehmensbereichen (Kostenstellen) zu.' },
              { title: '3. Kostenträgerrechnung („Wofür sind die Kosten angefallen?“)', text: 'Ermittelt die Selbstkosten pro Produkt, Dienstleistung oder Auftrag (Stückkalkulation), um Verkaufspreise zu kalkulieren.' },
            ],
          },
          {
            type: 'compare',
            leftTitle: 'Einzelkosten (direkt zurechenbar)',
            leftItems: [
              'Lassen sich explizit einem einzelnen Produkt, einer Dienstleistung oder einem Projekt zuordnen',
              'Beispiele: Fertigungsmaterial (Holz für einen Tisch), Fertigungslöhne pro Stück',
            ],
            rightTitle: 'Gemeinkosten (indirekt / geteilt)',
            rightItems: [
              'Fallen für mehrere Produkte oder das gesamte Unternehmen gemeinsam an',
              'Beispiele: Energiekosten, Hallenmiete, Gehalt der Geschäftsführung — müssen über Kostenstellen verteilt werden',
            ],
          },
          { type: 'lab', labId: 'lab-klr' },
        ],
      },
    ],
  },

  'ch-14': {
    lead: 'Controlling liefert der Unternehmensführung datenbasierte Planung, Steuerung und Überwachung. Zentrale Kennzahlen wie Cash Flow, Break-even-Point, Rentabilität und Unternehmenswert machen Erfolg messbar.',
    sections: [
      {
        title: 'Controlling: Aufgaben & Ebenen',
        blocks: [
          {
            type: 'text',
            text: 'Controlling ist ein funktionsübergreifender Teilbereich des Führungssystems, der Daten aus dem Rechnungswesen und weiteren Quellen nutzt. Die drei Hauptbereiche lauten Planung (Ziele, Budgets, Strategien), Steuerung (effiziente/effektive Umsetzung) und Überwachung (frühzeitiges Erkennen von Risiken und Abweichungen) — oft ergänzt um Ressourcen- und Risikomanagement.',
          },
          {
            type: 'compare',
            leftTitle: 'Strategisches Controlling',
            leftItems: [
              'Langfristiger Horizont',
              'Ziele: nachhaltiges Wachstum, Wettbewerbsfähigkeit und langfristige Unternehmenssicherung',
            ],
            rightTitle: 'Operatives Controlling',
            rightItems: [
              'Kurz- bis mittelfristiger Horizont',
              'Ziele: operative Budget-, Liquiditäts-, Kosten- und Gewinnsteuerung im Tagesgeschäft',
            ],
          },
          {
            type: 'callout',
            variant: 'falle',
            title: 'Prüfungsfalle!',
            text: 'Operatives Controlling steuert kurzfristige und operative (nicht strategische!) Ziele. Strategische Ziele gehören ins strategische Controlling.',
          },
        ],
      },
      {
        title: 'Cash Flow, Break-even-Point & Rentabilität',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Cash Flow', text: 'Geldzufluss minus Geldabfluss in einer Periode. Ein positiver Cash Flow zeigt finanzielle Stabilität und Liquidität.' },
              { title: 'Break-even-Point (Gewinnschwelle)', text: 'Der Punkt, an dem Gesamteinnahmen = Gesamtkosten sind (Gewinn = 0). Darüber entsteht Gewinn, darunter Verlust.' },
              { title: 'Rentabilität', text: 'Misst den Gewinn im Verhältnis zum eingesetzten Kapital oder Umsatz: Eigenkapital-, Gesamtkapital- und Umsatzrentabilität.' },
            ],
          },
          {
            type: 'callout',
            variant: 'formel',
            title: 'Zentrale Kennzahlenformeln',
            text: 'BEP (Menge) = Fixkosten / (Preis − variable Stückkosten)  |  EKR = (Gewinn / Eigenkapital) × 100 %  |  GKR = ((Gewinn + FK-Zinsen) / Gesamtkapital) × 100 %  |  Umsatzrentabilität = (Gewinn / Umsatz) × 100 %',
          },
          { type: 'lab', labId: 'lab-bep' },
        ],
      },
      {
        title: 'Unternehmensbewertung',
        blocks: [
          {
            type: 'text',
            text: 'Bei Börsengang, Verkauf, Fusion oder Erbschaft muss ein fairer Marktwert ermittelt werden. Dafür gibt es vier zentrale Bewertungsverfahren:',
          },
          {
            type: 'table',
            headers: ['Verfahren', 'Bewertungsfokus'],
            rows: [
              ['Substanzwertverfahren', 'Betrachtet materielle Vermögenswerte (Maschinen, Gebäude, Vorräte) abzüglich der Verbindlichkeiten — zeigt den physischen Wiederbeschaffungswert.'],
              ['Ertragswertverfahren', 'Prognostiziert zukünftige Erträge/Gewinne mithilfe von Kennzahlen und diskontiert sie auf heute — Fokus auf künftiger Ertragskraft.'],
              ['Discounted-Cash-Flow (DCF)', 'Zinst erwartete zukünftige Cash Flows auf den heutigen Barwert ab (internationaler Standard).'],
              ['Marktwertverfahren (Multiples)', 'Leitet den Wert aus Börsenkursen oder realisierten Kaufpreisen vergleichbarer Unternehmen ab.'],
            ],
          },
        ],
      },
    ],
  },

  'ch-15': {
    lead: 'Von der Gründung über die Produktentwicklung bis zur Expansion brauchen Unternehmen Kapital — und eine saubere Budgetierung als „Geld-Regierung“ für Liquidität, Investitionen und Risiken.',
    sections: [
      {
        title: 'Finanzierungsquellen im Systemüberblick',
        blocks: [
          {
            type: 'text',
            text: 'Finanzierung lässt sich nach der Rechtsstellung der Kapitalgeber (Eigen- vs. Fremdfinanzierung) sowie nach der Mittelherkunft (Innen- vs. Außenfinanzierung) gliedern:',
          },
          {
            type: 'table',
            headers: ['Finanzierungsart', 'Merkmale & Wirkung'],
            rows: [
              ['Eigenfinanzierung (Eigenkapital)', 'Geld von Eigentümern, Gesellschaftern oder Aktionären. Langfristig verfügbar, keine Rückzahlungspflicht, Mitspracherecht, Beteiligung an Gewinn & Verlust.'],
              ['Fremdfinanzierung (Fremdkapital)', 'Kredite/Darlehen von Banken oder externen Gebern. Zeitlich befristet, Rückzahlung inkl. Zinsen, kein Mitspracherecht und keine Gewinnbeteiligung.'],
              ['Innenfinanzierung', 'Mittel stammen aus dem Unternehmen selbst (einbehaltene Gewinne, Abschreibungsgegenwerte) — einfachste und unabhängigste Quelle.'],
              ['Außenfinanzierung', 'Mittel fließen von außen zu: Gesellschaftereinlagen, Bankkredite, Anleihen oder Factoring (Verkauf offener Forderungen an einen Dritten/Faktor gegen sofortige Liquidität).'],
            ],
          },
          {
            type: 'cards',
            items: [
              { title: 'Venture Capital (Wagniskapital)', text: 'Zeitlich begrenzte Eigenkapitalbeteiligung an jungen, innovativen (nicht börsennotierten) Start-ups mit Fokus auf hohem ROI.' },
              { title: 'KfW-Fördermittel', text: 'Kreditanstalt für Wiederaufbau (gegr. 18.11.1948, drittgrößte Bank DE). Fördert Gründung, Innovation, Umwelt/Energie; z. B. KfW-Unternehmerkredit & Gründerkredit-Startgeld (≥ 125.000 € bis 5 Jahre nach Gründung).' },
              { title: 'Crowdfunding (4 Formen)', text: '1. Donation-based (Spende) · 2. Reward-based (Spende + Dankeschön/Produkt) · 3. Crowdlending (Kredit mit Rückzahlung) · 4. Crowdinvesting (Beteiligung mit Gewinnanteil).' },
            ],
          },
          { type: 'lab', labId: 'lab-finanzierung' },
        ],
      },
      {
        title: 'Budgetierung: Die „Geld-Regierung“ des Betriebs',
        blocks: [
          {
            type: 'bullets',
            items: [
              '<strong>Einnahmen- und Ausgabenplanung:</strong> Realistische Planung, wie viel Geld hereinkommt und wofür es ausgegeben wird.',
              '<strong>Liquiditätsmanagement:</strong> Sichert jederzeit ausreichende Zahlungsmittel zur Begleichung laufender Kosten.',
              '<strong>Investitionsplanung:</strong> Plant langfristige Ausgaben für Maschinen, Projekte und Unternehmenswachstum.',
              '<strong>Risikomanagement:</strong> Entwickelt Strategien zur Risikominimierung für dauerhafte finanzielle Stabilität.',
            ],
          },
        ],
      },
    ],
  },

  'ch-16': {
    lead: 'Steuern sind gesetzlich vorgeschriebene Geldleistungen ohne konkrete Gegenleistung. In Deutschland regelt die Abgabenordnung das Besteuerungsverfahren über fast 40 verschiedene Steuerarten.',
    sections: [
      {
        title: 'Steuersystem, Einkommensteuer & Umsatzsteuer',
        blocks: [
          {
            type: 'text',
            text: 'Steuern werden von Bund, Ländern oder Gemeinden zur Finanzierung öffentlicher Aufgaben erhoben. Man unterscheidet direkte vs. indirekte Steuern sowie Personen- vs. Sachsteuern.',
          },
          {
            type: 'compare',
            leftTitle: 'Einkommensteuer (direkte Steuer)',
            leftItems: [
              'Geregelt im Einkommensteuergesetz (EStG); Erhebungsformen sind u. a. Lohnsteuer und (für Kapitalgesellschaften) Körperschaftsteuer.',
              'Bemessungsgrundlage: Zu versteuerndes Einkommen = Summe aller Einkünfte (Lohn, Miete etc.) minus gesetzlich zulässiger Aufwendungen (z. B. Kinderbetreuungs-, Krankheitskosten).',
              'Steuerschuldner und Steuerträger sind identisch.',
            ],
            rightTitle: 'Umsatzsteuer / MwSt (indirekte Verbrauchssteuer)',
            rightItems: [
              'Wird auf verkaufte Produkte/Dienstleistungen erhoben, ist im Endpreis enthalten und wird vom Unternehmen ans Finanzamt abgeführt (wirtschaftlich trägt sie der Endverbraucher).',
              '<strong>Regelsteuersatz: 19 %</strong> (Standard für die meisten Waren & Leistungen).',
              '<strong>Ermäßigter Steuersatz: 7 %</strong> (z. B. Grundnahrungsmittel, Bücher, Bahntickets im Nahverkehr).',
              '<strong>Befreiung:</strong> Kleinunternehmen (Kleinunternehmerregelung) sowie bestimmte Leistungen (z. B. medizinische/schulische Leistungen).',
            ],
          },
          { type: 'lab', labId: 'lab-ust' },
        ],
      },
    ],
  },
};
