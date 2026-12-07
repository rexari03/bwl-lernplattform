export const QUIZ_QUESTIONS = [
  // ch-01
  {
    id: 'q-01-1', moduleId: 'mod-1', chapterId: 'ch-01',
    question: 'Welche Aussage beschreibt das Maximumprinzip korrekt?',
    options: [
      'Mit minimalem Input einen maximalen Output erzielen.',
      'Mit einem fest vorgegebenen Input einen maximal möglichen Output erzielen.',
      'Einen fest vorgegebenen Output mit minimalem Input erreichen.',
      'Ressourcen vollständig ohne Planung verbrauchen.',
    ],
    correctIndex: 1,
    explanation: 'Beim Maximumprinzip ist der Input (Budget, Zeit, Material) fest vorgegeben und der Output soll maximiert werden.',
  },
  {
    id: 'q-01-2', moduleId: 'mod-1', chapterId: 'ch-01',
    question: 'Ein Unternehmen will genau 500 Stück produzieren und sucht dafür das günstigste Materialangebot. Welches Prinzip liegt vor?',
    options: ['Maximumprinzip', 'Minimumprinzip', 'Niederstwertprinzip', 'Diversifikationsprinzip'],
    correctIndex: 1,
    explanation: 'Der Output (500 Stück) steht fest; der Einsatz (Kosten/Input) wird minimiert → Minimumprinzip.',
  },
  {
    id: 'q-01-3', moduleId: 'mod-1', chapterId: 'ch-01',
    question: 'Welche drei klassischen Produktionsfaktoren nennt die BWL als Grundlage für den Umgang mit Ressourcenknappheit?',
    options: ['Umsatz, Gewinn, Marktanteil', 'Arbeit, Kapital, Boden', 'Bilanz, GuV, Cash Flow', 'Produkt, Preis, Werbung'],
    correctIndex: 1,
    explanation: 'Die drei klassischen Produktionsfaktoren lauten Arbeit, Kapital und Boden.',
  },

  // ch-02
  {
    id: 'q-02-1', moduleId: 'mod-1', chapterId: 'ch-02',
    question: 'Welcher Wirtschaftssektor erwirtschaftet in Deutschland heute rund 70 % der Bruttowertschöpfung und beschäftigt ~74,5 % der Erwerbstätigen?',
    options: ['Primärer Sektor', 'Sekundärer Sektor', 'Tertiärer Sektor', 'Quartärer Sektor'],
    correctIndex: 2,
    explanation: 'Der tertiäre Sektor (Dienstleistungen) macht heute ~74,5 % der Erwerbstätigen und ~70 % der Bruttowertschöpfung aus.',
  },
  {
    id: 'q-02-2', moduleId: 'mod-1', chapterId: 'ch-02',
    question: 'Welcher Sektor gilt als „Informationssektor“ (z. B. Forschung, Entwicklung, Banken) mit fehlenden starren Grenzen und hohem Fachwissen?',
    options: ['Primärsektor', 'Sekundärsektor', 'Tertiärsektor', 'Quartärsektor'],
    correctIndex: 3,
    explanation: 'Der quartäre Sektor umfasst wissens- und informationsintensive Bereiche wie Forschung, Entwicklung und Banken.',
  },
  {
    id: 'q-02-3', moduleId: 'mod-1', chapterId: 'ch-02',
    question: 'Wie verlief der historische Strukturwandel in Deutschland zwischen 1950 und 2019?',
    options: [
      'Primärer Sektor wuchs stark, tertiärer Sektor schrumpfte.',
      'Primärer und sekundärer Sektor schrumpften langfristig, während der tertiäre Sektor stark wuchs.',
      'Alle drei Sektoren blieben prozentual konstant.',
      'Der sekundäre Sektor erreichte 2019 seinen historischen Höchststand.',
    ],
    correctIndex: 1,
    explanation: 'Von 1950 bis 2019 sank der Primärsektor (24,6 % → 1,3 %), der Sekundärsektor erreichte 1965 seinen Peak (49,2 %) und sank bis 2019 auf 24,1 %, während der Tertiärsektor auf 74,5 % stieg.',
  },

  // ch-03
  {
    id: 'q-03-1', moduleId: 'mod-1', chapterId: 'ch-03',
    question: 'Bei welcher Rechtsform haften die Komplementäre unbeschränkt und die Kommanditisten nur bis zur Höhe ihrer Einlage?',
    options: ['OHG', 'GbR', 'KG', 'GmbH'],
    correctIndex: 2,
    explanation: 'Die Kommanditgesellschaft (KG) unterscheidet zwischen voll haftenden Komplementären und beschränkt haftenden Kommanditisten.',
  },
  {
    id: 'q-03-2', moduleId: 'mod-1', chapterId: 'ch-03',
    question: 'Wie hoch ist das gesetzliche Mindeststammkapital einer GmbH (und wie viel muss mindestens bei Gründung eingezahlt werden)?',
    options: ['1 € (voll einzuzahlen)', '25.000 € (Mindesteinzahlung 12.500 €)', '50.000 € (Mindesteinzahlung 25.000 €)', 'Keine Mindesteinlage'],
    correctIndex: 1,
    explanation: 'Die GmbH benötigt 25.000 € Stammkapital, wovon bei Gründung mindestens 12.500 € eingezahlt sein müssen.',
  },
  {
    id: 'q-03-3', moduleId: 'mod-1', chapterId: 'ch-03',
    question: 'Welche Aussage zu gemeinnützigen Gesellschaften (z. B. gGmbH) trifft zu?',
    options: [
      'Sie haften immer unbeschränkt mit Privatvermögen.',
      'Sie dürfen keine Mitarbeiter beschäftigen.',
      'Sie sind von bestimmten Steuern befreit.',
      'Sie schütten alle Gewinne als Dividende aus.',
    ],
    correctIndex: 2,
    explanation: 'Gemeinnützige Gesellschaften verfolgen anerkannte gemeinnützige Zwecke und sind daher von bestimmten Steuern (z. B. KSt/GewSt) befreit.',
  },
  {
    id: 'q-03-4', moduleId: 'mod-1', chapterId: 'ch-03',
    question: 'Ab welchem Jahresumsatz (bzw. bei kaufmännischem Geschäftsbetrieb) wird beim Einzelunternehmen eine HR-Eintragung und kaufmännische Buchführung relevant?',
    options: ['25.000 €', '100.000 €', '250.000 €', '5.000.000 €'],
    correctIndex: 2,
    explanation: 'Im Skript wird als Schwellenwert für das Einzelunternehmen ein Jahresumsatz von 250.000 € für Handelsregistereintragung und kaufmännische Betriebsführung genannt.',
  },

  // ch-04
  {
    id: 'q-04-1', moduleId: 'mod-1', chapterId: 'ch-04',
    question: 'Wie viele Mitarbeiter und welchen Jahresumsatz hat ein mittelständisches (mittleres) Unternehmen nach der Definition?',
    options: ['< 10 Mitarbeiter / bis 2 Mio. €', '10–49 Mitarbeiter / bis 10 Mio. €', '50–249 Mitarbeiter / 10–50 Mio. €', '> 250 Mitarbeiter / > 50 Mio. €'],
    correctIndex: 2,
    explanation: 'Mittlere Unternehmen beschäftigen 50 bis 249 Mitarbeiter und erzielen zwischen 10 Mio. € und 50 Mio. € Jahresumsatz.',
  },
  {
    id: 'q-04-2', moduleId: 'mod-1', chapterId: 'ch-04',
    question: 'Wie hoch ist in Deutschland der Anteil der Großunternehmen an allen Unternehmen vs. an allen Beschäftigten?',
    options: ['~85 % Unternehmen / ~20 % Beschäftigte', '< 1 % Unternehmen / ~45 % Beschäftigte', '~10 % Unternehmen / ~20 % Beschäftigte', '~50 % Unternehmen / ~50 % Beschäftigte'],
    correctIndex: 1,
    explanation: 'Obwohl Großunternehmen weniger als 1 % aller Unternehmen ausmachen, stellen sie rund 45 % der Arbeitsplätze.',
  },
  {
    id: 'q-04-3', moduleId: 'mod-1', chapterId: 'ch-04',
    question: 'Welche weiteren Kennzahlen können je nach Branche neben Mitarbeiterzahl und Umsatz zur Größeneinteilung dienen?',
    options: ['Nur der Markenname', 'Gewinn, Bilanzsumme, Betriebsstätten und Eigenkapital', 'Ausschließlich die Zahl der Kunden', 'Nur die Rechtsform'],
    correctIndex: 1,
    explanation: 'Branchenspezifisch können auch Gewinn, Bilanzsumme, Anzahl der Betriebsstätten und Eigenkapital herangezogen werden.',
  },

  // ch-05
  {
    id: 'q-05-1', moduleId: 'mod-2', chapterId: 'ch-05',
    question: 'Was ist ein typisches Beispiel für die Unterscheidung von Formalziel und Sachziel?',
    options: [
      'Formalziel: längere Öffnungszeiten; Sachziel: Gewinn maximieren.',
      'Formalziel: Gewinn maximieren; Sachziel: längere Öffnungszeiten zur Kundengewinnung.',
      'Beide Begriffe bedeuten exakt dasselbe.',
      'Sachziele stehen hierarchisch über den Formalzielen.',
    ],
    correctIndex: 1,
    explanation: 'Formalziele sind übergeordnete wirtschaftliche Ziele (Gewinn maximieren). Sachziele beschreiben die konkrete Maßnahme/Leistungserbringung (längere Öffnungszeiten).',
  },
  {
    id: 'q-05-2', moduleId: 'mod-2', chapterId: 'ch-05',
    question: 'Wofür steht das „A“ in der SMART-Zielformel?',
    options: ['Automatisch', 'Achievable (Erreichbar/Akzeptiert)', 'Abstrakt', 'Alternativ'],
    correctIndex: 1,
    explanation: 'SMART steht für Specific, Measurable, Achievable, Relevant, Timeframe.',
  },
  {
    id: 'q-05-3', moduleId: 'mod-2', chapterId: 'ch-05',
    question: 'Welcher Zeithorizont beschreibt typischerweise eine Unternehmensvision?',
    options: ['1–3 Monate', '1 Jahr', '10–25 Jahre', 'Nur das laufende Quartal'],
    correctIndex: 2,
    explanation: 'Eine Vision beschreibt den idealen Unternehmenszustand in ferner Zukunft (ca. 10 bis 25 Jahre) — visionär, aber realistisch.',
  },

  // ch-06
  {
    id: 'q-06-1', moduleId: 'mod-2', chapterId: 'ch-06',
    question: 'Was kennzeichnet den Stakeholder-Ansatz im Vergleich zum Shareholder-Ansatz?',
    options: [
      'Er priorisiert ausschließlich kurzfristige Aktienkurse.',
      'Er strebt eine ausgeglichene Zufriedenheit aller Anspruchsgruppen inklusive sozialer & ökologischer Verantwortung an.',
      'Er schließt Mitarbeiter und Kunden von Entscheidungen aus.',
      'Er gilt nur für Einzelunternehmen.',
    ],
    correctIndex: 1,
    explanation: 'Der Stakeholder-Ansatz berücksichtigt alle Interessengruppen (Mitarbeiter, Kunden, Lieferanten, Umwelt etc.) und zielt auf langfristigen Erfolg.',
  },
  {
    id: 'q-06-2', moduleId: 'mod-2', chapterId: 'ch-06',
    question: 'Welches Recht unterscheidet Stammaktionäre typischerweise von Vorzugsaktionären?',
    options: [
      'Stammaktionäre erhalten nie Dividende.',
      'Stammaktionäre haben Stimmrecht in der Hauptversammlung; Vorzugsaktionäre verzichten meist zugunsten höherer Dividende darauf.',
      'Vorzugsaktionäre haften mit ihrem Privatvermögen.',
      'Es gibt keinen rechtlichen Unterschied.',
    ],
    correctIndex: 1,
    explanation: 'Stammaktien beinhalten das Stimmrecht; Vorzugsaktien tauschen dieses meist gegen einen Dividenden-Vorzug ein.',
  },
  {
    id: 'q-06-3', moduleId: 'mod-2', chapterId: 'ch-06',
    question: 'Was bedeutet „Shareholder Value“?',
    options: [
      'Die Gesamtzahl der Mitarbeiter im Unternehmen.',
      'Der Marktwert des Eigenkapitals eines börsennotierten Unternehmens (Aktionärswert).',
      'Der gesetzliche Mindesturlaub.',
      'Die Summe der Verbindlichkeiten.',
    ],
    correctIndex: 1,
    explanation: 'Der Shareholder Value ist der Marktwert des Eigenkapitals, der den Anteilseignern zusteht.',
  },

  // ch-07
  {
    id: 'q-07-1', moduleId: 'mod-2', chapterId: 'ch-07',
    question: 'In welcher Reihenfolge verlaufen die 3 Phasen des Change-Modells nach Kurt Lewin?',
    options: ['Change → Unfreeze → Refreeze', 'Unfreeze → Change → Refreeze', 'Refreeze → Change → Unfreeze', 'Plan → Do → Check'],
    correctIndex: 1,
    explanation: 'Zuerst wird aufgetaut (Unfreeze), dann verändert (Change) und schließlich stabilisiert (Refreeze).',
  },
  {
    id: 'q-07-2', moduleId: 'mod-2', chapterId: 'ch-07',
    question: 'Welches Hauptproblem entsteht häufig bei einer reinen Top-Down-Strategie in der Organisationsentwicklung?',
    options: [
      'Die Führungskräfte haben keine Entscheidungsmacht.',
      'Mitarbeiter entwickeln Widerstand, weil sie nicht einbezogen wurden, und Veränderungen können versanden.',
      'Veränderungen dauern in der Planung zu lange.',
      'Es entstehen automatisch zu viele neue Produkte.',
    ],
    correctIndex: 1,
    explanation: 'Wenn Pläne nur von oben durchgedrückt werden, entsteht oft Widerstand an der Basis.',
  },
  {
    id: 'q-07-3', moduleId: 'mod-2', chapterId: 'ch-07',
    question: 'Welche Phase schließt den 5-stufigen Prozess der Organisationsentwicklung ab?',
    options: ['Vorbereitung', 'Kommunikation', 'Umsetzung', 'Abschluss (Integration in die Unternehmenskultur)'],
    correctIndex: 3,
    explanation: 'Nach Vorbereitung, Kommunikation, Umsetzung und Überwachung erfolgt im Abschluss die Integration in die Unternehmenskultur.',
  },

  // ch-08
  {
    id: 'q-08-1', moduleId: 'mod-2', chapterId: 'ch-08',
    question: 'Welche Aufbauorganisation ist dadurch gekennzeichnet, dass Mitarbeitende zwei Vorgesetzte (z. B. funktional und projektbezogen) haben?',
    options: ['Funktionale Organisation', 'Spartenorganisation', 'Matrixorganisation', 'Einzelunternehmen'],
    correctIndex: 2,
    explanation: 'Die Matrixorganisation kombiniert zwei Gliederungsprinzipien und führt zu zwei Vorgesetzten (Mehrliniensystem).',
  },
  {
    id: 'q-08-2', moduleId: 'mod-2', chapterId: 'ch-08',
    question: 'Was beschreibt die Ablauforganisation?',
    options: [
      'Nur die Rechtsform eines Unternehmens.',
      'Den raum-zeitlichen Aspekt: Wann, wo, womit und in welcher Abfolge Aufgaben erledigt werden.',
      'Ausschließlich die Bilanzaufstellung am Jahresende.',
      'Die Höhe der Körperschaftsteuer.',
    ],
    correctIndex: 1,
    explanation: 'Die Ablauforganisation optimiert Arbeitsabläufe hinsichtlich Funktion, Zeit und Raum zur Steigerung der Effizienz und Kostenreduktion.',
  },
  {
    id: 'q-08-3', moduleId: 'mod-2', chapterId: 'ch-08',
    question: 'Was zeichnet die Spartenorganisation (Divisionalisierung) aus?',
    options: [
      'Alle Entscheidungen trifft nur eine einzige Abteilung.',
      'Das Unternehmen wird in Sparten (z. B. nach Produkten/Regionen) geteilt, die selbst für ihre Gewinne verantwortlich sind.',
      'Es gibt keinerlei Hierarchie.',
      'Sie existiert nur in Kleinstunternehmen.',
    ],
    correctIndex: 1,
    explanation: 'In der Spartenorganisation sind die einzelnen Geschäftsbereiche eigenverantwortlich für ihren Gewinn.',
  },

  // ch-09
  {
    id: 'q-09-1', moduleId: 'mod-3', chapterId: 'ch-09',
    question: 'Welche Marktform liegt vor, wenn wenige große Anbieter auf viele Nachfrager treffen (z. B. Automobil- oder Mineralölindustrie)?',
    options: ['Polypol', 'Oligopol', 'Monopol', 'Monopson'],
    correctIndex: 1,
    explanation: 'Wenige große Anbieter und viele Nachfrager bilden ein Oligopol — typisch sind Reaktionszwang und die Gefahr von Preisabsprachen.',
  },
  {
    id: 'q-09-2', moduleId: 'mod-3', chapterId: 'ch-09',
    question: 'Was unterscheidet ein illegales Kartell von einem legalen Kartell?',
    options: [
      'Illegale Kartelle sind Absprachen (z. B. Preisabsprachen) für eigenen wirtschaftlichen Profit; legale Kartelle dienen zulässigen Standards/Allgemeinwohl.',
      'Legale Kartelle gibt es nur im Monopol.',
      'Illegale Kartelle werden staatlich subventioniert.',
      'Es gibt keinen Unterschied; alle Kooperationen sind illegal.',
    ],
    correctIndex: 0,
    explanation: 'Preis- oder Gebietsabsprachen zu Lasten der Kunden sind verbotene Kartelle; normierende oder gesetzlich freigestellte Kooperationen können legal sein.',
  },
  {
    id: 'q-09-3', moduleId: 'mod-3', chapterId: 'ch-09',
    question: 'Welcher Nachteil ist typisch für ein Monopol?',
    options: [
      'Extremer Preisdruck durch Dutzende Konkurrenten.',
      'Fehlender Wettbewerb, geringe Auswahl für Kunden und fehlende Preisstabilität durch Marktmacht.',
      'Zu geringe Profite für den Anbieter.',
      'Unmöglichkeit von Skaleneffekten.',
    ],
    correctIndex: 1,
    explanation: 'Im Monopol fehlt der Wettbewerbsdruck; Kunden haben kaum Auswahl und der Monopolist hat starke Preismacht.',
  },

  // ch-10
  {
    id: 'q-10-1', moduleId: 'mod-3', chapterId: 'ch-10',
    question: 'Welche Strategie beschreibt die Einführung eines NEUEN Produkts in NEUEN Märkten?',
    options: ['Marktdurchdringung', 'Marktentwicklung', 'Produktentwicklung', 'Diversifikation'],
    correctIndex: 3,
    explanation: 'Neues Produkt + neuer Markt = Diversifikation (höchste Wachstumschance, aber auch höchstes Risiko).',
  },
  {
    id: 'q-10-2', moduleId: 'mod-3', chapterId: 'ch-10',
    question: 'Welche Passantenfrequenz charakterisiert eine 1A-Standortlage?',
    options: ['Unter 25 % des Spitzenwertes', 'Unter 50 % des Spitzenwertes', '50 % bis 75 % des Spitzenwertes', 'Über 75 % des Spitzenwertes'],
    correctIndex: 3,
    explanation: '1A-Lagen (Fußgängerzonen) erreichen über 75 % der maximalen Passantenfrequenz bei entsprechend hohen Einzelmieten.',
  },
  {
    id: 'q-10-3', moduleId: 'mod-3', chapterId: 'ch-10',
    question: 'Was definiert das „Marktpotenzial“?',
    options: [
      'Den tatsächlich erzielten Umsatz eines einzelnen Unternehmens im letzten Jahr.',
      'Die theoretisch maximal mögliche Aufnahmefähigkeit eines Marktes bei 100 % Sättigung.',
      'Die Miete eines Ladenlokals in 1B-Lage.',
      'Die Anzahl der Wettbewerber im Polypol.',
    ],
    correctIndex: 1,
    explanation: 'Das Marktpotenzial schätzt die maximal mögliche Absatz-/Umsatzgröße bei theoretisch vollständiger Marktsättigung.',
  },

  // ch-11
  {
    id: 'q-11-1', moduleId: 'mod-3', chapterId: 'ch-11',
    question: 'Welcher Begriff beschreibt innerhalb der Produktpolitik Design und Verpackung eines Produkts?',
    options: ['Produktkern', 'Formales Produkt', 'Erweitertes Produkt', 'Sortimentsbreite'],
    correctIndex: 1,
    explanation: 'Der Produktkern umfasst Funktion/Eigenschaften, das formale Produkt Design/Verpackung und das erweiterte Produkt Zusatzleistungen (Garantie, Montage).',
  },
  {
    id: 'q-11-2', moduleId: 'mod-3', chapterId: 'ch-11',
    question: 'In welcher Phase des Produktlebenszyklus erreicht der Umsatz meist sein Maximum, während die Gewinnrate bereits zu sinken beginnt?',
    options: ['Phase I: Einführung', 'Phase II: Wachstum', 'Phase III: Reife', 'Phase V: Degeneration'],
    correctIndex: 2,
    explanation: 'In der Reifephase wird das Produkt zum Massenprodukt, der Umsatz erreicht seinen Höhepunkt, doch steigende Konkurrenz drückt bereits die Gewinnrate.',
  },
  {
    id: 'q-11-3', moduleId: 'mod-3', chapterId: 'ch-11',
    question: 'Welche drei Ziele stehen im Zieldreieck der Distributionspolitik im Spannungsverhältnis?',
    options: [
      'Unfreeze, Change, Refreeze',
      'Kostenminimierung, große Marktpräsenz, hohe Einflussnahme',
      'Arbeit, Kapital, Boden',
      'Rüstzeit, Ausführungszeit, Pause',
    ],
    correctIndex: 1,
    explanation: 'Die Distributionspolitik balanciert Kostenminimierung, große Marktpräsenz und hohe Einflussnahme.',
  },
  {
    id: 'q-11-4', moduleId: 'mod-3', chapterId: 'ch-11',
    question: 'Welche Preispolitik ermittelt primär die Preisuntergrenze eines Produkts?',
    options: ['Kostenorientierte Preispolitik', 'Konkurrenzorientierte Preispolitik', 'Nachfrageorientierte Preispolitik', 'Sponsoring'],
    correctIndex: 0,
    explanation: 'Die kostenorientierte Preispolitik bestimmt anhand der eigenen Kosten die Preisuntergrenze.',
  },

  // ch-12
  {
    id: 'q-12-1', moduleId: 'mod-4', chapterId: 'ch-12',
    question: 'Welche Posten stehen korrekt auf der Passiva-Seite (rechts) der Bilanz?',
    options: [
      'Anlagevermögen und Umlaufvermögen',
      'Eigenkapital und Fremdkapital',
      'Nur Umsatzerlöse und Bestandsveränderungen',
      'Ausschließlich Maschinen und Vorräte',
    ],
    correctIndex: 1,
    explanation: 'Passiva (Mittelherkunft) = Eigenkapital + Fremdkapital. Aktiva (Mittelverwendung) = Anlage- + Umlaufvermögen.',
  },
  {
    id: 'q-12-2', moduleId: 'mod-4', chapterId: 'ch-12',
    question: 'Was gilt für das Gesamtkostenverfahren (GKV) und das Umsatzkostenverfahren (UKV) in der GuV?',
    options: [
      'Sie führen zu völlig unterschiedlichen Jahresgewinnen.',
      'Beide Verfahren führen zum exakt selben Jahresergebnis.',
      'Nur das GKV ist nach HGB erlaubt.',
      'Das UKV berücksichtigt keine Umsatzerlöse.',
    ],
    correctIndex: 1,
    explanation: 'GKV und UKV gliedern Aufwendungen unterschiedlich, führen aber zwingend zum selben Jahresüberschuss bzw. -fehlbetrag.',
  },
  {
    id: 'q-12-3', moduleId: 'mod-4', chapterId: 'ch-12',
    question: 'Welche Abschreibungsart ist bei nicht abnutzbarem Anlagevermögen (z. B. Grundstücken) allein zulässig?',
    options: ['Lineare Abschreibung', 'Degressive Abschreibung', 'Progressive Abschreibung', 'Außerplanmäßige Abschreibung nach Niederstwertprinzip'],
    correctIndex: 3,
    explanation: 'Nicht abnutzbares Anlagevermögen unterliegt keinem planmäßigen Verschleiß, daher sind nur außerplanmäßige Abschreibungen bei Wertminderung möglich.',
  },
  {
    id: 'q-12-4', moduleId: 'mod-4', chapterId: 'ch-12',
    question: 'Eine Maschine kostet 10.000 € und hat eine Nutzungsdauer von 5 Jahren. Wie hoch ist die jährliche lineare Abschreibung?',
    options: ['1.000 €', '2.000 €', '2.500 €', '5.000 €'],
    correctIndex: 1,
    explanation: 'Lineare AfA = Anschaffungskosten / Nutzungsdauer = 10.000 € / 5 Jahre = 2.000 € pro Jahr.',
  },

  // ch-13
  {
    id: 'q-13-1', moduleId: 'mod-4', chapterId: 'ch-13',
    question: 'Welche Kostenart lässt sich NICHT direkt einem einzelnen Produkt zuordnen und muss über Kostenstellen verteilt werden?',
    options: ['Einzelkosten', 'Gemeinkosten', 'Fertigungsmaterial pro Stück', 'Direkte Akkordlöhne eines Bauteils'],
    correctIndex: 1,
    explanation: 'Gemeinkosten (z. B. Energiekosten, Verwaltung, Hallenmiete) werden gemeinsam genutzt und über die Kostenstellenrechnung verteilt.',
  },
  {
    id: 'q-13-2', moduleId: 'mod-4', chapterId: 'ch-13',
    question: 'Welche Frage beantwortet die Kostenträgerrechnung?',
    options: [
      'Welche Kostenarten sind insgesamt angefallen?',
      'In welcher Abteilung sind die Gemeinkosten entstanden?',
      'Wie hoch sind die Kosten pro hergestelltem Produkt / pro Einheit?',
      'Wie hoch ist der gesetzliche Umsatzsteuersatz?',
    ],
    correctIndex: 2,
    explanation: 'Die Kostenträgerrechnung ermittelt die Kosten pro Stück bzw. Leistungseinheit.',
  },
  {
    id: 'q-13-3', moduleId: 'mod-4', chapterId: 'ch-13',
    question: 'In welcher Reihenfolge arbeiten die Teilbereiche der KLR?',
    options: [
      'Kostenträger → Kostenstellen → Kostenarten',
      'Kostenarten → Kostenstellen → Kostenträger',
      'Kostenstellen → Kostenträger → Kostenarten',
      'Bilanz → Kostenträger → Kostenarten',
    ],
    correctIndex: 1,
    explanation: 'Zuerst werden die Kostenarten erfasst, dann Gemeinkosten auf Kostenstellen verteilt und schließlich auf die Kostenträger (Produkte) kalkuliert.',
  },

  // ch-14
  {
    id: 'q-14-1', moduleId: 'mod-4', chapterId: 'ch-14',
    question: 'Ein Produkt hat Fixkosten von 20.000 €, variable Kosten von 10 € und einen Verkaufspreis von 30 €. Wo liegt der Break-even-Point?',
    options: ['500 Stück', '1.000 Stück', '2.000 Stück', '667 Stück'],
    correctIndex: 1,
    explanation: 'BEP = Fixkosten / (Preis − variable Stückkosten) = 20.000 / (30 − 10) = 20.000 / 20 = 1.000 Stück.',
  },
  {
    id: 'q-14-2', moduleId: 'mod-4', chapterId: 'ch-14',
    question: 'Welches Bewertungsverfahren fokussiert auf materielle Vermögenswerte abzüglich der Verbindlichkeiten?',
    options: ['Ertragswertverfahren', 'Substanzwertverfahren', 'Discounted-Cash-Flow-Verfahren', 'Umsatzkostenverfahren'],
    correctIndex: 1,
    explanation: 'Das Substanzwertverfahren betrachtet Maschinen, Gebäude und Vermögen abzüglich Verbindlichkeiten.',
  },
  {
    id: 'q-14-3', moduleId: 'mod-4', chapterId: 'ch-14',
    question: 'Was zeigt ein positiver Cash Flow an?',
    options: [
      'Das Unternehmen hat mehr Geld ausgegeben als eingenommen.',
      'Es fließt mehr Geld ins Unternehmen ein als abfließt — ein Zeichen für Liquidität und finanzielle Stabilität.',
      'Die Fixkosten sind größer als der Umsatz.',
      'Das Eigenkapital ist negativ.',
    ],
    correctIndex: 1,
    explanation: 'Ein positiver Cash Flow bedeutet einen Zahlungsmittelüberschuss (Einzahlungen > Auszahlungen).',
  },

  // ch-15
  {
    id: 'q-15-1', moduleId: 'mod-4', chapterId: 'ch-15',
    question: 'Was versteht man unter Factoring?',
    options: [
      'Den Börsengang einer Aktiengesellschaft.',
      'Den Verkauf offener Kundenforderungen an einen Dritten (Faktor) zur sofortigen Liquiditätsbeschaffung.',
      'Eine Spende beim Crowdfunding.',
      'Die Umwandlung einer GmbH in eine OHG.',
    ],
    correctIndex: 1,
    explanation: 'Beim Factoring verkauft ein Unternehmen offene Forderungen an einen Faktor und erhält sofort Liquidität.',
  },
  {
    id: 'q-15-2', moduleId: 'mod-4', chapterId: 'ch-15',
    question: 'Bei welcher Crowdfunding-Variante erhalten Unterstützer am Ende eine Gewinnbeteiligung?',
    options: ['Donation-based', 'Reward-based', 'Crowdlending', 'Crowdinvesting'],
    correctIndex: 3,
    explanation: 'Beim Crowdinvesting wird Kapital gegen Anteile bzw. Rückzahlung mit Gewinnanteil bereitgestellt.',
  },
  {
    id: 'q-15-3', moduleId: 'mod-4', chapterId: 'ch-15',
    question: 'Welche Aussage zur KfW (Kreditanstalt für Wiederaufbau) ist korrekt?',
    options: [
      'Sie wurde 1948 gegründet, ist eine Förderbank (z. B. Gründerkredit-Startgeld ≥ 125.000 €) und unterstützt u. a. Gründung, Innovation & Umwelt.',
      'Sie vergibt ausschließlich Konsumentenkredite an Privatpersonen für Urlaub.',
      'Sie ersetzt das Finanzamt bei der Umsatzsteuer.',
      'Sie finanziert nur Großkonzerne im Ausland.',
    ],
    correctIndex: 0,
    explanation: 'Die KfW (gegründet 18.11.1948) fördert u. a. Gründung/Nachfolge, Innovation/Digitalisierung und Energie/Umwelt.',
  },

  // ch-16
  {
    id: 'q-16-1', moduleId: 'mod-4', chapterId: 'ch-16',
    question: 'Welcher Umsatzsteuersatz gilt in Deutschland als Regelsteuersatz und welcher als ermäßigter Satz (z. B. für Bücher und Lebensmittel)?',
    options: ['16 % und 5 %', '19 % und 7 %', '20 % und 10 %', '19 % und 12 %'],
    correctIndex: 1,
    explanation: 'In Deutschland beträgt der Regelsteuersatz 19 % und der ermäßigte Satz 7 %.',
  },
  {
    id: 'q-16-2', moduleId: 'mod-4', chapterId: 'ch-16',
    question: 'In welchem Gesetz ist das allgemeine Besteuerungsverfahren in Deutschland geregelt?',
    options: ['Handelsgesetzbuch (HGB)', 'Abgabenordnung (AO)', 'Betriebsverfassungsgesetz', 'Markengesetz'],
    correctIndex: 1,
    explanation: 'Das allgemeine Besteuerungsverfahren ist in der Abgabenordnung geregelt; die Einkommensteuer zusätzlich im EStG.',
  },
  {
    id: 'q-16-3', moduleId: 'mod-4', chapterId: 'ch-16',
    question: 'Welche Steuer gehört zu den indirekten Steuern?',
    options: ['Einkommensteuer', 'Lohnsteuer', 'Umsatzsteuer (Mehrwertsteuer)', 'Körperschaftsteuer'],
    correctIndex: 2,
    explanation: 'Die Umsatzsteuer ist eine indirekte Verbrauchssteuer: Unternehmen führen sie ab, wirtschaftlich trägt sie der Endverbraucher.',
  },

  // ch-17
  {
    id: 'q-17-1', moduleId: 'mod-5', chapterId: 'ch-17',
    question: 'Wie lautet die Grundformel für die Auftragszeit bei bekannten Fertigungszeiten?',
    options: [
      'Auftragszeit = Rüstzeit − Ausführungszeit',
      'Auftragszeit = Rüstzeit + Ausführungszeit',
      'Auftragszeit = Primärbedarf × Sekundärbedarf',
      'Auftragszeit = Fixkosten / Stückpreis',
    ],
    correctIndex: 1,
    explanation: 'Die Auftragszeit setzt sich aus der einmaligen Rüstzeit und der mengenabhängigen Ausführungszeit (plus ggf. sonstiger Fertigungszeiten) zusammen.',
  },
  {
    id: 'q-17-2', moduleId: 'mod-5', chapterId: 'ch-17',
    question: 'Was wird in der Produktionsplanung als „Sekundärbedarf“ bezeichnet?',
    options: [
      'Der Absatzplan für verkaufsfähige Endprodukte.',
      'Die Mengenplanung und Bedarfsermittlung für benötigte Bauteile und Rohstoffe.',
      'Die Pausenregelung im Arbeitsvertrag.',
      'Die Werbung für das Produkt.',
    ],
    correctIndex: 1,
    explanation: 'Der Primärbedarf plant die Endprodukte; daraus leitet der Sekundärbedarf die benötigten Mengen an Rohstoffen und Teilen ab.',
  },
  {
    id: 'q-17-3', moduleId: 'mod-5', chapterId: 'ch-17',
    question: 'Welche Methode zielt auf Materialbereitstellung exakt zum Bedarfszeitpunkt zur Minimierung von Lagerbeständen?',
    options: ['Substanzwertverfahren', 'Just-In-Time (JIT)', 'Laissez-faire', 'Divisionalisierung'],
    correctIndex: 1,
    explanation: 'Just-In-Time (JIT) und Lean Production optimieren Durchlaufzeiten und reduzieren unnötige Lagerhaltung.',
  },

  // ch-18
  {
    id: 'q-18-1', moduleId: 'mod-5', chapterId: 'ch-18',
    question: 'Wie lange ist die gesetzliche Regelarbeitszeit pro Werktag und der Mindesturlaub bei einer 5-/6-Tage-Woche laut Übersicht?',
    options: [
      '12 Stunden pro Tag, 2 Wochen Urlaub',
      '8 Stunden pro Werktag (30–45 Min. Pause), mindestens 4 Wochen Urlaub',
      '6 Stunden pro Tag, 8 Wochen Urlaub',
      'Keine Pause, 1 Woche Urlaub',
    ],
    correctIndex: 1,
    explanation: 'Regelarbeitszeit: 8 Stunden pro Werktag mit 30–45 Min. Pause; Mindesturlaub: 4 Wochen (Krankheitstage im Urlaub werden nicht abgezogen).',
  },
  {
    id: 'q-18-2', moduleId: 'mod-5', chapterId: 'ch-18',
    question: 'Was ist eine primäre Aufgabe von Gewerkschaften im Gegensatz zum Betriebsrat?',
    options: [
      'Sie vertreten Arbeitnehmer ausschließlich innerhalb eines einzelnen Betriebs ohne Tarifverträge.',
      'Sie handeln Tarifverträge aus, führen Verhandlungen, organisieren ggf. Streiks und bieten oft Rechtsschutz.',
      'Sie erstellen die Bilanz nach HGB.',
      'Sie sind Teil der Geschäftsführung.',
    ],
    correctIndex: 1,
    explanation: 'Gewerkschaften handeln überbetrieblich Tarifverträge aus und organisieren Arbeitskämpfe; der Betriebsrat vertritt die Belegschaft im einzelnen Betrieb.',
  },
  {
    id: 'q-18-3', moduleId: 'mod-5', chapterId: 'ch-18',
    question: 'Welche Kombination gehört zu den Sozialversicherungsabgaben vom Bruttogehalt?',
    options: [
      'Umsatzsteuer, Gewerbesteuer, Solidaritätszuschlag',
      'Kranken-, Pflege-, Arbeitslosen- und Rentenversicherung',
      'Körperschaftsteuer und Factoring',
      'Nur Lohnsteuer',
    ],
    correctIndex: 1,
    explanation: 'Zu den vier klassischen Sozialversicherungen zählen KV (~7,3 %), PV (~1,525 %), AV (~1,2 %) und RV (~9,3 %).',
  },

  // ch-19
  {
    id: 'q-19-1', moduleId: 'mod-5', chapterId: 'ch-19',
    question: 'Welches Merkmal unterscheidet ein Team von einer bloßen Gruppe?',
    options: [
      'In einem Team verfolgt jeder nur eigene Einzelziele ohne Abstimmung.',
      'Teammitglieder haben ein gemeinsames Ziel, klare Rollen, gegenseitige Abhängigkeit und gemeinsame Verantwortung.',
      'Gruppen haben immer strengere Rollen als Teams.',
      'Teams existieren nur in der Landwirtschaft.',
    ],
    correctIndex: 1,
    explanation: 'Teams arbeiten zielgerichtet mit klaren Rollen und gegenseitiger Abhängigkeit („Wir-Gefühl“).',
  },
  {
    id: 'q-19-2', moduleId: 'mod-5', chapterId: 'ch-19',
    question: 'Welche drei Führungsstile unterscheidet Kurt Lewin?',
    options: [
      'Charismatisch, bürokratisch, autokratisch',
      'Autoritär, kooperativ, laissez-faire',
      'Linear, degressiv, progressiv',
      'Polypol, Oligopol, Monopol',
    ],
    correctIndex: 1,
    explanation: 'Kurt Lewin unterscheidet autoritär, kooperativ und laissez-faire; Max Weber definiert autokratisch/patriarchalisch, charismatisch und bürokratisch.',
  },
  {
    id: 'q-19-3', moduleId: 'mod-5', chapterId: 'ch-19',
    question: 'Wie verändert sich der Fokus auf harte vs. weiche Arbeitsplatzfaktoren typischerweise mit steigender Berufserfahrung?',
    options: [
      'Berufseinsteiger achten stärker auf harte Faktoren (Gehalt, Jobsicherheit), Erfahrene zunehmend auf weiche Faktoren (Inhalte, Klima, Selbstverwirklichung nach Maslow).',
      'Erfahrene achten ausschließlich auf die Entfernung zum Wohnort.',
      'Berufseinsteiger interessieren sich nie für Gehalt.',
      'Es gibt keinerlei Zusammenhang mit Maslows Bedürfnispyramide.',
    ],
    correctIndex: 0,
    explanation: 'Neueinsteiger priorisieren meist Basis- und Sicherheitsbedürfnisse (harte Faktoren), während später soziale/Entwicklungsfaktoren (weiche Faktoren) dominieren.',
  },
];
