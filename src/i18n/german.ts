import type { Copy } from "@/i18n/copy";

const countriesDe: Record<string, string> = {
  Germany: "Deutschland",
  Austria: "Österreich",
  Netherlands: "Niederlande",
  Belgium: "Belgien",
  Luxembourg: "Luxemburg",
  France: "Frankreich",
  Switzerland: "Schweiz",
  Italy: "Italien",
  Poland: "Polen",
  Czechia: "Tschechien",
  Denmark: "Dänemark",
  Sweden: "Schweden",
  Norway: "Norwegen",
  Finland: "Finnland",
  Spain: "Spanien",
  Portugal: "Portugal",
  Ireland: "Irland",
  "United Kingdom": "Vereinigtes Königreich",
  Other: "Andere",
};

export function applyGerman(copy: Copy): void {
  copy.description =
    "Blechteile, geschweißte Gehäuse, CNC-Teile und Kabelbäume. Zeichnung hochladen. Angebot in 2 Werktagen, mit Preis, Lieferzeit und Fertigungshinweis. Wir liefern weltweit.";
  copy.ogTitle = "Corivo — Blech, Gehäuse, CNC und Kabelbäume";
  copy.date = "21. November 2026";
  copy.notPublished = "Noch nicht veröffentlicht";
  copy.chrome.skip = "Zum Inhalt";
  copy.chrome.homeAria = "Corivo Startseite";
  copy.chrome.menu = "Menü";
  copy.chrome.close = "Schließen";
  copy.chrome.quoteShort = "Angebot";
  copy.chrome.quote = "Angebot anfragen";
  copy.chrome.privacy = "Datenschutz";
  copy.chrome.groups = { products: "Produkte", company: "Unternehmen", legal: "Rechtliches" };
  copy.chrome.header = [
    { href: "/sheet-metal", label: "Blech" },
    { href: "/enclosures", label: "Gehäuse" },
    { href: "/cnc-parts", label: "CNC-Teile" },
    { href: "/wiring-harnesses", label: "Kabelbäume" },
    { href: "/industries", label: "Branchen" },
    { href: "/how-it-works", label: "Ablauf" },
  ];
  copy.chrome.products = [
    { href: "/sheet-metal", label: "Blech" },
    { href: "/enclosures", label: "Gehäuse und Schweißbaugruppen" },
    { href: "/cnc-parts", label: "CNC-Bearbeitung" },
    { href: "/wiring-harnesses", label: "Kabelbäume und Konfektion" },
  ];
  copy.chrome.company = [
    { href: "/industries", label: "Branchen" },
    { href: "/how-it-works", label: "Ablauf" },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: "Über uns" },
    { href: "/request-a-quote", label: "Angebot anfragen" },
  ];
  copy.chrome.legal = [
    { href: "/privacy", label: "Datenschutz" },
    { href: "/terms", label: "Bedingungen" },
    { href: "/imprint", label: "Impressum" },
  ];
  copy.chrome.footerNote = "Angebot innerhalb von 2 Werktagen. Preise stehen im Angebot, nicht auf dieser Seite.";
  copy.chrome.language = "Sprache";
  copy.cta = {
    kicker: "NÄCHSTER SCHRITT",
    title: "Senden Sie die Zeichnung.",
    text: "Eine vollständige Anfrage wird innerhalb von 2 Werktagen beantwortet: Preis, Lieferzeit und ein Fertigungshinweis. Preise bleiben im Angebot.",
  };
  copy.home = {
    ...copy.home,
    title: "Blech, Gehäuse, CNC und Kabelbäume nach Zeichnung",
    eyebrow: "BLECH · GEHÄUSE · CNC · KABEL",
    h1: "Zeichnung hochladen. Angebot in 2 Werktagen.",
    lede: "Laserschneiden, Kanten, geschweißte Gehäuse, CNC-Teile und Kabelbäume. Senden Sie DXF, DWG, STEP, PDF oder eine Kabelbaumzeichnung. Wir liefern weltweit.",
    trust: "Angebot in 2 Werktagen. Fertigungshinweis bei jedem Angebot. Wir liefern weltweit.",
    processTitle: "Von der Datei zum fertigen Teil",
    processText: "Laden Sie die Zeichnung hoch. Das Angebot kommt innerhalb von 2 Werktagen. Die Fertigungszeit steht im Angebot, nicht in diesen 2 Werktagen.",
    productsTitle: "Was wir fertigen",
    productsText: "Metallfertigung und Kabelkonfektion für Industrie, Infrastruktur und Verteidigungsprogramme. Werkstoff, Oberfläche und Aufbau kommen aus Ihrer Zeichnung und werden im Angebot bestätigt.",
    families: [
      { title: "Blech", text: "Lasergeschnittene Platinen und Kantteile: Abdeckungen, Winkel, Knotenbleche und Chassis. Dicke und Biegerichtung stehen in der Zeichnung.", href: "/sheet-metal", link: "Laserschneiden und Kanten", image: "sheet", imageAlt: "Laserschneiden von Blech" },
      { title: "Gehäuse und Schweißbaugruppen", text: "Geschweißte Kästen, Rahmen, Schutzverkleidungen und Schränke. Nennen Sie RAL und die Flächen, die blank bleiben müssen, wenn Sie Pulver brauchen.", href: "/enclosures", link: "Gehäuse und Pulverbeschichtung", image: "enclosure", imageAlt: "Pulverbeschichtung einer Metallbaugruppe in einer Lackierkabine" },
      { title: "CNC-Bearbeitung", text: "Gefräste und gedrehte Teile, vom Einzelprototyp bis zur Wiederholserie. Gewinde, Passungen und die maßgeblichen Flächen gehören auf die Zeichnung.", href: "/cnc-parts", link: "CNC-Bearbeitung", image: "cnc", imageAlt: "CNC-Fräsen eines Metallblocks" },
      { title: "Kabelbäume und Konfektion", text: "Kabelbäume und Konfektion vom Einzelstück bis zur Serie. Nach Zeichnung für Industrie, Fahrzeuge, Infrastruktur und Verteidigung.", href: "/wiring-harnesses", link: "Kabelkonfektion", image: "wiring", imageAlt: "Gefertigter Kabelbaum mit Mehrpolsteckern", sectors: ["Verteidigung", "Industrie", "Fahrzeuge", "Infrastruktur"] },
    ],
    cuttingAlt: "Bearbeitete Metallteile",
    photoNote: "Beispielfotos. Das sind keine Teile aus einem Corivo-Auftrag.",
    heroQuote: "Angebot anfragen",
    heroProducts: "Was wir fertigen",
    whyTitle: "Eine Zeichnung, ein Angebot, ein Ansprechpartner",
    faqTitle: "Vor dem Hochladen",
    faqLink: "FAQ öffnen",
    flat: "ABWICKLUNG",
  };
  copy.claims = [
    { label: "Angebot", value: "2 Werktage" },
    { label: "Bei jedem Angebot", value: "Fertigungshinweis" },
    { label: "Bei jeder Sendung", value: "Maßprotokoll und Fotos" },
    { label: "Auf Anfrage", value: "Werkstoffzeugnis und NDA" },
  ];
  copy.steps = [
    { n: "01", title: "Zeichnung hochladen", text: "Senden Sie DXF, DWG, STEP oder PDF, oder beschreiben Sie das Teil in den Notizen. Nennen Sie Werkstoff, Stückzahl dieser Bestellung und die geschätzte Jahresmenge." },
    { n: "02", title: "Angebot mit Fertigungshinweis", text: "Innerhalb von 2 Werktagen erhalten Sie einen Preis, eine Lieferzeit und einen Hinweis zu allem, was vor dem Schneiden, Kanten oder Schweißen bestätigt werden muss." },
    { n: "03", title: "Fertigung und Prüfung", text: "Nachdem Sie das Angebot schriftlich annehmen und die Anzahlung leisten, werden die Teile gefertigt und gegen die angenommene Zeichnung geprüft. Wir liefern weltweit." },
    { n: "04", title: "Lieferung", text: "Jede Sendung enthält ein Maßprotokoll und Fotos. Geliefert wird EXW, FCA oder DAP, wie im Angebot geschrieben. Der Restbetrag ist vor dem Versand fällig." },
  ];
  copy.reasons = [
    { title: "Ein Ansprechpartner", text: "Sie haben von der ersten Zeichnung bis zu späteren Losen einen Ansprechpartner. Fragen zu einer Biegung, einer Schweißnaht oder einem Versand gehen an dieselbe Stelle." },
    { title: "Ein Prüfprotokoll zu jeder Sendung", text: "Jede Sendung enthält ein Maßprotokoll und Fotos der Teile. Die Kiste lässt sich bei Ankunft mit dem Protokoll vergleichen." },
    { title: "Wiederholaufträge bleiben nachvollziehbar", text: "Das Angebot behält den Zeichnungssatz, den Werkstoff und die Jahresmenge. Das nächste Los kann sich auf diese Angebotsreferenz beziehen." },
  ];
  copy.quoteContents = ["Preis und Währung", "Fertigungszeit", "Incoterm und benannter Ort", "Anzahlung und Restbetrag", "Fertigungshinweis", "Angebotsreferenz", "Das Datum, bis zu dem das Angebot gilt"];
  copy.how = {
    title: "Ablauf",
    description: "Zeichnung hochladen, innerhalb von 2 Werktagen Angebot und Fertigungshinweis erhalten, danach Fertigung, Prüfung und weltweite Lieferung EXW, FCA oder DAP.",
    kicker: "ABLAUF",
    heading: "So läuft ein Corivo-Auftrag",
    lede: "Ein Ansprechpartner, eine Angebotsreferenz und ein schriftlicher Fertigungshinweis, bevor Metall geschnitten wird. Zahlung ist eine Anzahlung, dann der Restbetrag vor dem Versand. Diese Website nimmt keine Zahlung an.",
    crumb: "Ablauf",
    detail: [
      "Nutzen Sie DXF, DWG, STEP oder PDF, oder beschreiben Sie das Teil, wenn die Zeichnung noch nicht fertig ist. Nennen Sie Werkstoff, Stückzahl dieses Loses und die geschätzte Jahresmenge. Dicke und ein Lieferdatum helfen, wenn Sie sie kennen. Wenn Sie vor der Fertigungsdatei eine NDA brauchen, hängen Sie ein einseitiges PDF an, das das sagt.",
      "Die Antwort enthält einen Preis, eine Fertigungszeit, einen Incoterm und einen Fertigungshinweis. Der Hinweis markiert eine zu enge Biegung, eine fehlende Schweißnaht oder eine nicht genannte Beschichtung. Er ist keine Neukonstruktion. Sie nehmen das Angebot einschließlich dieses Hinweises schriftlich an.",
      "Die Fertigung beginnt nach schriftlicher Annahme und der Anzahlung. Die Teile werden gefertigt und gegen die angenommene Zeichnung geprüft. Diese 2 Werktage gelten nicht für diesen Schritt. Es gilt die Lieferzeit im Angebot. Wir liefern weltweit.",
      "Sie erhalten die Teile, ein Maßprotokoll und Fotos. Ein Werkstoffzeugnis liegt bei, wenn der Auftrag danach gefragt hat. Der Restbetrag ist vor dem Versand fällig. EXW, FCA oder DAP ist der Begriff, der auf dem Angebot steht.",
    ],
    contains: "Was das Angebot enthält",
    note: "Das Gültigkeitsdatum steht auf dem Angebot. Weichen Angebot und diese Website-Bedingungen bei Preis, Datum, Incoterm oder einer Ausnahme ab, gilt das angenommene Angebot.",
  };
  copy.faq = {
    title: "FAQ",
    description: "Was Corivo liefert, für wen die Teile sind, weltweite Lieferung, Dateiformate, Mindestmenge, Angebot in 2 Werktagen, EXW, FCA, DAP, Zahlung, NDA und Nachfertigung.",
    kicker: "FAQ",
    heading: "Häufige Fragen",
    lede: "Was Corivo liefert, für wen die Teile sind und wohin wir liefern. Danach Formate, Menge, Zeit, Lieferbedingungen, Zahlung, Vertraulichkeit und Teile, die nicht zur Zeichnung passen.",
    crumb: "FAQ",
    items: [
      { question: "Was liefert Corivo?", answer: "Corivo liefert Blechteile, geschweißte Gehäuse, CNC-Teile und Kabelbäume. Eine vollständige Anfrage erhält innerhalb von 2 Werktagen ein Angebot. Das Angebot enthält einen Preis, eine Fertigungszeit und einen Fertigungshinweis. Wir liefern weltweit." },
      { question: "Für wen sind die Teile?", answer: "Für Hersteller. Typische Käufer sind Maschinen- und Anlagenbauer, Firmen mit Bedarf an Metallschränken oder Gehäusen und Hersteller von HLK-Geräten. Der Angebotsweg ist derselbe. Es gibt keine Ländergrenze." },
      { question: "Wohin liefern Sie?", answer: "Wir liefern weltweit. Die Lieferung ist EXW, FCA oder DAP, je nachdem welcher Incoterm auf dem Angebot steht." },
      { question: "Welche Dateiformate nehmen Sie an?", answer: "Wir nehmen DXF, DWG, STEP (einschließlich .stp) und PDF an. Sie können bis zu 8 Dateien anhängen, jede bis 20 MB. Eine DXF- oder STEP-Datei ist verlässlicher als ein PDF allein. Wenn Sie vor der Fertigungszeichnung eine NDA brauchen, hängen Sie ein einseitiges PDF an, das das sagt, und schreiben Sie es in die Notizen. Wir senden eine NDA." },
      { question: "Wie hoch ist die Mindestbestellmenge?", answer: "Wir veröffentlichen nicht eine Mindestmenge für jedes Teil. Das Angebot nennt die Menge, die wir fertigen können, und ob ein kleineres oder größeres Los den Preis ändert. Nennen Sie die geschätzte Jahresmenge, damit der Preis nicht nur das erste Los abbildet." },
      { question: "Wie lange dauert ein Angebot, und wie lange die Fertigung?", answer: "Sie erhalten innerhalb von 2 Werktagen nach einer vollständigen Anfrage ein Angebot: Zeichnung oder Beschreibung des Teils, geschäftliche E-Mail, Werkstoff, Stückzahl, geschätzte Jahresmenge, Name und Firma. Dicke und Lieferdatum sind optional. Können wir eine Datei nicht lesen, bitten wir um eine weitere Kopie, und die 2 Werktage beginnen, wenn die Zeichnung lesbar ist. Die Fertigungszeit ist getrennt. Sie steht im Angebot und hängt von Werkstoff, Menge, Oberfläche und dem vereinbarten Incoterm ab." },
      { question: "Was ist, wenn ein CNC-Teil außerhalb Ihrer Möglichkeiten liegt?", answer: "Liegt ein Teil außerhalb der Möglichkeiten unserer Partnerwerkstätten, sagen wir das innerhalb der Angebotsfrist. Fräsen und Drehen nach Zeichnung. Komplexe mehrachsige Teile, Teile für die zertifizierte Luftfahrt oder Teile mit sehr enger Toleranz werden fallweise angeboten oder abgelehnt." },
      { question: "Welche Incoterms können wir nutzen?", answer: "EXW, FCA und DAP. EXW bedeutet, Sie holen am im Angebot genannten Ort ab. FCA bedeutet, die Ware wird am genannten Ort an den genannten Frachtführer übergeben. DAP bedeutet, wir liefern an den genannten Ort im Bestimmungsland, und Sie erledigen Einfuhrabfertigung und Zoll. Es gilt der Incoterm, der auf Ihrem Angebot steht." },
      { question: "Wie sind die Zahlungsbedingungen?", answer: "Eine Anzahlung vor Fertigungsbeginn und der Restbetrag vor dem Versand. Beträge und Währung stehen im Angebot. Auf dieser Website wird nicht gezahlt. Die Fertigung beginnt, nachdem das Angebot schriftlich angenommen und die Anzahlung eingegangen ist." },
      { question: "Wie gehen Sie mit Vertraulichkeit um?", answer: "Zeichnungen und Anfragedaten werden für das Angebot genutzt und, wenn Sie bestellen, für die Fertigung. Dateien liegen in einem privaten Speicher, nicht auf einer öffentlichen Seite. Eine NDA unterschreiben wir auf Anfrage. Wenn Sie die NDA vor den Fertigungsdateien wollen, schreiben Sie das in die Notizen und hängen Sie statt der Zeichnung ein Platzhalter-PDF an." },
      { question: "Welche Qualitätsdokumente kommen mit den Teilen?", answer: "Jede Sendung enthält ein Maßprotokoll und Fotos der Teile. Ein Werkstoffzeugnis wird auf Anfrage gesendet. Bitten Sie im Auftrag darum, wenn es mit der Ware kommen soll." },
      { question: "Was passiert, wenn Teile nicht zur Zeichnung passen?", answer: "Schreiben Sie uns mit der Angebotsreferenz, Fotos und dem Punkt, der nicht zur angenommenen Zeichnung oder zu den Ausnahmen im Fertigungshinweis passt. Wir prüfen das und vereinbaren Nachfertigung, Nacharbeit oder eine Gutschrift für die abweichenden Teile. Transportschaden folgt dem Incoterm im Angebot. Bei EXW oder FCA kann das Risiko schon bei der Übergabe auf Sie übergegangen sein. Bei DAP sind wir verantwortlich, bis die Ware am genannten Ort entladebereit ist." },
    ],
  };
  copy.industries = {
    title: "Branchen",
    description: "Blechteile, Gehäuse, CNC-Teile und Kabelbäume für Maschinenbau, Schrankbau, HLK und Verteidigungsprogramme. Wir liefern weltweit.",
    kicker: "BRANCHEN",
    heading: "Für wen die Teile sind",
    lede: "Die Gruppen unten sind häufige Anwendungen, keine geschlossene Liste, und es gibt keine Ländergrenze. Der Angebotsweg ist derselbe: eine Zeichnung oder eine Beschreibung, die Jahresmenge und eine Antwort innerhalb von 2 Werktagen.",
    crumb: "Branchen",
    items: [
      { id: "machine-builders", title: "Maschinen- und Anlagenbauer", lede: "Schutzverkleidungen, Rahmen, Abdeckungen und geschweißte Grundgestelle für Maschinen und Industrieanlagen.", parts: ["Blechverkleidungen und Abdeckungen", "Maschinenrahmen und geschweißte Gestelle", "Winkel und Montageplatten", "Schränke, die an eine Maschine geschraubt werden"], send: "Senden Sie die Teilezeichnungen, die gefertigt werden sollen, und die Baugruppe nur, wenn sie Schweißnähte, Scharniere oder den Zusammenbau erklärt. Nennen Sie Werkstoff und Jahresmenge.", href: "/sheet-metal", linkLabel: "Blech" },
      { id: "panel-builders", title: "Schränke und Gehäuse", lede: "Metallschränke, Steuergehäuse, Türen und Montageplatten. Im Elektrohandwerk heißt dieser Käufer oft Schaltschrankbauer. Corivo liefert das Metallgehäuse und auf Wunsch die zugehörigen Kabelbäume.", parts: ["Geschweißte Kästen und Schränke", "Türen und Montageplatten", "Flanschplatten und DXF-Ausschnitte", "Pulverbeschichtete Gehäuse"], send: "Legen Sie die Ausschnitte in die DXF. Wird der Kasten lackiert, nennen Sie den RAL und welche Flächen oder Gewinde blank bleiben. Eine STEP-Datei hilft, wenn der Kasten geschweißt ist.", href: "/enclosures", linkLabel: "Gehäuse" },
      { id: "hvac", title: "HLK-Geräte", lede: "Gehäuse, Kanalteile, Revisionsdeckel und Winkel für Heizungs-, Lüftungs- und Klimageräte, in verzinktem Stahl, Edelstahl oder Aluminium.", parts: ["Gerätegehäuse", "Kanalstücke und Übergänge", "Revisionsdeckel", "Verzinkte oder Edelstahlwinkel"], send: "Nennen Sie die Umgebung, wenn sie den Werkstoff ändert. Nennen Sie die Auflagenklasse des verzinkten Blechs, wenn eine bestimmte verlangt ist.", href: "/sheet-metal", linkLabel: "Blech" },
      { id: "defense", title: "Verteidigung und Sicherheit", lede: "Gehäuse, bearbeitete Teile und Kabelbäume für Bodensysteme, Shelter und Geräteracks. Aufbau kommt aus Ihrer Zeichnung; benannte Normen und Dokumentenpakete werden im Angebot bestätigt, wenn Sie danach fragen.", parts: ["Geschweißte Gehäuse und Racks", "CNC-Winkel und Halterungen", "Kabelbäume und Konfektion", "Pulverbeschichtete Schränke"], send: "Senden Sie die mechanische Zeichnung oder den Kabelplan, die Stückliste wenn fest, die Menge und jede Norm oder Prüfung, die im Angebot stehen soll. Gehen Sie nicht davon aus, dass ein Zertifikat enthalten ist, wenn es nicht im Angebot steht.", href: "/wiring-harnesses", linkLabel: "Kabelbäume" },
    ],
  };
  copy.about = {
    title: "Über uns",
    description: "Corivo ist ein Beschaffungspartner für Blechteile, Gehäuse, CNC-Teile und Kabelbäume. Wir liefern weltweit.",
    kicker: "ÜBER UNS",
    heading: "Über Corivo",
    lede: "Corivo ist ein Beschaffungspartner für Blechteile, Gehäuse, CNC-Teile und Kabelbäume. Die Käufer sind Maschinenbauer, Gehäusefirmen, HLK und Verteidigungsprogramme. Es gibt keine Ländergrenze.",
    crumb: "Über uns",
    paragraphs: [
      "Sie arbeiten von der ersten Zeichnung bis zu späteren Losen mit einem Ansprechpartner. Diese Website gibt es auf Englisch, Deutsch und Türkisch. Die Lieferung ist nicht auf ein Land beschränkt.",
      "Jedes Angebot enthält einen Fertigungshinweis. Jede Sendung enthält ein Maßprotokoll und Fotos. Ein Werkstoffzeugnis und eine NDA gibt es, wenn Sie danach fragen.",
      "Preise, Fertigungszeiten und Unterlagen, die ein bestimmter Auftrag braucht, stehen im Angebot, wo sie mit der Zeichnung geprüft werden können. Sie stehen nicht auf dieser Website.",
    ],
  };
  copy.sheet = {
    title: "Laserschneiden und Kanten",
    description: "Lasergeschnittenes und gekantetes Blech in DC01, S235JR, verzinktem Stahl, 304, 316 und Aluminium 5052. Senden Sie DXF, DWG, STEP oder PDF für ein Angebot innerhalb von 2 Werktagen.",
    kicker: "BLECH",
    heading: "Laserschneiden und Kanten",
    lede: "Flache Zuschnitte und Kantteile, angeboten nach Ihrer Zeichnung. Der Fertigungshinweis nennt Biegeradien, Abstände von Loch zu Biegung und alles andere, das vor dem Schneiden bestätigt werden muss.",
    crumb: "Blech",
    coversTitle: "Was diese Seite umfasst",
    covers: [
      "Lasergeschnittene Profile und auf der Abkantpresse geformte Teile. Typische Arbeit sind Abdeckungen, Winkel, Knotenbleche, Montageplatten und mehrfach gekantete Chassisteile in den Werkstoffen unten.",
      "Ein Werkstoff, der nicht in der Tabelle steht, kann in den Notizen genannt werden. Das Angebot sagt, ob wir ihn liefern können. Toleranzen werden nicht als eine Zahl für jedes Teil veröffentlicht. Sie folgen der Zeichnung, werden im Fertigungshinweis bestätigt, und die Sendung enthält ein Maßprotokoll.",
    ],
    drawingTitle: "Was auf die Zeichnung gehört",
    send: [
      "Eine DXF für die Abwicklung, oder eine STEP-Datei, wenn das Teil schon gekantet ist.",
      "Werkstoff und Dicke in Millimetern. Lassen Sie die Dicke nicht aus einem PDF abgreifen.",
      "Welche Fläche nach dem Kanten innen liegt, wenn die Zeichnung das nicht schon zeigt.",
      "Gewindebohrungen, eingesetzte Beschläge und jede Kantenbedingung, die genannt werden soll.",
      "Stückzahl dieser Bestellung und die geschätzte Jahresmenge.",
    ],
    drawingNoteBefore: "Geschweißte Kästen und Pulverbeschichtung werden auf der Seite",
    drawingNoteLink: "Gehäuse",
    drawingNoteAfter: "angeboten. Bearbeitete Teile können in den Notizen derselben Anfrage ergänzt werden.",
    capabilitiesTitle: "Möglichkeiten",
  };
  copy.enclosures = {
    title: "Gehäuse und Schweißbaugruppen",
    description: "Geschweißte Gehäuse, Rahmen und Schränke, mit Pulverbeschichtung, wenn Sie die Farbe nennen. Jede Sendung enthält ein Maßprotokoll und Fotos. Wir liefern weltweit.",
    kicker: "GEHÄUSE",
    heading: "Gehäuse und Schweißbaugruppen",
    lede: "Geschweißte Kästen, Rahmen, Maschinenschränke und Gerätegehäuse. Pulverbeschichtung ist Teil des Angebots, wenn Sie die Farbe und die Flächen nennen, die frei von Lack bleiben müssen.",
    crumb: "Gehäuse",
    coversTitle: "Was diese Seite umfasst",
    covers: [
      "Baugruppen, die geschnitten, geformt und geschweißt werden: Schaltschränke, Maschinenschutz mit Rahmen, Gestelle und geschlossene Kästen. Senden Sie eine STEP-Datei der Baugruppe, wenn Sie eine haben, plus ein PDF mit den Schweißangaben.",
      "Fehlen Schweißsymbole oder ein kritisches Bezugssystem, listet der Fertigungshinweis die Annahme. Die Fertigung wartet, bis Sie diesen Hinweis schriftlich annehmen. Verzug an langen Nähten wird vor dem Schneiden genannt, nicht nachdem die Kiste versandt ist.",
    ],
    sheetLink: "Blech",
    cncLink: "CNC-Teile",
    bridgeBefore: "Abwicklungen ohne Schweißnaht werden als",
    bridgeMiddle: " angeboten. Bearbeitete Naben und Distanzstücke können in derselben Anfrage als",
    bridgeAfter: "ergänzt werden.",
    coatTitle: "Pulverbeschichtung",
    coat: [
      "Nennen Sie die RAL-Farbe und ob die Oberfläche glatt oder strukturiert ist. Markieren Sie Gewinde, Erdungspunkte und Anlageflächen, die abgeklebt werden müssen. Die Schichtstärke wird im Angebot bestätigt, nachdem diese Angaben bekannt sind. Sie wird nicht von einem Foto geschätzt.",
      "Nennen Sie den Grundwerkstoff im Formular wie beim Blech — Edelstahl, verzinkt, Baustahl, Aluminium oder eine andere Legierung. Das Angebot bestätigt, was enthalten ist.",
    ],
    arrivesTitle: "Was mit der Ware ankommt",
    arrives: [
      "Die Teile, verpackt für den Incoterm im Angebot.",
      "Ein Maßprotokoll gegen die angenommene Zeichnung.",
      "Fotos der Teile.",
      "Ein Werkstoffzeugnis, wenn Sie es im Auftrag verlangt haben.",
    ],
    capabilitiesTitle: "Möglichkeiten",
  };
  copy.cnc = {
    title: "CNC-Bearbeitung",
    description: "Gefräste und gedrehte Teile. Senden Sie STEP und ein PDF. Gewinde, Passungen und die maßgeblichen Flächen werden im Fertigungshinweis bestätigt. Wir liefern weltweit.",
    kicker: "CNC",
    heading: "CNC-Bearbeitung",
    lede: "Fräsen und Drehen, vom Einzelprototyp bis zur Wiederholserie. Senden Sie STEP und ein PDF. Der Fertigungshinweis bestätigt, was wir auf der Zeichnung sehen, bevor Sie das Angebot annehmen.",
    crumb: "CNC",
    simpleTitle: "Was wir bearbeiten",
    simple: [
      "Prismatische Teile und Drehteile: Taschen, Flächen, Bohrungen, Gewinde und Passungen. Setzen Sie die maßgeblichen Flächen auf die Zeichnung.",
      "Wir veröffentlichen nicht eine Bearbeitungstoleranz für jedes Teil. Grundlage ist die Zeichnung. Der Fertigungshinweis bestätigt, was wir sehen, und das Maßprotokoll prüft die Teile, die versandt werden.",
    ],
    sheetLink: "Blech",
    enclosureLink: "Gehäuse",
    withBefore: "Ein CNC-Teil kann allein geliefert werden oder zusammen mit",
    withMiddle: "oder einem",
    withAfter: ". Schreiben Sie in die Notizen, wenn beides eine Sendung ist.",
    gradesTitle: "Werkstoffe",
    grades: "Schreiben Sie den Werkstoff im Angebotsformular frei — zum Beispiel DC01, S235JR, 304, 316, AW-5052, AW-6082, Kupfer oder Messing. Braucht ein Drehteil einen anderen Werkstoff, nennen Sie ihn dort oder in den Notizen. Das Angebot bestätigt, ob dieser Werkstoff enthalten ist.",
    scopeTitle: "Möglichkeit",
    scope: [
      "Liegt ein Teil außerhalb der Möglichkeiten unserer Partnerwerkstätten, sagen wir das innerhalb der Angebotsfrist.",
      "Fräsen und Drehen nach Zeichnung. Komplexe mehrachsige Teile, Teile für die zertifizierte Luftfahrt oder Teile mit sehr enger Toleranz werden fallweise angeboten oder abgelehnt.",
    ],
  };
  copy.wiring = {
    title: "Kabelbäume und Kabelkonfektion",
    description:
      "Kabelbäume und Konfektion für Industrie, Fahrzeuge, Infrastruktur und Verteidigungsprogramme. Vom Prototyp bis zur Serie. Angebot in 2 Werktagen nach Ihrer Zeichnung.",
    kicker: "KABEL",
    heading: "Kabelbäume und Kabelkonfektion",
    lede: "Kabelbäume und Konfektion nach Ihrer Zeichnung — vom Einzelprototyp bis zur Wiederholserie. Das Angebot bestätigt Aufbau, Werkstoffe und Lieferzeit vor Fertigungsbeginn.",
    crumb: "Kabelbäume",
    coversTitle: "Was diese Seite umfasst",
    covers: [
      "Punkt-zu-Punkt-Kabelbäume, verzweigte Looms, Schaltschrank-Jumper und Konfektionen mit den Steckern, Kennzeichnungen und Schutzschläuchen aus Ihrer Zeichnung.",
      "Kleine Einzelstücke und größere Serien nutzen denselben Angebotsweg. Stückzahl und Jahresmenge gehören in die Anfrage, damit der Preis Erstlos und Wiederholung abbildet.",
    ],
    sectorsTitle: "Branchen, für die wir konfektionieren",
    sectors: [
      {
        title: "Verteidigungs- und Sicherheitsplattformen",
        text: "Kabelbäume für Bodensysteme, Shelter und Geräteracks, bei denen Zeichnung und Packliste den Aufbau bestimmen. Normen, Prüfungen und Dokumente, die ein Programm verlangt, stehen im Angebot, wenn Sie danach fragen — sie werden auf dieser Seite nicht erfunden.",
      },
      {
        title: "Industriemaschinen und Schaltschränke",
        text: "Maschinenlooms, Schaltschrank-Jumper und Sensorleitungen, die auf Wunsch mit Blechschutz oder Gehäuse in einer Sendung gehen.",
      },
      {
        title: "Fahrzeuge und mobile Anlagen",
        text: "Leistungs- und Signallooms für Industriefahrzeuge, mobile Anlagen und bewegliche Geräte. Umgebung und Steckerserie gehören auf die Zeichnung.",
      },
      {
        title: "Infrastruktur und Energie",
        text: "Schrank- und Feldverkabelung für Energie, bahnnahe und Infrastruktur-Schränke, wenn die Stückliste auf Ihrer Zeichnung steht.",
      },
    ],
    scaleTitle: "Vom Prototyp zur Serie",
    scale: [
      "Prototyp und Erstmuster: kurze Lose für Passung, erste Systeme und Design Freeze.",
      "Serie und Wiederholkits: dieselbe Kabelbaum-Identität über Lose hinweg, mit Stückzahl und geschätzter Jahresmenge in der Anfrage.",
    ],
    sendTitle: "Was Sie senden",
    send: [
      "Eine Kabelbaumzeichnung oder einen Schaltplan (PDF) plus Stückliste, wenn Stecker und Leitungstypen feststehen.",
      "Steckerserie, Querschnitt oder Leitungstyp, Kennzeichnungsregeln und jede Abschirmung oder Schlauchung, die vorgeschrieben ist.",
      "Stückzahl dieser Bestellung und die geschätzte Jahresmenge.",
      "Jede Prüf-, Markierungs- oder Verpackungsregel, die im Angebot stehen muss. Wird eine Norm oder ein Zertifikat verlangt, nennen Sie es in den Notizen, damit das Angebot es bestätigen oder ablehnen kann.",
    ],
    note: "Corivo veröffentlicht auf dieser Website keine feste Liste militärischer oder luftfahrttechnischer Zertifikate. Braucht Ihr Programm eine benannte Norm, Prüfung oder Dokumentenmappe, schreiben Sie das in die Anfrage. Das Angebot sagt, was enthalten ist.",
    guidesTitle: "Leitfäden und Definitionen",
    guides: [
      {
        href: "/wiring-harness-manufacturing",
        title: "Kabelbaumfertigung",
        description: "Was die Werkstatt nach Ihrer Zeichnung baut und was das Angebot bestätigt.",
      },
      {
        href: "/cable-assemblies",
        title: "Kabelkonfektion",
        description: "Einzelstränge und mehrendige Konfektionen gegenüber verzweigten Kabelbäumen.",
      },
      {
        href: "/how-to-get-a-wiring-harness-quote",
        title: "Kabelbaum-Angebot anfragen",
        description: "Checkliste für Zeichnung, Stückliste, Menge und Prüfungen.",
      },
      {
        href: "/what-is-a-wiring-harness",
        title: "Was ist ein Kabelbaum?",
        description: "Klare Definition für Einkäufer und Ingenieure.",
      },
      {
        href: "/glossary-wiring-harness",
        title: "Kabelbaum (Glossar)",
        description: "Kurzer Glossareintrag zu Kabelbaum, Loom und verwandten Begriffen.",
      },
    ],
  };
  copy.quotePage = {
    title: "Angebot anfragen",
    description: "Senden Sie eine Zeichnung oder eine kurze Beschreibung, den Werkstoff, die Stückzahl und die Jahresmenge. Corivo antwortet innerhalb von 2 Werktagen mit Preis, Lieferzeit und Fertigungshinweis.",
    kicker: "ANFRAGE",
    heading: "Angebot anfragen",
    lede: "Fügen Sie eine Zeichnung oder eine kurze Beschreibung, den Werkstoff, die Stückzahl und die Jahresmenge hinzu. Eine vollständige Anfrage wird innerhalb von 2 Werktagen mit Preis, Lieferzeit und Fertigungshinweis beantwortet.",
    crumb: "Angebot anfragen",
  };
  copy.thanks = {
    title: "Anfrage eingegangen",
    description: "Ihre Corivo-Angebotsanfrage ist eingegangen.",
    kicker: "ANFRAGE EINGEGANGEN",
    heading: "Anfrage eingegangen",
    body: "Wir haben die Anfrage. Sie erhalten innerhalb von 2 Werktagen eine Antwort mit Preis, Lieferzeit und Fertigungshinweis. Kann eine Datei nicht gelesen werden, schreiben wir an die angegebene E-Mail und bitten um eine weitere Kopie. Die 2 Werktage beginnen, wenn die Zeichnung lesbar ist.",
    reference: "Referenz",
    referenceMissing: "steht in der Bestätigungs-E-Mail",
    back: "Zur Startseite",
  };
  copy.missing = {
    title: "Diese Seite steht nicht auf der Zeichnung.",
    body: "Die Adresse passt zu keiner Seite dieser Website.",
    home: "Startseite",
    quote: "Angebot anfragen",
  };
  copy.imprint = {
    title: "Impressum",
    description: "Rechtliche Identität und Kontaktdaten des Betreibers der Corivo-Website.",
    kicker: "RECHTLICHES",
    heading: "Impressum",
    lede: "Identität des Betreibers dieser Website. Eine Zeile „Noch nicht veröffentlicht“ ist in der Website-Konfiguration nicht gesetzt. Sie ist keine erfundene Adresse.",
    crumb: "Impressum",
    labels: ["Firmenname", "Adresse", "Postleitzahl", "Ort", "Land", "Register", "USt-IdNr.", "Vertreten durch", "E-Mail", "Telefon"],
    closing: "Corivo liefert Blechteile, Gehäuse und CNC-Teile und versendet weltweit. Diese Website gibt es auf Englisch, Deutsch und Türkisch.",
  };
  copy.privacy = {
    ...copy.privacy,
    title: "Datenschutz",
    description: "Wie Corivo Angebotsanfragen, Zeichnungen, Analyse-Cookies und die Rechte der Personen behandelt, die eine Anfrage senden.",
    kicker: "RECHTLICHES",
    heading: "Datenschutz",
    lede: "Diese Seite beschreibt, was das Angebotsformular erfasst, warum es aufbewahrt wird und wie Zeichnungen behandelt werden. Stand 24. November 2026.",
    crumb: "Datenschutz",
    updated: "Zuletzt aktualisiert",
    updatedOn: "24. November 2026",
    who: "Wer verantwortlich ist",
    controller: "ist Verantwortlicher für Anfragen, die über diese Website gesendet werden.",
    emailLead: "Datenschutzanfragen gehen an",
    noEmail: "Solange keine Kontakt-E-Mail veröffentlicht ist, senden Sie eine Datenschutzanfrage über das Angebotsformular und schreiben Sie „Datenschutzanfrage“ in die Notizen.",
    collectTitle: "Was wir erfassen",
    collect: [
      "Name, Firma, E-Mail und Land.",
      "Werkstoff, Dicke wenn Sie sie senden, Stückzahl, geschätzte Jahresmenge, ein Lieferdatum oder ein flexibles Datum, und Notizen.",
      "Zeichnungsdateien, die Sie hochladen (DXF, DWG, STEP oder PDF).",
      "Die Seite, von der Sie gesendet haben, UTM-Parameter und die verweisende URL, wenn der Browser sie liefert.",
      "Ein gesalzener Hash der IP-Adresse, nur um wiederholte Sendungen zu begrenzen. Die rohe IP-Adresse wird nicht gespeichert.",
    ],
    whyTitle: "Warum",
    why: "Wir nutzen die Anfrage, um ein Angebot zu erstellen, und wenn Sie bestellen, um die Teile zu fertigen, zu versenden und ein späteres Los oder eine Beanstandung zu bearbeiten. Das sind Schritte zu einem Vertrag. Der IP-Hash ist ein berechtigtes Interesse, das Formular nutzbar zu halten. Analyse, wenn Sie sie annehmen, beruht auf Einwilligung. Sie können die Analyse ablehnen und trotzdem eine Angebotsanfrage senden.",
    howLongTitle: "Wie lange",
    howLong: "Anfragedatensätze und Zeichnungen werden aufbewahrt, damit wir anbieten, fertigen und auf eine Angebotsreferenz zurückkommen können. Sie können uns bitten, eine Anfrage zu löschen, aus der kein Auftrag wurde. Datensätze, aus denen ein Auftrag wurde, bleiben so lange, wie Auftrag, Rechnung und eine Beanstandung zu den Teilen es verlangen.",
    storageTitle: "Wie wir speichern",
    storage:
      "Wir verkaufen Anfragedaten nicht. Anfragedetails und Zeichnungen liegen in einem privaten System, das nur zur Angebotserstellung und, wenn Sie bestellen, zur Fertigung genutzt wird. Zeichnungen werden nicht auf einer öffentlichen Seite veröffentlicht. Interne Download-Links für Zeichnungen laufen, wenn sie genutzt werden, nach sieben Tagen ab.",
    cookiesTitle: "Cookies und Speicher im Browser",
    cookies:
      "Das Angebotsformular setzt kein Analyse-Cookie. Optionale Analyse bleibt aus, bis Sie zustimmen. Die Wahl liegt im lokalen Speicher unter corivo-consent. UTM-Parameter und der externe Verweis liegen im Sitzungsspeicher, damit sie am Formular hängen, wenn Sie zuerst eine andere Seite öffnen. Die Danke-Seite liest die Angebotsreferenz aus dem Sitzungsspeicher.",
    analyticsOff: "Analyse ist auf dieser Website nicht eingeschaltet, deshalb wird kein Analyse-Cookie gesetzt.",
    choice: "Aktuelle Wahl",
    choiceUnset: "nicht gesetzt",
    choiceAccepted: "angenommen",
    choiceRejected: "abgelehnt",
    accept: "Analyse annehmen",
    reject: "Ablehnen",
    banner: "Optionale Analyse bleibt aus, bis Sie annehmen. Das Angebotsformular braucht dieses Cookie nicht.",
    rightsTitle: "Ihre Rechte",
    rights: "Sie können Auskunft, Berichtigung, Löschung, Einschränkung oder eine Kopie der Anfragedaten verlangen und der Verarbeitung auf Basis berechtigten Interesses widersprechen. Sie können die Einwilligung zur Analyse widerrufen, ohne eine schon gesendete Angebotsanfrage zu berühren. Sie können sich auch bei der Aufsichtsbehörde beschweren, wo Sie leben oder arbeiten, oder wo der Verantwortliche niedergelassen ist.",
  };
  copy.terms = {
    title: "Bedingungen",
    description: "Bedingungen für Corivo-Angebote: Zeichnungen, der Fertigungshinweis, Anzahlung und Restbetrag, EXW, FCA, DAP und abweichende Teile.",
    kicker: "RECHTLICHES",
    heading: "Bedingungen",
    lede: "Diese Bedingungen gelten für die Website und den Angebotsprozess. Ein angenommenes Angebot bestimmt Preis, Datum, Incoterm und jede darauf geschriebene Ausnahme. Stand 21. November 2026.",
    crumb: "Bedingungen",
    updated: "Zuletzt aktualisiert",
    sections: [
      { title: "Die Website", body: "Die Website beschreibt, wie ein Angebot für Blechteile, Gehäuse und CNC-Teile angefragt wird. Sie listet keine Preise und nimmt keine Zahlung an. Ein Formular zu senden ist eine Angebotsanfrage, kein Auftrag." },
      { title: "Angebote", body: "Eine vollständige Anfrage enthält eine Zeichnung oder eine Beschreibung des Teils, eine geschäftliche E-Mail, Werkstoff, Stückzahl, geschätzte Jahresmenge, Name und Firma. Dicke und Lieferdatum sind optional. Wir antworten innerhalb von 2 Werktagen auf eine vollständige Anfrage. Ist eine Zeichnung angehängt und nicht lesbar, beginnen die 2 Werktage, wenn die Zeichnung lesbar ist. Die Antwort enthält einen Preis, eine Fertigungszeit und einen Fertigungshinweis. Das Datum, bis zu dem das Angebot offen bleibt, steht auf dem Angebot." },
      { title: "Ihre Zeichnung", body: "Sie sind verantwortlich für die Zeichnung, den Werkstoff und die Maße, die Sie senden. Sagen Sie uns, wenn eine Datei ersetzt wurde. Wir nutzen die Dateien für das Angebot und, wenn Sie bestellen, für die Fertigung. Wir veröffentlichen sie nicht. Eine NDA gibt es auf Anfrage, bevor Sie Fertigungsdateien senden." },
      { title: "Fertigungshinweis", body: "Der Hinweis markiert, was wir sehen: eine Biegung, eine Schweißnaht, ein fehlendes Maß oder eine Beschichtung. Er ist keine vollständige Konstruktionsprüfung und verschiebt die Konstruktionsverantwortung nicht auf uns. Die Fertigung einer Ausnahme beginnt erst, nachdem Sie das Angebot einschließlich des Hinweises schriftlich annehmen." },
      { title: "Auftrag und Zahlung", body: "Ein Auftrag entsteht, wenn beide Seiten das Angebot schriftlich annehmen. Die Zahlung ist eine Anzahlung vor Fertigungsbeginn und der Restbetrag vor dem Versand. Beträge und Währung stehen im Angebot. Die Ware bleibt beim Verkäufer, bis die vereinbarten Zahlungen eingegangen sind. Diese Website nimmt keine Kartenzahlung an." },
      { title: "Lieferung", body: "Der Incoterm ist EXW, FCA oder DAP, wie auf dem Angebot gedruckt, einschließlich des benannten Orts. EXW: Sie holen ab. FCA: die Ware wird am benannten Ort an den benannten Frachtführer übergeben. DAP: wir liefern an den benannten Ort, und Sie erledigen Einfuhrabfertigung und Zoll. Das Risiko folgt diesem Incoterm." },
      { title: "Prüfung und Teile, die nicht passen", body: "Jede Sendung enthält ein Maßprotokoll und Fotos. Ein Werkstoffzeugnis wird gesendet, wenn der Auftrag danach fragt. Passen Teile nicht zur angenommenen Zeichnung oder zu den Ausnahmen im Fertigungshinweis, schreiben Sie uns mit Angebotsreferenz, Fotos und dem Unterschied. Wir prüfen das und vereinbaren Nachfertigung, Nacharbeit oder eine Gutschrift für die abweichenden Teile. Transportschaden wird nach dem Incoterm im Angebot behandelt." },
      { title: "Haftung", body: "Die Haftung des Verkäufers für einen Anspruch zu den Teilen ist auf den Preis der betroffenen Teile im Auftrag begrenzt, außer wo das Gesetz diese Grenze nicht zulässt. Nichts auf dieser Website ist eine Zusage, dass ein Teil für eine bestimmte Maschine geeignet ist, es sei denn, das angenommene Angebot sagt das." },
      { title: "Recht", body: "Der Firmenname des Verkäufers, das anwendbare Recht und die Gerichte stehen auf der Auftragsbestätigung." },
    ],
  };
  copy.tables = {
    material: {
      caption: "HÄUFIGE WERKSTOFFE (FREI EINTRAGEN)",
      columns: ["Werkstoff", "Norm", "Form", "Hinweis für die Anfrage"],
      rows: [
        ["DC01", "EN 10130", "Kaltgewalztes Stahlblech", "Nennen Sie die Dicke in Millimetern."],
        ["S235JR / S355JR", "EN 10025-2", "Baustahl / Blech", "Rahmen, Gestelle und dickeres Blech."],
        ["Verzinkt", "EN 10346", "Zinkbeschichtetes Stahlblech", "Auflage nennen, wenn nötig, zum Beispiel Z275."],
        ["304 / 1.4301", "EN 10088", "Edelstahlblech oder -stab", "Umgebung in den Notizen beschreiben."],
        ["316 / 1.4401", "EN 10088", "Edelstahlblech oder -stab", "Wenn 304 nicht die richtige Korrosionswahl ist."],
        ["430 / 1.4016", "EN 10088", "Ferritischer Edelstahl", "Oft für Geräte- und Zierteile."],
        ["AW-5052 / AW-5754", "EN 485", "Aluminiumblech", "Zustand nennen, wenn nötig; sonst im Angebot bestätigt."],
        ["AW-6082", "EN 755", "Aluminiumstab / -platte", "Häufig für CNC-Fräs- und Drehteile."],
        ["Kupfer / Messing", "—", "Blech, Stab oder Band", "Legierung im Formular nennen, wenn bekannt."],
        ["Kabel / Ader", "Nach Zeichnung", "Kabelbaum und Konfektion", "Leiter, Isolation und Steckerserie nennen."],
      ],
    },
    tolerance: {
      caption: "TOLERANZGRUNDLAGE",
      columns: ["Verfahren", "Grundlage", "Wo es bestätigt wird"],
      rows: [
        ["Lasergeschnittenes Profil", "Nach Ihrer Zeichnung", "Fertigungshinweis im Angebot"],
        ["Biegewinkel und Schenkel", "Nach Ihrer Zeichnung", "Fertigungshinweis im Angebot"],
        ["Lochlage", "Nach Ihrer Zeichnung", "Maßprotokoll mit der Sendung"],
        ["Schweißbaugruppe", "Nach Ihrer Zeichnung", "Verzugsrisiken vor der Fertigung genannt"],
        ["Pulverbeschichtung", "Nach der vereinbarten Oberfläche", "Farbe und Oberfläche im Angebot"],
        ["CNC-Bearbeitung", "Nach Ihrer Zeichnung", "Fertigungshinweis, dann das Maßprotokoll"],
      ],
    },
    finish: {
      caption: "GEHÄUSEOBERFLÄCHEN",
      columns: ["Oberfläche", "Was anzugeben ist", "Bestätigt auf"],
      rows: [
        ["Walzblank / wie geschweißt", "Sagen Sie, wenn Flächen unbeschichtet bleiben müssen", "Angebot"],
        ["Pulverbeschichtung", "RAL-Farbe und Oberfläche, glatt oder strukturiert", "Angebot"],
        ["Abgeklebte Bereiche", "Gewinde, Erdungspunkte, Anlageflächen", "Angebot"],
        ["Verzinkter Grundwerkstoff", "Auflagenklasse, wenn Sie eine brauchen", "Angebot"],
      ],
    },
    cnc: {
      caption: "CNC-BEARBEITUNG",
      columns: ["Verfahren", "Was wir anbieten", "Senden Sie"],
      rows: [
        ["Fräsen", "Prismatische Teile, Taschen, Flächen und Bohrungen", "STEP und ein PDF"],
        ["Drehen", "Rundteile", "STEP und ein PDF"],
        ["Gewinde und Passungen", "Die Angabe auf der Zeichnung", "Die Zeichnung, keine mündliche Passung"],
        ["Mit Blech oder einem Gehäuse", "Dieselbe Anfrage, wenn die Notizen das sagen", "Den Zeichnungssatz"],
      ],
    },
    enquiry: {
      caption: "WAS DAS FORMULAR FRAGT",
      columns: ["Feld", "Einheit", "Warum wir fragen"],
      rows: [
        ["Werkstoff", "Freitext (Sorte, Legierung oder Kabeltyp)", "Damit das Angebot den richtigen Werkstoff bepreist"],
        ["Dicke", "Millimeter, optional", "Damit die Zuschnittdicke nicht aus einem PDF geraten wird, wenn Sie sie kennen"],
        ["Stückzahl", "Teile dieser Bestellung", "Damit das Los als Los bepreist wird"],
        ["Geschätzte Jahresmenge", "Teile über zwölf Monate, oder noch nicht bekannt", "Damit ein Wiederholpreis geprüft werden kann"],
        ["Lieferdatum", "Kalenderdatum oder flexibel", "Damit die Lieferzeit dagegen geprüft werden kann, wenn Sie ein Datum haben"],
      ],
    },
    sheetCapabilities: {
      caption: "MÖGLICHKEITEN",
      columns: ["Punkt", "Wert"],
      rows: [
        ["Dickenbereich", ""],
        ["Maximale Tafelgröße", ""],
        ["Oberflächen", ""],
      ],
    },
    enclosureCapabilities: {
      caption: "MÖGLICHKEITEN",
      columns: ["Punkt", "Wert"],
      rows: [
        ["Dickenbereich", ""],
        ["Maximale Tafelgröße", ""],
        ["Oberflächen", ""],
      ],
    },
  };
  copy.form = {
    title: "Angebot anfragen",
    window: "2 WERKTAGE",
    intro: "Preis, Lieferzeit und Fertigungshinweis innerhalb von 2 Werktagen.",
    requiredNote: "Eine Zeichnung oder eine kurze Teilbeschreibung ist nötig.",
    honeypot: "Dieses Feld leer lassen",
    drawings: "Zeichnungen",
    drawingsHint: "DXF, DWG, STEP oder PDF · bis zu 8 Dateien, je 20 MB",
    choose: "Dateien wählen",
    drop: "Oder Dateien hier ablegen",
    remove: "Entfernen",
    notes: "Notizen",
    notesHint: "Ohne Zeichnung das Teil beschreiben. RAL, Beschläge, Schweißhinweise oder NDA-Bitte hier.",
    email: "Geschäftliche E-Mail",
    material: "Werkstoff",
    materialHint: "Sorte, Legierung oder Kabeltyp eintragen. Die Beispiele unten füllen das Feld; danach frei bearbeiten. Gemischte Werkstoffe in die Notizen.",
    materialPlaceholder: "z. B. DC01 2 mm, Edelstahl 316, AW-6082 oder FLRY 0,75 mm²",
    materialExamples: ["DC01", "S235JR", "Verzinkt Z275", "Edelstahl 304", "Edelstahl 316", "AW-5052", "AW-6082", "Kupfer", "Messing", "Kabelbaum"],
    quantity: "Stückzahl (diese Bestellung)",
    quantityHint: "Teile in diesem Los.",
    annual: "Geschätzte Jahresmenge",
    annualHint: "Erwartete Stückzahl über zwölf Monate.",
    annualUnknown: "Weiß ich noch nicht",
    name: "Name",
    nameHint: "An wen wir antworten sollen.",
    company: "Firma",
    country: "Land",
    countryPlaceholder: "Land wählen",
    countryFocus: "Schwerpunkt",
    countryOther: "Andere",
    thickness: "Dicke (mm)",
    thicknessHint: "Leer lassen, wenn die Zeichnung sie nennt.",
    delivery: "Lieferdatum",
    deliveryHint: "Die Lieferzeit wird im Angebot bestätigt.",
    flexible: "Flexibel",
    optional: "optional",
    optionalDetails: "Optionale Angaben",
    stepPart: "Teil",
    stepSpecs: "Daten",
    stepContact: "Kontakt",
    continue: "Weiter",
    back: "Zurück",
    submit: "Angebot anfragen",
    sending: "Wird gesendet…",
    privacyBefore: "Zeichnungen liegen in einem privaten Dateispeicher und werden für das Angebot genutzt.",
    noscript: "Dieses Formular lädt Zeichnungen aus dem Browser und braucht JavaScript.",
    noscriptEmail: "Wenn JavaScript fehlt, senden Sie die Zeichnung an",
    checking: "Die Anfrage wird geprüft.",
    uploading: "Wird hochgeladen",
    sendingStatus: "Die Anfrage wird gesendet.",
    added: "hinzugefügt",
    noneAdded: "Keine Datei hinzugefügt.",
    removed: "Datei entfernt.",
    inboxLater: "Das Angebots-Postfach ist noch nicht eingerichtet. Versuchen Sie es später erneut.",
    inboxEmail: "Das Angebots-Postfach ist noch nicht eingerichtet. Senden Sie die Zeichnung an",
    countries: countriesDe,
  };
}
