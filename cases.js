/* AKTENZEICHEN - Falldaten. Alle Angaben aus oeffentlichen Gerichts- und Presseinformationen. */
window.CASES = [
 {
  "id": "de-zehlendorf-2024",
  "land": "Deutschland",
  "title": "Die geschützte Wohnung",
  "subtitle": "Femizid in Berlin-Zehlendorf",
  "file": "LG Berlin I · 535 Ks 9/24",
  "place": "Berlin-Zehlendorf",
  "date": "28. August 2024",
  "year": 2024,
  "court": "Landgericht Berlin I",
  "difficulty": 1,
  "perpCount": 1,
  "teaser": "Eine Frau stirbt vor einer Wohnung, deren Adresse niemand kennen sollte. Die Frage ist nicht, wer sie fand — sondern wer sie fand, obwohl es unmöglich war.",
  "tags": [
   "Berlin-Zehlendorf",
   "28.08.2024",
   "Messerangriff",
   "Nebenklage: 6 Angehörige"
  ],
  "victim": {
   "name": "Die 36-jährige Mutter von vier Kindern",
   "dossier": "Über das Opfer ist aus den Gerichtsdokumenten und der Berichterstattung ein klares Bild überliefert, auch wenn die deutsche Presse ihren Namen nie veröffentlicht hat. Sie war 36 Jahre alt und Mutter von vier Kindern. Verheiratet war sie mit einem 1974 geborenen Mann libanesischer Herkunft. Die Ehe war über Jahre von häuslicher Gewalt geprägt — mehrfach, so die Anklage, kam es zu Übergriffen. 2020 trennte sie sich von ihm, 2022 wurde die Ehe geschieden. Ein Familiengericht sprach ihr das Sorgerecht für alle vier gemeinsamen Kinder zu und wies ihr die Ehewohnung zu. Sie lebte zunächst weiter in Berlin-Neukölln. Was danach folgte, ist als Chronik dokumentierter Schutzversuche zu lesen: Sie erwirkte mehrere Anordnungen nach dem Gewaltschutzgesetz. Sie erstattete Anzeigen. Ihr Ex-Mann wurde in drei getrennten Strafverfahren zu Geldstrafen verurteilt — wegen Bedrohung, wegen Verstoßes gegen das Gewaltschutzgesetz und wegen Körperverletzung. Keine dieser Maßnahmen hielt ihn auf. Schließlich gab sie die Neuköllner Wohnung auf und zog mit den vier Kindern in eine geschützte Wohnung im Süden Berlins, deren Anschrift geheim gehalten wurde. Ihre Eltern, ihre Geschwister und ihre Kinder traten im späteren Mordprozess als Nebenkläger auf.",
   "lastDay": "Am Abend des 28. August 2024 hielt sie sich in der Nähe ihrer neuen Wohnung in Berlin-Zehlendorf auf. Es war ein gewöhnlicher Sommerabend in einer ruhigen Wohnstraße. Was dann geschah, spielte sich vor mehreren Zeugen ab: Ein Mann brachte sie gewaltsam zu Boden und schlug unter lauten Beleidigungen und Drohungen auf sie ein. Nachbarn wurden aufmerksam, öffneten Fenster, riefen hinunter, sie würden die Polizei rufen. Der Angriff hörte nicht auf. Der Frau gelang es, sich aufzurappeln und wegzulaufen — er holte sie ein. Eine Passantin lief hinzu und beugte sich später schützend über die am Boden liegende Frau. Als Notärzte und Polizei eintrafen, war sie nicht mehr zu retten. Der Tatverdächtige stand noch am Ort. Er hatte nicht versucht zu fliehen."
  },
  "intro": [
   "An einem Sommerabend im August 2024 wird in einer Wohnstraße im Berliner Südwesten eine 36-jährige Frau angegriffen und stirbt noch am Tatort. Sie ist Mutter von vier Kindern.",
   "Die Adresse, vor der sie gefunden wird, ist keine gewöhnliche: Sie war geheim gehalten. Die Frau war erst wenige Monate zuvor hierher gezogen — aus einem anderen Bezirk, mit ihren Kindern, unter behördlichen Schutzmaßnahmen.",
   "Für die Ermittler ist die Ausgangslage ungewöhnlich klar und zugleich verstörend: Es gibt Augenzeugen, es gibt einen Mann vor Ort — und es gibt die Frage, wie jemand eine Adresse finden konnte, die selbst enge Bekannte nicht kannten."
  ],
  "suspects": [
   {
    "id": "ex",
    "name": "Der geschiedene Ehemann (50)",
    "init": "E",
    "role": "Ex-Mann, seit 2022 geschieden",
    "bio": "Jahrgang 1974, libanesischer Herkunft, Vater der vier gemeinsamen Kinder. Nach der Scheidung 2022 verlor er das Sorgerecht und die Ehewohnung. Gegen ihn liefen mehrere Gewaltschutzanordnungen; er wurde dreimal zu Geldstrafen verurteilt. Gegen ihn spricht ein dokumentiertes Muster von Nachstellung und Gewalt. Für ihn spricht zunächst nur: Er hätte die geheime Adresse gar nicht kennen dürfen."
   },
   {
    "id": "unk",
    "name": "Ein unbekannter Angreifer",
    "init": "?",
    "role": "Raubüberfall oder Zufallstat",
    "bio": "Die naheliegendste Erklärung für eine Gewalttat auf offener Straße. Ein Straßenraub, eine Eskalation zwischen Fremden, eine Verwechslung. Dafür spricht der öffentliche Tatort. Dagegen spricht, dass ein Zufallstäter kaum ausgerechnet vor der einen geheim gehaltenen Adresse zuschlägt."
   },
   {
    "id": "nb",
    "name": "Ein Nachbar aus dem Haus",
    "init": "N",
    "role": "Anwohner, wurde Zeuge",
    "bio": "Mehrere Bewohner des Hauses wurden auf den Vorfall aufmerksam und griffen verbal ein. Anwohner sind in solchen Fällen immer auch Personen, die die Wohnsituation des Opfers kannten — und die einzigen, die wussten, dass hier jemand unter Schutz lebte."
   },
   {
    "id": "zeug",
    "name": "Die hinzugeeilte Passantin",
    "init": "P",
    "role": "Ersthelferin am Tatort",
    "bio": "Eine Frau lief während des Angriffs hinzu und beugte sich später schützend über das Opfer. Sie ist die Person, die dem Geschehen am nächsten war — und damit auch die Person, die am meisten gesehen hat."
   },
   {
    "id": "neu",
    "name": "Ein neuer Partner",
    "init": "B",
    "role": "aus dem Umfeld nach der Trennung",
    "bio": "Nach einer Trennung entsteht ein neues Umfeld. Ein neuer Partner wäre eine der wenigen Personen, denen das Opfer ihre geschützte Adresse anvertraut haben könnte — und in Beziehungstaten statistisch eine relevante Größe."
   },
   {
    "id": "fam",
    "name": "Ein Angehöriger des Ex-Mannes",
    "init": "A",
    "role": "Familie der Gegenseite",
    "bio": "In hochkonflikthaften Trennungen mit Sorgerechtsstreit greifen gelegentlich Angehörige ein. Der Ex-Mann hatte Familie in Berlin; die vier Kinder verbanden beide Familien dauerhaft miteinander."
   }
  ],
  "truth": {
   "taeter": [
    "ex"
   ],
   "helfer": []
  },
  "policeTrack": [
   {
    "after": 1,
    "focus": "Gewalttat mit unklarem Hintergrund",
    "note": "Ein Toter auf offener Straße, Zeugen vorhanden, ein Mann vor Ort — Motiv völlig offen."
   },
   {
    "after": 2,
    "focus": "Kein Raub, sondern Beziehungstat",
    "note": "Das Verletzungsbild spricht gegen einen flüchtigen Überfall."
   },
   {
    "after": 3,
    "focus": "Das Umfeld der Trennung",
    "note": "Die Schutzwohnung verschiebt den Fokus schlagartig auf Personen, vor denen das Opfer geschützt werden sollte."
   },
   {
    "after": 4,
    "focus": "Der geschiedene Ehemann",
    "note": "Die Aktenlage liefert ein über Jahre dokumentiertes Gefährdungsprofil."
   },
   {
    "after": 6,
    "focus": "Dringender Tatverdacht",
    "note": "Zeugenaussagen und die Äußerungen bei der Festnahme lassen keine andere Deutung mehr zu."
   }
  ],
  "clues": [
   {
    "cat": "tatort",
    "label": "Tatort",
    "title": "Abend des 28. August — Gehweg vor dem Haus",
    "text": "An einem Sommerabend wird vor einem Wohnhaus in Berlin-Zehlendorf eine 36-jährige Frau angegriffen und stirbt noch am Ort. Mehrere Anwohner waren während des Geschehens auf den Vorfall aufmerksam geworden und hatten laut angekündigt, die Polizei zu rufen. Als Notärzte und Beamte eintreffen, ist der Tatverdächtige noch anwesend — er wird unmittelbar am Tatort festgenommen und hat nicht versucht, sich zu entfernen. Ungewöhnlich ist die Konstellation: Eine Gewalttat mit tödlichem Ausgang, die sich vor den Augen mehrerer Zeugen abspielt und bei der der Angreifer weder flieht noch die Tat leugnet. Für die Ermittler stellt sich damit nicht die klassische Frage nach dem Wer, sondern sofort die nach dem Warum — und nach der Vorgeschichte.",
    "src": "Der Tagesspiegel, 27.01.2025; BGH-Pressemitteilung Nr. 165/2025",
    "url": "https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2025/2025165.html"
   },
   {
    "cat": "forensik",
    "label": "Rechtsmedizin",
    "title": "Drei Stiche — einer ins Herz",
    "text": "Die Obduktion ergibt drei wuchtige Messerstiche in die Brust. Ein Stich trifft das Herz und ist tödlich. Hinzu kommen Verletzungen aus vorausgegangenen Schlägen sowie Spuren von Tritten gegen den Kopf. Das ist kein Verletzungsbild, das zu einem flüchtigen Überfall passt: Ein Straßenräuber sticht nicht dreimal gezielt in den Brustkorb und tritt anschließend gegen den Kopf eines wehrlosen Opfers. Die Rechtsmedizin ordnet die Verletzungen zeitlich: erst Schläge, dann eine Unterbrechung, dann die Stiche. Dazwischen liegt eine Phase, in der die Frau am Leben und in Bewegung war. Wer immer sie angriff, hatte Zeit — und nutzte sie. Ein Raubmotiv scheidet damit praktisch aus.",
    "src": "Anklage der Staatsanwaltschaft Berlin; BGH Nr. 165/2025",
    "url": "https://www.lto.de/recht/nachrichten/n/bgh-femizid-berlin-zehlendorf-lebenslange-haft"
   },
   {
    "cat": "dokument",
    "label": "Meldedaten",
    "title": "Eine Adresse, die niemand kennen sollte",
    "text": "Die Getötete wohnte in einer geschützten Wohnung. Ihre Anschrift wurde bewusst geheim gehalten — eine Maßnahme, die Behörden nur ergreifen, wenn eine konkrete, benannte Gefährdung vorliegt. Bis Anfang des Jahres hatte sie mit ihren vier Kindern in Berlin-Neukölln gelebt; diese Wohnung musste sie aufgeben. Dieser Umstand verändert die Ermittlungsrichtung grundlegend. Wer vor einem Unbekannten flieht, zieht nicht um — man kann vor einem Unbekannten nirgendwohin fliehen. Ein geheim gehaltener Wohnsitz richtet sich immer gegen eine konkrete, namentlich bekannte Person. Die entscheidende Frage lautet damit nicht mehr, wer ein Motiv hatte, sondern: Wer konnte diese Adresse überhaupt herausfinden?",
    "src": "BGH-Pressemitteilung Nr. 165/2025",
    "url": "https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2025/2025165.html",
    "sketch": "<svg viewBox=\"0 0 400 120\"><g font-family=\"Courier New\" font-size=\"9\" fill=\"#5a5245\"><rect x=\"14\" y=\"34\" width=\"86\" height=\"52\" fill=\"none\" stroke=\"#8c8271\" stroke-width=\"1.4\"/><text x=\"20\" y=\"26\">WOHNUNG NEUKÖLLN</text><text x=\"24\" y=\"60\" font-size=\"8\">aufgegeben nach</text><text x=\"24\" y=\"72\" font-size=\"8\">Bedrohungen</text><path d=\"M108 60 h150\" stroke=\"#b01e28\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><path d=\"M252 55 l8 5 -8 5\" fill=\"#b01e28\"/><text x=\"138\" y=\"50\" fill=\"#b01e28\" font-size=\"8\">UMZUG · GEHEIM</text><rect x=\"268\" y=\"34\" width=\"112\" height=\"52\" fill=\"none\" stroke=\"#b01e28\" stroke-width=\"1.8\"/><text x=\"272\" y=\"26\" fill=\"#b01e28\">SCHUTZWOHNUNG</text><text x=\"278\" y=\"60\" font-size=\"8\">Zehlendorf</text><text x=\"278\" y=\"72\" font-size=\"8\">4 Kinder</text><text x=\"268\" y=\"103\" font-size=\"8\" fill=\"#b01e28\">Tatort 28.08.2024</text></g></svg>"
   },
   {
    "cat": "dokument",
    "label": "Aktenauszug",
    "title": "Vier Verfahren, drei Verurteilungen",
    "text": "Die Frau hatte sich 2020 von ihrem Mann getrennt und 2022 scheiden lassen. Ein Familiengericht sprach ihr das Sorgerecht für die vier gemeinsamen Kinder zu und wies ihr die Ehewohnung zu. In den Jahren danach erwirkte sie gegen ihren Ex-Mann mehrere Anordnungen nach dem Gewaltschutzgesetz. In drei getrennten Strafverfahren war er bereits verurteilt worden — zu Geldstrafen wegen Bedrohung, wegen Verstoßes gegen das Gewaltschutzgesetz und wegen Körperverletzung. Die zuletzt erwirkte Schutzanordnung ignorierte er erneut. Damit liegt erstmals ein Name in der Akte, der drei Dinge zugleich erfüllt: ein über Jahre dokumentiertes Gewaltmuster, ein handfestes Motiv durch den Verlust von Kindern und Wohnung — und die theoretische Möglichkeit, über die gemeinsamen Kinder an die geheime Adresse zu gelangen.",
    "src": "BGH-Pressemitteilung Nr. 165/2025",
    "url": "https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2025/2025165.html"
   },
   {
    "cat": "zeuge",
    "label": "Zeugenaussage",
    "title": "„Wir rufen die Polizei!“",
    "text": "Nachbarn werden auf einen Vorfall vor dem Haus aufmerksam: Ein Mann bringt die Frau gewaltsam zu Boden und schlägt unter Beleidigungen und Drohungen kraftvoll auf sie ein. Mehrere Anwohner rufen ihm zu, dass sie die Polizei alarmieren. Der Angriff hört nicht auf. Eine Zeugin läuft hinzu und beugt sich später schützend über die am Boden liegende Frau. Für die spätere rechtliche Bewertung ist dieser Moment zentral: Der Angreifer wusste, dass er beobachtet wurde, dass Zeugen die Polizei riefen und dass eine fremde Frau eingriff — und setzte den Angriff trotzdem fort. Wer unter diesen Umständen weitermacht, handelt nicht im Affekt und nicht aus Panik. Er handelt, weil ihm gleichgültig ist, wer zusieht.",
    "quote": "Trotz verzweifelter Rufe von Nachbarn und einer herbeieilenden Zeugin ließ sich der Angeklagte nicht aufhalten.",
    "src": "Feststellungen des LG Berlin I, wiedergegeben in BGH Nr. 165/2025",
    "url": "https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2025/2025165.html"
   },
   {
    "cat": "verhoer",
    "label": "Festnahme",
    "title": "Was er den Beamten sagte",
    "text": "Der Festgenommene bestreitet nichts. Gegenüber den eintreffenden Notärzten und Polizeibeamten erklärt er, es sei sein gutes Recht gewesen, seine Ex-Frau zu töten. Bei der Festnahme fällt zudem der Satz, sie habe nicht verdient zu leben, es sei um seine Ehre gegangen. Diese Äußerungen sind aus zwei Gründen bedeutsam. Erstens beseitigen sie jeden Zweifel an der Täterschaft — der Mann identifiziert das Opfer selbst als seine Ex-Frau. Zweitens liefern sie das Motiv gleich mit: nicht Streit, nicht Eifersucht im Moment, sondern ein behaupteter Anspruch darauf, über ihr Leben zu verfügen. Genau daran wird die Kammer später das Mordmerkmal der niedrigen Beweggründe festmachen.",
    "quote": "Sie habe nicht verdient zu leben, es sei um seine Ehre gegangen.",
    "src": "Anklage der Staatsanwaltschaft Berlin, zitiert im Tagesspiegel 27.01.2025",
    "url": "https://www.tagesspiegel.de/berlin/femizid-in-berlin-zehlendorf-frau-traf-stich-ins-herz--ex-mann-wegen-mordes-vor-gericht-13090762.html"
   },
   {
    "cat": "motiv",
    "label": "Tatablauf",
    "title": "Sie riss sich los — er holte sie ein",
    "text": "Nach Schlägen und Tritten gelingt es der Frau zunächst, sich aufzurappeln und wegzulaufen. Der Angreifer holt sie ein und attackiert sie ein zweites Mal. Erst dann kommt das Messer zum Einsatz. Das Gericht wird darin später den entscheidenden Punkt sehen: den Moment, in dem aus Misshandlung ein Tötungsentschluss wurde — gefasst spätestens dann, als klar war, dass Zeugen die Polizei holten. Der Angeklagte wusste in diesem Augenblick, dass er ohnehin belangt werden würde. Statt zu fliehen, entschied er sich, sie zu töten. Sie sollte, so die spätere Urteilsbegründung, mit ihrem Leben dafür büßen, dass sie sich hatte scheiden lassen, er das Sorgerecht verloren hatte und strafrechtlich verurteilt worden war.",
    "src": "Anklageschrift; BGH Nr. 165/2025",
    "url": "https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2025/2025165.html"
   },
   {
    "cat": "prozess",
    "label": "Prozess",
    "title": "Anklage: Femizid — Verteidigung: kein Mordmerkmal",
    "text": "Die Staatsanwaltschaft nennt als Motiv massive Eifersucht und übersteigertes Besitzdenken und stuft die Tat als Femizid ein — als Tötung einer Frau wegen ihres Geschlechts. Der Verteidiger kündigt zum Prozessauftakt an, sein Mandant werde die Tat nicht bestreiten; fraglich seien allein die Mordmerkmale, der Begriff Femizid treffe hier nicht zu. Verhandelt wird ab Ende Januar 2025 vor dem Landgericht Berlin I unter Vorsitz von Richter Wolfgang Dobrikat. Die vier Kinder der Getöteten sowie ihre Eltern und Geschwister treten als Nebenkläger auf. Vor dem Kriminalgericht Moabit demonstriert am ersten Verhandlungstag eine kleine Gruppe gegen Gewalt an Frauen. Sieben weitere Verhandlungstage sind angesetzt.",
    "src": "Der Tagesspiegel, 27.01.2025 (dpa)",
    "url": "https://www.tagesspiegel.de/berlin/femizid-in-berlin-zehlendorf-frau-traf-stich-ins-herz--ex-mann-wegen-mordes-vor-gericht-13090762.html"
   }
  ],
  "links": [
   {
    "t": "Bundesgerichtshof, Pressemitteilung Nr. 165/2025 — Beschluss 5 StR 368/25",
    "u": "https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2025/2025165.html",
    "kind": "urteil"
   },
   {
    "t": "BGH-Beschluss 5 StR 368/25 im Volltext (PDF)",
    "u": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Strafsenate/5_StS/2025/5_StR_368-25.pdf?__blob=publicationFile&v=1",
    "kind": "pdf"
   },
   {
    "t": "Legal Tribune Online: BGH bestätigt lebenslange Freiheitsstrafe, 09.09.2025",
    "u": "https://www.lto.de/recht/nachrichten/n/bgh-femizid-berlin-zehlendorf-lebenslange-haft",
    "kind": "artikel"
   },
   {
    "t": "Der Tagesspiegel: Frau traf Stich ins Herz — Ex-Mann wegen Mordes vor Gericht",
    "u": "https://www.tagesspiegel.de/berlin/femizid-in-berlin-zehlendorf-frau-traf-stich-ins-herz--ex-mann-wegen-mordes-vor-gericht-13090762.html",
    "kind": "artikel"
   },
   {
    "t": "BGH zu Trennungstötungen — Grundsatzbeschluss 5 StR 479/22 (PDF)",
    "u": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Strafsenate/5_StS/2022/5_StR_479-22.pdf?__blob=publicationFile&v=1",
    "kind": "pdf"
   }
  ],
  "solution": {
   "who": "Der geschiedene Ehemann (50)",
   "text": "Das Landgericht Berlin I verurteilte den Mann am 26. Februar 2025 wegen Mordes aus niedrigen Beweggründen zu lebenslanger Freiheitsstrafe und stellte die besondere Schwere der Schuld fest — eine Entlassung auf Bewährung nach 15 Jahren ist damit ausgeschlossen. Er hatte die Trennung, den Verlust des Sorgerechts für die vier gemeinsamen Kinder und den Verlust der Ehewohnung nicht akzeptiert. Nach den Feststellungen des Gerichts fasste er den Tötungsentschluss erst am Tatort — in dem Moment, als Nachbarn ankündigten, die Polizei zu rufen. Für die besondere Schwere der Schuld waren drei Punkte ausschlaggebend: die vielfachen Verstöße gegen die Gewaltschutzanordnungen, die bewusste verbale Herabwürdigung des Opfers während der Tat und der öffentliche Charakter der Tötung. Der 5. Strafsenat des Bundesgerichtshofs verwarf die Revision und bestätigte insbesondere die Annahme niedriger Beweggründe bei sogenannten Trennungstötungen.",
   "quote": "Die Tat hatte das Gepräge einer von einem absoluten Vernichtungswillen getragenen öffentlichen Hinrichtung.",
   "verdict": "LG Berlin I, Urteil v. 26.02.2025 — 535 Ks 9/24 · BGH, Beschluss v. 26.08.2025 — 5 StR 368/25: Revision verworfen.",
   "status": "rechtskräftig seit 09.09.2025"
  }
 },
 {
  "id": "de-klipphausen-jogger-2024",
  "land": "Deutschland",
  "title": "Der Unfallfahrer, der keiner war",
  "subtitle": "Eine Witwe, ein Handwerker und ein Auto ohne Kennzeichen",
  "file": "Mordprozess um den toten Jogger von Klipphausen",
  "place": "Klipphausen-Ullendorf, Landkreis Meißen, Sachsen",
  "date": "27. September 2024",
  "year": 2024,
  "court": "Landgericht Dresden",
  "difficulty": 2,
  "perpCount": 1,
  "teaser": "Ein Jogger stirbt am helllichten Morgen auf seiner gewohnten Runde – die Polizei sucht zunächst einen unbekannten Unfallfahrer. Was sie findet, führt direkt ins eigene Wohnzimmer.",
  "tags": [
   "Sachsen",
   "2024",
   "Fahrerflucht-Täuschung",
   "Erbmord",
   "Auto ohne Kennzeichen"
  ],
  "victim": {
   "name": "Peter B. (76)",
   "dossier": "Peter B. war Rechtsanwalt und Insolvenzverwalter mit eigener Kanzlei in Dresden. Gebürtig aus Heidelberg, hatte er sich in Sachsen beruflich etabliert und begleitete über Jahrzehnte Firmenpleiten und Sanierungsverfahren – ein Beruf, der Anerkennung, aber auch Konflikte mit sich bringt, wenn Gläubiger oder ehemalige Geschäftsführer mit seinen Entscheidungen haderten. Kollegen beschrieben ihn als diszipliniert, korrekt und zurückhaltend. 2022 heiratete er in zweiter Ehe Ramona B., mit der er in einem gepflegten Haus im beschaulichen Klipphausen bei Meißen lebte. Peter B. war sportlich ambitioniert: Fast täglich drehte er vor der Arbeit eine rund fünf Kilometer lange Laufrunde durch die Feldflur seines Wohnorts, bei fast jedem Wetter, meist zur gleichen frühen Uhrzeit. Finanziell galt das Paar als wohlhabend, unter anderem durch Immobilien- und Kapitalvermögen. Nachbarn kannten ihn als freundlichen, aber wortkargen Mann, der wenig über sein Berufsleben sprach. Für Handwerksarbeiten am Haus beschäftigte das Ehepaar über Jahre denselben Handwerker, der zugleich als eine Art Hausmeister fungierte. Kurz vor seinem Tod hatte Peter B. diesen Handwerker wegen mangelhaft ausgeführter Arbeiten auf Schadenersatz verklagt – ein Rechtsstreit, der später im Prozess eine Rolle spielen sollte.",
   "lastDay": "Am Morgen des 27. September 2024 verließ Peter B. wie gewohnt kurz vor 7:30 Uhr sein Haus in Ullendorf, um seine tägliche Laufrunde zwischen Riemersdorfer Weg und der Straße Zur Niedermühle zu drehen. Eine Joggerin begegnete ihm dort rund zehn Minuten vor der Tat, ohne etwas Ungewöhnliches zu bemerken. Gegen 7:30 Uhr wurde er auf dem Kobitzscher Weg von einem Fahrzeug von hinten erfasst. Kurz darauf fand eine andere Joggerin ihn regungslos am Wegesrand; jede Hilfe kam zu spät. Der Wagen, der ihn erfasst hatte, war zu diesem Zeitpunkt bereits verschwunden. Die Polizei sicherte Spuren an der Unfallstelle und ging zunächst von einer klassischen Fahrerflucht aus – einem Unfall, bei dem ein unbekannter Fahrer floh, ohne zu helfen."
  },
  "intro": [
   "Am Morgen des 27. September 2024 meldet die Polizeidirektion Dresden einen tödlichen Verkehrsunfall im Klipphausener Ortsteil Ullendorf: Ein 76 Jahre alter Jogger sei von einem Fahrzeug erfasst worden, der Fahrer habe die Unfallstelle verlassen. Der Verkehrsunfalldienst sichert Spuren, die Beamten bitten öffentlich um Hinweise zu einem beschädigten Fahrzeug. Es liest sich wie einer von vielen Fällen von Fahrerflucht, wie es sie in Sachsen jedes Jahr zu Dutzenden gibt.",
   "Schon in den ersten Stunden wächst die Verwunderung der Ermittler: Das Fahrzeug, das den Jogger erfasst hat, trägt kein amtliches Kennzeichen – für einen gewöhnlichen Verkehrsunfall höchst untypisch. Als die Polizei den Wagen zurückverfolgt, führt die Spur nicht zu einem unbekannten Unfallfahrer, sondern direkt ins nähere Umfeld des Toten: zu seiner Ehefrau, mit der er sein Haus in Ullendorf teilte, und zu einem langjährigen Handwerker der Familie.",
   "Binnen weniger Tage nimmt die Polizei sowohl die Witwe als auch einen 77-jährigen Handwerker fest, der seit Jahren als eine Art Hausmeister für das Ehepaar gearbeitet hatte. Aus dem vermeintlichen Unfall wird ein Mordverdacht: Die Staatsanwaltschaft wirft der Frau vor, ihren Mann aus Habgier heimtückisch getötet zu haben, um an sein Erbe zu gelangen. Vor Gericht bestreitet sie jede Beteiligung an der Tat – und belastet ausgerechnet den Mitangeklagten, der wiederum sie belastet."
  ],
  "suspects": [
   {
    "id": "ramona",
    "name": "Ramona B.",
    "init": "R",
    "role": "Die Ehefrau des Opfers",
    "bio": "Heiratete Peter B. 2022 und lebte mit ihm in Ullendorf. Nach Angaben ihres Verteidigers selbst vermögend durch Immobilien, Aktien und Beteiligungen sowie von ihrem Mann großzügig versorgt. Die Anklage sieht in ihr die treibende Kraft: Sie habe das Tatfahrzeug in Auftrag gegeben und ihren Mann gezielt angefahren, um an sein Erbe zu gelangen. Sie bestreitet jede Beteiligung."
   },
   {
    "id": "claus",
    "name": "Claus T.",
    "init": "C",
    "role": "Der Hausmeister der Familie",
    "bio": "Seit Jahren als Handwerker und Hausmeister für das Ehepaar tätig. Soll im Auftrag von Ramona B. das spätere Tatfahrzeug besorgt und nach der Tat in eine Werkstatt gebracht haben. Laut Gegendarstellung der Mitangeklagten hatte er ein eigenes Motiv: Peter B. hatte ihn kurz zuvor wegen mangelhafter Arbeit auf Schadenersatz verklagt."
   },
   {
    "id": "schwester",
    "name": "Die Schwester des Opfers (Rolle)",
    "init": "S",
    "role": "Die Schwester des Opfers",
    "bio": "Als nächste Blutsverwandte hätte sie Anspruch auf einen Teil des Nachlasses, sollte die Witwe für erbunwürdig erklärt werden. Sie tritt im Prozess als Nebenklägerin auf und fordert eine harte Verurteilung. Ein eigenes finanzielles Interesse am Ausgang des Verfahrens lässt sich nicht von der Hand weisen, ein Tatbezug wurde ihr jedoch nie nachgewiesen."
   },
   {
    "id": "schuldner",
    "name": "Ein ehemaliger Insolvenzschuldner (Rolle)",
    "init": "E",
    "role": "Ehemaliger Schuldner aus einem Insolvenzverfahren",
    "bio": "Als Insolvenzverwalter entschied Peter B. beruflich über Firmenpleiten und damit über Existenzen. Solche Verfahren hinterlassen regelmäßig verbitterte Gläubiger und ehemalige Geschäftsführer, die dem Verwalter persönlich die Schuld an ihrem finanziellen Ruin geben. Ob ein früherer Schuldner aus einem seiner Verfahren einen Groll gegen ihn hegte, wurde geprüft, aber nicht erhärtet."
   },
   {
    "id": "sozius",
    "name": "Der Kanzleipartner (Rolle)",
    "init": "K",
    "role": "Der Kanzleipartner des Opfers",
    "bio": "Führte gemeinsam mit Peter B. die Kanzlei in Dresden und war über dessen Vermögensverhältnisse und Mandate genau informiert. Beim Tod eines Sozius stehen oft Kanzleianteile, laufende Mandate und interne Absprachen zur Neuverteilung an. Konkrete Verdachtsmomente gegen ihn ergaben die Ermittlungen nicht, dennoch gehörte er zum Kreis der befragten Personen."
   },
   {
    "id": "unbekannt",
    "name": "Unbekannter Fahrer (Rolle)",
    "init": "U",
    "role": "Unbekannter, flüchtiger Autofahrer",
    "bio": "Die erste Arbeitshypothese der Polizei: Ein x-beliebiger Autofahrer erfasst beim Abbiegen versehentlich den Jogger und flüchtet aus Panik von der Unfallstelle. Diese Annahme prägte die ersten Ermittlungstage, den Zeugenaufruf und die frühe Berichterstattung – bis die Spur des kennzeichenlosen Fahrzeugs die Ermittler auf eine ganz andere Fährte brachte."
   }
  ],
  "truth": {
   "taeter": [
    "ramona"
   ],
   "helfer": [
    "claus"
   ]
  },
  "policeTrack": [
   {
    "after": 1,
    "focus": "Unbekannter Unfallfahrer",
    "note": "Die Polizei geht von einer Fahrerflucht aus und bittet öffentlich um Hinweise zum Unfallfahrzeug."
   },
   {
    "after": 4,
    "focus": "Das Fahrzeug ohne Kennzeichen",
    "note": "Die fehlende Zulassung lenkt den Verdacht weg von einem gewöhnlichen Verkehrsunfall."
   },
   {
    "after": 6,
    "focus": "Ehefrau und Hausmeister",
    "note": "Beide werden binnen Tagen festgenommen, nachdem sie sich in Widersprüchen verstrickt haben."
   }
  ],
  "clues": [
   {
    "cat": "tatort",
    "label": "Fundort",
    "title": "Ein Jogger auf dem Kobitzscher Weg",
    "text": "Am Morgen des 27. September 2024 wird ein 76-jähriger Mann leblos auf dem Kobitzscher Weg im Klipphausener Ortsteil Ullendorf gefunden. Nach ersten Erkenntnissen der Polizeidirektion Dresden wurde der Jogger zwischen dem Riemersdorfer Weg und der Straße Zur Niedermühle von einem Fahrzeug erfasst und tödlich verletzt; der Fahrer entfernte sich von der Unfallstelle. Der Unfall soll sich gegen 7:30 Uhr ereignet haben. Der Verkehrsunfalldienst sichert Spuren am Fundort und leitet die Ermittlungen zunächst als Unfallflucht. In einer Medieninformation bittet die Polizei die Öffentlichkeit um Hinweise: Wer hat das Unfallfahrzeug oder dessen Fahrer gesehen? Wer kann Angaben zu einem beschädigten Auto machen, das mit dem Vorfall in Verbindung stehen könnte? Zu diesem frühen Zeitpunkt gibt es keinerlei Hinweis auf ein Gewaltverbrechen – alles deutet auf einen tragischen, aber gewöhnlichen Straßenverkehrsunfall mit anschließender Flucht des Fahrers hin.",
    "src": "Polizeidirektion Dresden, Medieninformation Nr. 558|24, 27.09.2024",
    "url": "https://www.medienservice.sachsen.de/medien/news/1080111"
   },
   {
    "cat": "zeuge",
    "label": "Zeuginnen auf der Laufstrecke",
    "title": "Zwei Joggerinnen, zehn Minuten Abstand",
    "text": "Peter B. lief seine rund fünf Kilometer lange Runde fast täglich zur gleichen frühen Uhrzeit – eine Gewohnheit, die jeder in seinem Umfeld kannte. Am Tattag begegnet ihm eine Joggerin etwa zehn Minuten vor dem tödlichen Zusammenstoß auf seiner gewohnten Strecke; ihr fällt nichts Auffälliges auf, kein fremdes Fahrzeug, keine verdächtige Person am Wegesrand. Kurz darauf ist es eine andere Joggerin, die den regungslosen Mann am Rand des Kobitzscher Wegs entdeckt und Rettungskräfte alarmiert – für Peter B. kommt jede Hilfe zu spät. Beide Frauen werden im späteren Prozess als Zeuginnen gehört, um den exakten Tatzeitraum einzugrenzen. Dass eine der beiden so kurz vor der Tat nichts Ungewöhnliches bemerkt hat, spricht dafür, dass der oder die Täter gezielt auf den kurzen Moment gewartet haben müssen, in dem Peter B. allein auf dem abgelegenen Feldweg unterwegs war.",
    "src": "Radio Dresden, Prozessbericht vom 02.06.2025",
    "url": "https://www.radiodresden.de/beitrag/ehemann-beim-joggen-ueberrollt-witwe-bestreitet-mord-von-klipphausen-868314/"
   },
   {
    "cat": "forensik",
    "label": "Spurenlage am Fahrzeug",
    "title": "Ein SUV ohne amtliches Kennzeichen",
    "text": "Die Rekonstruktion der Anklage zeichnet ein Bild, das nicht zu einer gewöhnlichen Fahrerflucht passt: Der Wagen, mit dem Peter B. erfasst wurde, ein silberner Mercedes-SUV, trug kein amtliches Kennzeichen. Nach Überzeugung der Staatsanwaltschaft fuhr die Fahrerin ihn gezielt mit Tempo 30 bis 40 von hinten in die Beine. Durch den Aufprall wurde der Läufer auf die Motorhaube geschleudert und fiel auf die Straßenböschung. Die Fahrerin setzte danach über seinen Körper zurück, bis der Wagen im Straßengraben hängen blieb. Diese Spurenlage – gezielte Annäherung von hinten, kein Ausweichmanöver, kein Bremsversuch, ein zweites Überrollen beim Zurücksetzen – lässt sich kaum mit einem unachtsamen Fahrfehler erklären. Ein Fahrzeug ohne Zulassung, offenbar eigens für diese Fahrt genutzt, deutet auf Planung statt auf einen spontanen Unfall hin.",
    "src": "Radio Dresden, Prozessbericht vom 02.06.2025",
    "url": "https://www.radiodresden.de/beitrag/ehemann-beim-joggen-ueberrollt-witwe-bestreitet-mord-von-klipphausen-868314/"
   },
   {
    "cat": "dokument",
    "label": "Kaufbeleg des Tatfahrzeugs",
    "title": "15.000 Euro für ein Auto ohne Zulassung",
    "text": "Die Ermittler stoßen auf einen Kaufvorgang, der kurz vor der Tat liegt: Für 15.000 Euro wird ein Fahrzeug erworben, das nie auf einen der Beteiligten zugelassen wird. Nach den Feststellungen der Staatsanwaltschaft besorgte der 77-jährige Mitangeklagte Claus T. den Wagen im Auftrag von Ramona B. Am Tattag übergab er ihr das Fahrzeug – wenige Stunden später war Peter B. tot. Dass ein Auto eigens angeschafft, nie regulär angemeldet und nur wenige Tage genutzt wurde, passt nicht zum Bild eines zufälligen Unfallfahrzeugs. Für Ermittler ist ein gekauftes, unauffälliges Fahrzeug ohne Papierspur ein klassisches Mittel, um eine Tat vorzubereiten, ohne den eigenen Namen mit ihr in Verbindung zu bringen. Die Rechnung über den Kaufpreis wird zu einem der zentralen Beweisstücke der Anklage.",
    "src": "Radio Dresden, Prozessbericht vom 02.06.2025",
    "url": "https://www.radiodresden.de/beitrag/ehemann-beim-joggen-ueberrollt-witwe-bestreitet-mord-von-klipphausen-868314/"
   },
   {
    "cat": "verhoer",
    "label": "Widersprüche binnen Tagen",
    "title": "Festnahme nach wenigen Tagen",
    "text": "Was zunächst nach Fahrerflucht aussieht, entwickelt sich rasant zu einem Mordverdacht. Als die Polizei das Unfallfahrzeug sicherstellt, gerät die Ehefrau des Toten in den Fokus. Nur einen Tag nach der Tat wird sie festgenommen. Der zweite Beschuldigte, der als Hausmeister für das Paar tätige Claus T., setzt sich zunächst ab und wird erst am 2. Oktober 2024 im Ostseebad Koserow in Mecklenburg-Vorpommern gefasst – aufgrund eines bestehenden Haftbefehls. Beide, so heißt es aus Ermittlerkreisen, hätten sich in ihren ersten Aussagen in Widersprüche verstrickt. Der Umstand, dass der zweite Verdächtige sich rund eine Woche lang mehrere hundert Kilometer entfernt aufhielt, während gegen ihn bereits ermittelt wurde, wirft die Frage auf, wer von beiden welchen Anteil an der Tat hatte – und wer vor wem mehr zu verbergen hatte.",
    "src": "t-online.de, 04.10.2024",
    "url": "https://www.t-online.de/region/dresden/id_100503408/klipphausen-bei-meissen-toter-jogger-polizei-nimmt-mann-fest.html"
   },
   {
    "cat": "motiv",
    "label": "Anklageschrift",
    "title": "„Um an dessen Erbe zu gelangen“",
    "text": "In der Anklage benennt die Staatsanwaltschaft das Motiv unmissverständlich: Ramona B. habe den Tod ihres Ehegatten herbeiführen wollen, um an dessen Erbe zu gelangen, und werde deshalb beschuldigt, einen Menschen aus Habgier heimtückisch getötet zu haben. Das Paar hatte 2022 geheiratet. Nach der Version der Anklage plante die Angeklagte die Tat gezielt und stellte dem Mitangeklagten für seine Mithilfe eine Bezahlung in Aussicht. Die Schwester des Opfers, die im Verfahren als Nebenklägerin auftritt, geht noch einen Schritt weiter: Sie fordert, Ramona B. solle bei einer Verurteilung als erbunwürdig erklärt werden und beim Nachlass leer ausgehen. Das Erbe des vermögenden Insolvenzverwalters steht damit im Zentrum der Anklage – doch die Verteidigung wird genau dieses Motiv später bestreiten.",
    "quote": "„wollte den Tod ihres Ehegatten herbeiführen, um an dessen Erbe zu gelangen“",
    "src": "Radio Dresden, Prozessbericht vom 02.06.2025",
    "url": "https://www.radiodresden.de/beitrag/ehemann-beim-joggen-ueberrollt-witwe-bestreitet-mord-von-klipphausen-868314/"
   },
   {
    "cat": "alibi",
    "label": "Verteidigungsstrategie",
    "title": "„Weder am Tatort noch mit Motiv“",
    "text": "Vor Gericht schweigt Ramona B. zur Tat selbst, lässt aber über ihren Verteidiger Andrej Klein eine eigene Version verbreiten: Sie sei zur Tatzeit weder am Tatort gewesen noch habe sie den Wagen gefahren, und ein Motiv, ihren Mann zu töten, habe ohnehin nicht bestanden – sie sei durch eigene Immobilien, Aktien und Beteiligungen sowie durch ihren Mann selbst finanziell großzügig abgesichert gewesen. Stattdessen richtet die Verteidigung den Verdacht auf den Mitangeklagten: Claus T. habe den Tod von Peter B. selbst gewollt, weil dieser ihn kurz zuvor wegen mangelhafter Handwerksleistungen auf Schadenersatz verklagt hatte. Die Aussagen des Mitangeklagten gegenüber den Ermittlern seien offenkundig widersprüchlich. Zwei gegensätzliche Versionen stehen sich damit gegenüber – und beide Angeklagten zeigen mit dem Finger auf die jeweils andere Person.",
    "quote": "„offenkundig widersprüchlich“",
    "src": "Radio Dresden, Prozessbericht vom 02.06.2025",
    "url": "https://www.radiodresden.de/beitrag/ehemann-beim-joggen-ueberrollt-witwe-bestreitet-mord-von-klipphausen-868314/"
   },
   {
    "cat": "forensik",
    "label": "Der Werkstatttermin",
    "title": "Ein Reparaturtermin von vor der Tat",
    "text": "Ein Detail sticht aus den Ermittlungsakten heraus: Claus T. soll das Tatfahrzeug nach dem Unfall in eine Dresdner Werkstatt gebracht haben – abgeschleppt mit einem Abschleppfahrzeug, das er ebenfalls organisiert hatte. Den Reparaturtermin hatte er nach Erkenntnissen der Ermittler bereits vorab vereinbart und dabei einen Schaden vorne rechts angekündigt, obwohl die Tat zu diesem Zeitpunkt noch nicht begangen war. Für seine Unterstützung erhielt er zunächst 15.000 Euro für Kauf und Vorbereitung sowie weitere 5.000 Euro als Lohn für seine Mithilfe. Ein Werkstatttermin, der die spätere Beschädigung bereits vorwegnimmt, lässt sich kaum als Zufall erklären – er deutet auf eine detaillierte Planung hin, die deutlich vor dem Morgen des 27. September 2024 begonnen haben muss.",
    "src": "Die Sachsen News, Urteilsbericht vom 13.05.2026",
    "url": "https://www.diesachsen.de/justiz/mord-an-jogger-lebenslange-haft-fuer-frau-und-komplize-3135192"
   },
   {
    "cat": "dokument",
    "label": "Geldübergabe",
    "title": "5.000 Euro im Abschleppwagen",
    "text": "Die Finanzspur führt die Ermittler direkt zum zweiten Angeklagten: Für die Beschaffung des Tatfahrzeugs und weitere Vorbereitungskosten erhielt Claus T. zunächst 15.000 Euro von Ramona B. Bei seiner Festnahme am 2. Oktober 2024 im Ostseebad Koserow werden im dazugehörigen Abschleppfahrzeug weitere 5.000 Euro in bar gefunden – sein Lohn für die Mithilfe an der Tat. Eine Geldsumme dieser Größenordnung, kurz nach der Tat in bar mitgeführt, lässt sich schwer mit der Behauptung vereinbaren, er habe von den wahren Hintergründen nichts gewusst oder gar ohne Auftrag gehandelt. Die Geldflüsse zwischen den beiden Angeklagten werden im Prozess zu einem der stärksten Indizien dafür, dass es eine gemeinsame Absprache gab – auch wenn beide Seiten sich gegenseitig die Hauptschuld zuschieben.",
    "src": "Die Sachsen News, Urteilsbericht vom 13.05.2026",
    "url": "https://www.diesachsen.de/justiz/mord-an-jogger-lebenslange-haft-fuer-frau-und-komplize-3135192"
   },
   {
    "cat": "prozess",
    "label": "Urteilsverkündung",
    "title": "Heimtücke und Habgier",
    "text": "Am 13. Mai 2026 verkündet das Landgericht Dresden das Urteil: lebenslange Haft für Ramona B. und für Claus T. Die Richter sehen es als erwiesen an, dass die Witwe ihren Mann tötete, um an das Erbe zu gelangen, und dass sie dabei bewusst dessen Arg- und Wehrlosigkeit ausnutzte, als sie ihn von hinten anfuhr – das Mordmerkmal der Heimtücke. Da das Vermögen des Opfers Dreh- und Angelpunkt der Tat gewesen sei, stellt das Gericht zugleich Habgier fest. Ramona B. sei der Motor und die entscheidende Initiatorin gewesen, so der Vorsitzende Richter, doch ohne den Tatbeitrag von Claus T. – der das Fahrzeug organisierte und nach der Tat verschwinden ließ – wäre die Tat nicht durchführbar gewesen. Das Urteil ist noch nicht rechtskräftig.",
    "quote": "„Es ginge nicht viel mehr“",
    "src": "web.de/1&1 (dpa), Urteilsbericht vom 13.05.2026",
    "url": "https://home.1und1.de/magazine/panorama/verbrechen-vermisste/erbe-motiv-lebenslange-haft-ehefrau-komplizen-42267410"
   }
  ],
  "links": [
   {
    "t": "Polizeidirektion Dresden: Tödlicher Verkehrsunfall – Zeugenaufruf nach Unfallflucht",
    "u": "https://www.medienservice.sachsen.de/medien/news/1080111",
    "kind": "artikel"
   },
   {
    "t": "t-online: Frau des Opfers sitzt in U-Haft – Polizei nimmt weitere Person fest",
    "u": "https://www.t-online.de/region/dresden/id_100503408/klipphausen-bei-meissen-toter-jogger-polizei-nimmt-mann-fest.html",
    "kind": "artikel"
   },
   {
    "t": "Radio Dresden: Ehemann beim Joggen überrollt – Witwe bestreitet Mord von Klipphausen",
    "u": "https://www.radiodresden.de/beitrag/ehemann-beim-joggen-ueberrollt-witwe-bestreitet-mord-von-klipphausen-868314/",
    "kind": "artikel"
   },
   {
    "t": "Die Sachsen News: Mord an Jogger – Lebenslange Haft für Frau und Komplize",
    "u": "https://www.diesachsen.de/justiz/mord-an-jogger-lebenslange-haft-fuer-frau-und-komplize-3135192",
    "kind": "artikel"
   },
   {
    "t": "web.de/1&1: Erbe als Motiv – Lebenslange Haft für Ehefrau und Komplizen",
    "u": "https://home.1und1.de/magazine/panorama/verbrechen-vermisste/erbe-motiv-lebenslange-haft-ehefrau-komplizen-42267410",
    "kind": "artikel"
   }
  ],
  "solution": {
   "who": "Ramona B. (53), die Ehefrau",
   "text": "Was am Morgen des 27. September 2024 wie eine gewöhnliche Fahrerflucht aussieht, entpuppt sich als von langer Hand geplanter Mord. Nach Überzeugung des Landgerichts Dresden fuhr Ramona B. ihren Ehemann Peter B. gezielt mit einem eigens dafür gekauften, nicht zugelassenen Mercedes-SUV an, während er seine gewohnte Laufrunde drehte. Sie ließ ihn zweimal von dem Wagen erfassen und nahm seinen Tod bewusst in Kauf, um an sein beträchtliches Erbe zu gelangen. Möglich wurde die Tat durch die Mithilfe von Claus T., dem langjährigen Hausmeister des Paares: Er besorgte das Fahrzeug, übergab es ihr am Tattag und ließ es danach spurlos in einer Werkstatt verschwinden – gegen Bezahlung von insgesamt 20.000 Euro. Aufgeflogen ist der Plan nur, weil das gekaufte Auto ohne Kennzeichen unterwegs war und die Ermittler es zurückverfolgen konnten; ohne diesen Fehler wäre der Fall wohl tatsächlich als ungeklärte Fahrerflucht in den Akten gelandet. Vor Gericht bestritt Ramona B. jede Beteiligung und beschuldigte ihrerseits den Mitangeklagten. Das Landgericht Dresden folgte dieser Version nicht und verurteilte beide wegen Mordes aus Heimtücke und Habgier zu lebenslanger Haft. Das Urteil ist, auch wegen der wechselseitigen Schuldzuweisungen der Angeklagten, noch nicht rechtskräftig.",
   "quote": "„Es ginge nicht viel mehr“",
   "verdict": "Landgericht Dresden, Urteil vom 13. Mai 2026, lebenslange Freiheitsstrafe für beide Angeklagte wegen Mordes (Heimtücke, Habgier)",
   "status": "nicht rechtskräftig"
  }
 },
 {
  "id": "de-tino-werner-2003",
  "land": "Deutschland",
  "title": "Der Nachbar, der schwieg",
  "subtitle": "22 Jahre ungeklärt – bis ein neuer DNA-Massentest 120 Kontaktpersonen prüfte",
  "file": "Cold-Case-Verfahren Tino Werner",
  "place": "Bad Driburg, Kreis Höxter, Nordrhein-Westfalen",
  "date": "12. November 2003",
  "year": 2003,
  "court": "Landgericht Paderborn",
  "difficulty": 3,
  "perpCount": 1,
  "teaser": "Ein junger Kellner wird gefesselt in seiner Wohnung gefunden, sein Auto taucht Tage später weit außerhalb der Stadt wieder auf. 22 Jahre führt die Suche ins Leere – bis ein Speicheltest bei 120 Männern die entscheidende Spur liefert.",
  "tags": [
   "Nordrhein-Westfalen",
   "2003",
   "Cold Case",
   "DNA-Reihenuntersuchung",
   "Raubmord"
  ],
  "victim": {
   "name": "Tino Werner (29)",
   "dossier": "Tino Werner arbeitete als Kellner in Bad Driburg, einem Kurort in Ostwestfalen-Lippe, und lebte dort in einer eigenen Wohnung. Er war offen schwul und nach Schilderungen aus seinem Umfeld ein geselliger, kontaktfreudiger junger Mann mit einem festen Kreis an Freunden und Bekannten. Sein Beruf brachte es mit sich, dass er viele Menschen im Ort kannte und von vielen gekannt wurde – Gäste, Kollegen, Nachbarn. Er führte ein geregeltes Berufsleben: Am Tag nach seinem Tod wurde er zur Arbeit erwartet, und in seinem Bekanntenkreis wusste niemand von Reiseplänen oder einer geplanten Abwesenheit. Zu seiner Familie, insbesondere zu seinem Vater und seiner Schwester, hielt er engen Kontakt; beide traten Jahrzehnte später als Nebenkläger in dem Prozess auf, der seinen Tod aufklären sollte. Nachbarn beschrieben ihn als unauffällig und freundlich. Zu dem Mann, der später als sein Mörder verurteilt wurde – ein damaliger Nachbar, der gelegentlich als Handwerker arbeitete – soll er nach den Feststellungen des Gerichts kaum Kontakt gehabt haben. Sein gewaltsamer Tod im Alter von 29 Jahren beendete ein Leben, das nach allem, was bekannt ist, unauffällig und fest in seinem unmittelbaren Umfeld verankert war.",
   "lastDay": "Wann genau Tino Werner starb, lässt sich im Nachhinein nicht mehr exakt bestimmen. Sicher ist: Er wurde am 12. November 2003 tot in seiner eigenen Wohnung in Bad Driburg gefunden, gefesselt und mit dem durchtrennten Kabel eines Staubsaugers stranguliert. Es gab keine Spuren eines gewaltsamen Eindringens – vieles spricht dafür, dass er den Täter selbst hereinließ. Sein Auto, das gewöhnlich vor dem Haus stand, fehlte zunächst; es wurde erst Tage später auf einem abgelegenen öffentlichen Parkplatz außerhalb des Ortes entdeckt. Aus seinem Bekanntenkreis war niemandem etwas von Reiseplänen bekannt, und am Tag nach seinem Tod wurde er regulär zur Arbeit im Restaurant erwartet. Portemonnaie, Mobiltelefon und eine Webcam fehlten – Gegenstände, die offenbar im Zusammenhang mit der Tat entwendet wurden."
  },
  "intro": [
   "Am 12. November 2003 wird der 29 Jahre alte Kellner Tino Werner gefesselt und erdrosselt in seiner Wohnung in Bad Driburg gefunden – stranguliert mit dem durchtrennten Kabel seines eigenen Staubsaugers. Einbruchsspuren gibt es keine, offenbar hat er den Täter selbst hereingelassen. Sein Auto ist zunächst spurlos verschwunden und taucht erst Tage später weit außerhalb des Ortes auf einem öffentlichen Parkplatz wieder auf.",
   "Die Ermittler von 2003 konzentrieren sich schnell auf eine Spur: Weil keine Einbruchsspuren vorliegen und der junge Mann offen schwul lebte, vermutet die Polizei zunächst eine Tat aus dem persönlichen Umfeld – eine „Tat unter Schwulen“, wie es intern heißt. Eine erste, groß angelegte DNA-Reihenuntersuchung in den Jahren 2003 und 2004 bringt trotz zahlreicher Hinweise und Speichelproben keinen verwertbaren Treffer, und auch ein psychisch auffälliger Mann, der sich später meldet, führt die Ermittler mit seinen Angaben zeitweise in die Irre.",
   "Der Fall wird zu einem der ungelösten Cold Cases Nordrhein-Westfalens – über zwei Jahrzehnte lang bleibt er in den Akten liegen. Erst 2025 werden die alten Spuren vom Tatort und vom Leichnam mit moderner Technik neu ausgewertet und ein weiterer Massentest mit Speichelproben von 120 bekannten Kontaktpersonen des Opfers angesetzt. Die Spur, die er liefert, führt nicht in die vermutete Szene, sondern zu einem Mann, mit dem Tino Werner nach allem, was bekannt ist, kaum etwas zu tun gehabt haben soll: seinem damaligen Nachbarn."
  ],
  "suspects": [
   {
    "id": "michael",
    "name": "Michael L.",
    "init": "M",
    "role": "Der damalige Nachbar",
    "bio": "Wohnte 2003 in unmittelbarer Nachbarschaft von Tino Werner und arbeitete als Handwerker. Hatte nach eigener späterer Aussage kaum Kontakt zum Opfer. Steckte zur Tatzeit nachweislich in finanziellen Schwierigkeiten. 2025 gerät er durch einen erneuten DNA-Massentest ins Visier der Cold-Case-Einheit – seine Spuren finden sich sowohl am Opfer als auch in dessen verschwundenem Auto."
   },
   {
    "id": "kontakt",
    "name": "Ein Kontakt aus dem Bekanntenkreis (Rolle)",
    "init": "K",
    "role": "Kontakt aus dem Bekanntenkreis",
    "bio": "Da Tino Werner offen schwul lebte und keine Einbruchsspuren gefunden wurden, richtete sich der erste Verdacht der Polizei 2003 auf sein persönliches und soziales Umfeld. Männer aus seinem Bekannten- und Kontaktkreis wurden vernommen und im Rahmen der DNA-Reihenuntersuchung getestet; ein konkreter Tatverdacht ließ sich damals gegen keinen von ihnen erhärten."
   },
   {
    "id": "hinweisgeber",
    "name": "Der psychisch auffällige Hinweisgeber (Rolle)",
    "init": "P",
    "role": "Psychisch auffälliger Hinweisgeber",
    "bio": "Meldete sich im Lauf der jahrelangen Ermittlungen bei der Polizei und lenkte die Cold-Case-Ermittler mit seinen Angaben zeitweise auf eine falsche Spur. Seine Aussagen erwiesen sich später als nicht belastbar. Der Fall zeigt, wie sehr unzuverlässige Hinweise eine Ermittlung über Jahre in eine Sackgasse führen können."
   },
   {
    "id": "kollege",
    "name": "Ein Arbeitskollege aus dem Restaurant (Rolle)",
    "init": "A",
    "role": "Arbeitskollege aus dem Restaurant",
    "bio": "Als Kellner hatte Tino Werner täglich mit Kollegen und Gästen zu tun, auch mit Bargeld in seiner Kellnerbörse. Streitigkeiten um Geld oder Dienstpläne im Kollegenkreis gehörten zu den Ansatzpunkten, die die Ermittler in den ersten Jahren prüften, ohne dass sich daraus ein konkreter Tatverdacht ergab."
   },
   {
    "id": "vermieter",
    "name": "Der Vermieter des Hauses (Rolle)",
    "init": "V",
    "role": "Der Vermieter des Hauses",
    "bio": "Als Eigentümer des Wohnhauses hatte er Zugang zu Schlüsseln und kannte die Gewohnheiten seines Mieters genau. Finanzielle Streitpunkte rund um Miete oder Nebenkosten sind ein klassisches Motiv in Fällen, in denen das Opfer den Täter offenbar selbst in die Wohnung gelassen hat. Auch ihn befragte die Polizei im Zuge der Ermittlungen."
   }
  ],
  "truth": {
   "taeter": [
    "michael"
   ],
   "helfer": []
  },
  "policeTrack": [
   {
    "after": 1,
    "focus": "Das persönliche Umfeld / „Tat unter Schwulen“",
    "note": "Ohne Einbruchsspuren vermutet die Polizei 2003 einen Täter aus dem nahen sozialen Umfeld des Opfers."
   },
   {
    "after": 4,
    "focus": "Ein unzuverlässiger Hinweisgeber",
    "note": "Ein psychisch auffälliger Mann lenkt die Ermittlungen zeitweise in eine Sackgasse."
   },
   {
    "after": 6,
    "focus": "Ermittlungsstillstand",
    "note": "Trotz Reihenuntersuchung bleibt der Fall über zwei Jahrzehnte ungelöst, bis 2025 ein neuer DNA-Massentest angesetzt wird."
   }
  ],
  "clues": [
   {
    "cat": "tatort",
    "label": "Fundort",
    "title": "Gefesselt in der eigenen Wohnung",
    "text": "Am 12. November 2003 wird der 29-jährige Kellner Tino Werner tot in seiner Wohnung in Bad Driburg gefunden. Die Obduktion ergibt: Er wurde gefesselt und mit dem durchtrennten Kabel eines Staubsaugers stranguliert. Einbruchsspuren gibt es keine – die Tür weist keine Beschädigung auf, kein Fenster wurde aufgehebelt. Für die Ermittler bedeutet das: Der Täter muss von Tino Werner selbst in die Wohnung gelassen worden sein, was auf eine Person aus seinem näheren Bekannten- oder Kontaktkreis hindeutet. Eine zufällige, gewaltsame Tat eines Unbekannten erscheint dadurch von Anfang an unwahrscheinlich. Diese Spurenlage prägt die gesamte spätere Ermittlungsrichtung – und führt die Polizei 2003 zunächst tief in das persönliche Umfeld des Opfers, ohne dass sich daraus ein Name herauskristallisiert.",
    "src": "Radio Hochstift, Urteilsbericht vom 20.05.2026",
    "url": "https://www.radiohochstift.de/nachrichten/paderborn-hoexter/lebenslange-haft-fuer-59-jaehrigen-wegen-mordes-an-bad-driburger-tino-werner.html"
   },
   {
    "cat": "forensik",
    "label": "Erste DNA-Reihenuntersuchung",
    "title": "Speichelproben ohne Treffer",
    "text": "Noch im Jahr des Mordes und im Folgejahr führt die Polizei eine erste DNA-Reihenuntersuchung im Umfeld des Opfers durch – ein aufwendiges Verfahren, bei dem zahlreiche Männer aus Bad Driburg und Umgebung um eine freiwillige Speichelprobe gebeten werden. Trotz des Aufwands bringt die Untersuchung 2003 und 2004 keinen Treffer: Die am Tatort und am Leichnam gesicherten Spuren lassen sich keiner der getesteten Personen zuordnen. Die Ermittlungen geraten ins Stocken. Ohne moderne Auswertungsmethoden, wie sie erst zwei Jahrzehnte später zur Verfügung stehen, bleibt die entscheidende Spur zunächst unlesbar. Der Fall wird nach und nach zu den Akten gelegt, ohne dass ein Verdächtiger angeklagt werden kann – ein sogenannter Cold Case.",
    "src": "ad-hoc-news.de (dpa), 05.11.2025",
    "url": "https://www.ad-hoc-news.de/unterhaltung/kultur/rund-22-jahre-lang-liefen-die-ermittlungen-in-einem-mordfall-in-bad/68325290"
   },
   {
    "cat": "zeuge",
    "label": "Das verschwundene Auto",
    "title": "Ein Wagen taucht Tage später wieder auf",
    "text": "Tino Werners Auto, das gewöhnlich vor seinem Wohnhaus stand, ist nach der Tat zunächst spurlos verschwunden. Erst mehrere Tage später wird es auf einem öffentlichen Parkplatz weiter außerhalb von Bad Driburg entdeckt – ordentlich abgestellt, unauffällig. Für die Ermittler ergibt sich daraus eine nachvollziehbare Theorie: Wer auch immer das Fahrzeug dorthin gebracht hat, wollte den Eindruck erwecken, Tino Werner sei verreist, um die Entdeckung der Leiche und den Beginn der Ermittlungen hinauszuzögern. Diese Inszenierung spricht gegen eine Spontantat und für einen Täter, der nach der Tat kühl und überlegt handelte. Wer das Auto gefahren hat, bleibt zu diesem Zeitpunkt jedoch offen.",
    "src": "SCHWULISSIMO.de, Urteilsbericht vom 21.05.2026",
    "url": "https://schwulissimo.de/neuigkeiten/urteil-nach-23-jahren-mord-schwulem-kellner-nrw"
   },
   {
    "cat": "motiv",
    "label": "Erste Ermittlungshypothese",
    "title": "Verdacht im persönlichen Umfeld",
    "text": "Weil keine Einbruchsspuren vorliegen und Tino Werner offen schwul lebte, richtet sich der Anfangsverdacht der Polizei 2003 auf sein persönliches Umfeld: Man vermutet eine Tat unter Schwulen – ein Verbrechen im Kontext einer Beziehung, eines Flirts oder eines privaten Konflikts innerhalb seines Bekanntenkreises. Diese Hypothese bestimmt jahrelang die Ermittlungsrichtung und die Auswahl der für die Reihenuntersuchung angefragten Männer. Erst der Prozess mehr als zwei Jahrzehnte später zeigt, wie sehr diese frühe Festlegung in die Irre führte: Weder ein homophob motiviertes Tatmotiv noch eine nähere Beziehung zwischen Täter und Opfer lassen sich am Ende nachweisen. Tatsächlich hatten Täter und Opfer nach den Feststellungen des Gerichts kaum persönlichen Kontakt.",
    "src": "ad-hoc-news.de (dpa), 05.11.2025",
    "url": "https://www.ad-hoc-news.de/unterhaltung/kultur/rund-22-jahre-lang-liefen-die-ermittlungen-in-einem-mordfall-in-bad/68325290"
   },
   {
    "cat": "zeuge",
    "label": "Eine irreführende Spur",
    "title": "Ein unzuverlässiger Hinweisgeber",
    "text": "Im Lauf der jahrelangen, ergebnislosen Ermittlungen meldet sich ein psychisch auffälliger Mann bei der Polizei und macht Angaben zu dem Fall. Seine Hinweise binden für einige Zeit Ermittlungskapazitäten der ohnehin dünn besetzten Cold-Case-Ermittlungen, erweisen sich am Ende aber als nicht belastbar und führen nicht zum eigentlichen Täter. Solche Fehlspuren sind in lange zurückliegenden, öffentlich bekannten Fällen keine Seltenheit: Je länger ein Mord ungeklärt bleibt und je mehr mediale Aufmerksamkeit er über die Jahre erhält, desto mehr vermeintliche Hinweise – manche gut gemeint, manche verwirrt, wenige böswillig – erreichen die Ermittler und müssen einzeln geprüft und wieder verworfen werden, ehe die eigentlich entscheidende Spur überhaupt in den Blick geraten kann.",
    "src": "Neue Westfälische (nw.de), Prozessbericht vom 30.03.2026",
    "url": "https://www.nw.de/lokal/kreis_hoexter/bad_driburg/24301938_Mordfall-Tino-Werner-aus-Bad-Driburg-Psychisch-Kranker-fuehrt-Polizei-in-die-Irre.html"
   },
   {
    "cat": "digital",
    "label": "Raubgut",
    "title": "Portemonnaie, Handy und Webcam fehlen",
    "text": "Neben der Inszenierung mit dem Auto fällt den Ermittlern ein weiteres Detail auf: Aus Tino Werners Wohnung fehlen sein Portemonnaie mit rund 100 bis 150 Euro Bargeld aus seiner Kellnerbörse, sein Mobiltelefon und eine Webcam. Diese Gegenstände tauchen nie wieder auf. Für die Ermittler ist das ein wichtiges Indiz: Es spricht gegen ein rein zwischenmenschliches Motiv wie Eifersucht oder einen eskalierten Streit und für ein Element von Bereicherung. Handy und Webcam wären grundsätzlich auch digital nachverfolgbar gewesen, doch im Jahr 2003 fehlten den Ermittlern die technischen Mittel, um Geräte dieser Art zeitnah zurückzuverfolgen – ein Umstand, der die Aufklärung zusätzlich erschwerte.",
    "src": "ad-hoc-news.de (dpa), 05.11.2025",
    "url": "https://www.ad-hoc-news.de/unterhaltung/kultur/rund-22-jahre-lang-liefen-die-ermittlungen-in-einem-mordfall-in-bad/68325290"
   },
   {
    "cat": "forensik",
    "label": "Der Cold-Case-Durchbruch",
    "title": "120 Speichelproben, ein Treffer",
    "text": "Anfang 2025 nimmt sich eine Cold-Case-Einheit des jahrzehntealten Falls erneut an. Die damals gesicherten Spuren vom Tatort und vom Leichnam werden mit modernen wissenschaftlichen Methoden neu ausgewertet, die 2003 noch nicht zur Verfügung standen. Parallel dazu läuft eine weitere Massenuntersuchung: 120 bekannte Kontaktpersonen des Opfers werden erneut um eine Speichelprobe gebeten. Diesmal führt eine konkrete Spur zu einem Treffer – zu einem heute 58 Jahre alten Mann. Nach mehr als zwei Jahrzehnten ohne greifbaren Verdächtigen ist das der entscheidende Wendepunkt der Ermittlungen: Aus einem der 120 getesteten Kontakte wird binnen weniger Monate ein Angeklagter vor dem Landgericht Paderborn.",
    "src": "Radio Hochstift, Urteilsbericht vom 20.05.2026",
    "url": "https://www.radiohochstift.de/nachrichten/paderborn-hoexter/lebenslange-haft-fuer-59-jaehrigen-wegen-mordes-an-bad-driburger-tino-werner.html"
   },
   {
    "cat": "forensik",
    "label": "Doppelter DNA-Fund",
    "title": "Spuren am Opfer und im Auto",
    "text": "Die entscheidenden Spuren finden sich an zwei Stellen: am Körper des Opfers und im Fahrzeug, das Tage nach der Tat weit außerhalb von Bad Driburg auftauchte. Beide DNA-Spuren lassen sich derselben Person zuordnen – dem damaligen Nachbarn. Nach den Feststellungen des Gerichts hatten die beiden Männer kaum persönlichen Kontakt; eine harmlose Erklärung für die Spuren, etwa ein zufälliger Kontakt oder eine Leihgabe des Wagens, erscheint der Kammer deshalb unrealistisch. Die Kombination aus Spuren am Körper und im Fluchtfahrzeug verknüpft eine Person gleich zweifach mit der Tat: einmal mit dem eigentlichen Angriff, einmal mit der anschließenden Vertuschung.",
    "src": "SCHWULISSIMO.de, Urteilsbericht vom 21.05.2026",
    "url": "https://schwulissimo.de/neuigkeiten/urteil-nach-23-jahren-mord-schwulem-kellner-nrw"
   },
   {
    "cat": "verhoer",
    "label": "Die Koffer-Lüge",
    "title": "„Er wollte doch verreisen“",
    "text": "Mit dem DNA-Treffer konfrontiert, muss sich der Verdächtige an seine eigene Aussage von 2003 messen lassen: Damals hatte er der Polizei erzählt, er habe gesehen, wie Tino Werner mit einem Koffer habe verreisen wollen. Diese Version zerbricht im Prozess: Das Opfer wurde am Folgetag zur Arbeit erwartet, und niemand in seinem Bekanntenkreis wusste von Reiseplänen. Hinzu kommt die Aussage seiner damaligen Partnerin: Sie will nach der Tat auffällig viele kleine Geldscheine in seinem Portemonnaie gesehen haben – zu einer Zeit, in der der Handwerker nach Erkenntnissen der Ermittler in finanziellen Schwierigkeiten steckte. Eine Verurteilung wegen Totschlags schließt die Kammer aus, da weder Opfer noch Angeklagter als jähzornig galten – die Tat wirkt geplant, nicht impulsiv.",
    "src": "SCHWULISSIMO.de, Urteilsbericht vom 21.05.2026",
    "url": "https://schwulissimo.de/neuigkeiten/urteil-nach-23-jahren-mord-schwulem-kellner-nrw"
   },
   {
    "cat": "prozess",
    "label": "Urteilsverkündung",
    "title": "Lebenslang wegen Habgier – nicht wegen Hass",
    "text": "Am 20. Mai 2026 verurteilt das Landgericht Paderborn den heute 58-Jährigen wegen Mordes zu lebenslanger Haft. Das Gericht stellt klar: Ein homophob motiviertes Tatmotiv, wie es die Ermittler 2003 zunächst vermutet hatten, ließ sich nicht nachweisen. Ausschlaggebend war stattdessen Habgier – der Raub von Bargeld, Handy und Webcam sowie die finanzielle Notlage des Angeklagten zur Tatzeit. Totschlag schloss die Kammer aus, da weder Opfer noch Angeklagter als jähzornig galten. Für die Familie, die den Prozess als Nebenkläger begleitete, bedeutet das Urteil ein Ende der jahrzehntelangen Ungewissheit. Die Schwester des Opfers, Brigitte Rehermann, sagte dem WDR, die Vernehmungen und Beweise der vergangenen Monate hätten nach 22 Jahren alles wieder hochkommen lassen. Die Verteidigung kündigte umgehend Revision zum Bundesgerichtshof an.",
    "quote": "„Wir hatten 22 Jahre Zeit bis zu diesem Tag, aber durch die ganzen Vernehmungen und Beweise ist alles wieder hochgekommen.“",
    "src": "SCHWULISSIMO.de, Urteilsbericht vom 21.05.2026 (Zitat gegenüber dem WDR)",
    "url": "https://schwulissimo.de/neuigkeiten/urteil-nach-23-jahren-mord-schwulem-kellner-nrw"
   }
  ],
  "links": [
   {
    "t": "SCHWULISSIMO: Urteil nach 23 Jahren – Lebenslange Haft für Mörder von Tino Werner",
    "u": "https://schwulissimo.de/neuigkeiten/urteil-nach-23-jahren-mord-schwulem-kellner-nrw",
    "kind": "artikel"
   },
   {
    "t": "Radio Hochstift: Lebenslange Haft für 58-Jährigen wegen Mordes an Bad Driburger Tino Werner",
    "u": "https://www.radiohochstift.de/nachrichten/paderborn-hoexter/lebenslange-haft-fuer-59-jaehrigen-wegen-mordes-an-bad-driburger-tino-werner.html",
    "kind": "artikel"
   },
   {
    "t": "ad-hoc-news.de (dpa): Schwulenhass? Prozess nach Mord an Kellner vor 22 Jahren",
    "u": "https://www.ad-hoc-news.de/unterhaltung/kultur/rund-22-jahre-lang-liefen-die-ermittlungen-in-einem-mordfall-in-bad/68325290",
    "kind": "artikel"
   },
   {
    "t": "Radio Hochstift: Anwälte des Verurteilten legen Revision ein",
    "u": "https://www.radiohochstift.de/nachrichten/paderborn-hoexter/urteil-im-fall-tino-werner-aus-bad-driburg-anwaelte-des-verurteilten-legen-revision-ein.html",
    "kind": "artikel"
   },
   {
    "t": "Neue Westfälische: Psychisch Kranker führt Polizei in die Irre",
    "u": "https://www.nw.de/lokal/kreis_hoexter/bad_driburg/24301938_Mordfall-Tino-Werner-aus-Bad-Driburg-Psychisch-Kranker-fuehrt-Polizei-in-die-Irre.html",
    "kind": "artikel"
   }
  ],
  "solution": {
   "who": "Michael L. (58), der Nachbar",
   "text": "Über 22 Jahre lang gilt der Mord an Tino Werner als unaufklärbar. Die Ermittler von 2003 vermuten einen Täter aus dem persönlichen Umfeld des offen schwul lebenden Kellners, können aber trotz einer ersten DNA-Reihenuntersuchung niemanden konkret belasten. Erst eine erneute Auswertung der alten Spuren mit moderner Technik und ein zweiter Massentest mit Speichelproben von 120 bekannten Kontaktpersonen bringen Anfang 2025 den Durchbruch: Die entscheidende Spur führt zu einem damaligen Nachbarn, der zur Tatzeit finanzielle Probleme hatte. DNA dieses Mannes findet sich sowohl am Körper des Opfers als auch im Fahrzeug, das er nach der Tat weit außerhalb des Ortes abstellte, um ein Verreisen vorzutäuschen. Vor der Polizei hatte er 2003 behauptet, Werner mit einem Koffer weggehen gesehen zu haben – eine Geschichte, die sich als Lüge erweist. Das Landgericht Paderborn verurteilt den heute 58-Jährigen wegen Mordes aus Habgier zu lebenslanger Haft. Ausdrücklich stellt das Gericht klar, dass sich das ursprünglich vermutete homophobe Tatmotiv nicht bestätigt hat: Es ging um Bargeld, ein Mobiltelefon und eine Webcam, nicht um Hass. Die Verteidigung kündigte Revision beim Bundesgerichtshof an, sodass der Fall trotz des Urteils weiterhin nicht vollständig abgeschlossen ist.",
   "verdict": "Landgericht Paderborn, Urteil vom 20. Mai 2026, lebenslange Freiheitsstrafe wegen Mordes aus Habgier; Revision von der Verteidigung angekündigt",
   "status": "nicht rechtskräftig"
  }
 },
 {
  "id": "it-yara-gambirasio-2010",
  "land": "Italien",
  "title": "Ignoto 1",
  "subtitle": "Der Mord an Yara Gambirasio und Italiens größte DNA-Reihenuntersuchung",
  "file": "Omicidio di Yara Gambirasio / Corte d'Assise di Bergamo",
  "place": "Brembate di Sopra / Chignolo d'Isola, Provinz Bergamo, Lombardei",
  "date": "26. November 2010",
  "year": 2010,
  "court": "Schwurgericht Bergamo",
  "difficulty": 4,
  "perpCount": 1,
  "teaser": "Ein Mädchen verschwindet auf den letzten 700 Metern ihres Heimwegs. Die Antwort liegt vier Jahre lang verborgen im Erbgut eines toten Busfahrers.",
  "tags": [
   "Bergamo",
   "2010",
   "DNA-Massenscreening",
   "Turnhalle"
  ],
  "victim": {
   "name": "Yara G. (13)",
   "dossier": "Yara Gambirasio wächst in Brembate di Sopra auf, einer Kleinstadt in der Lombardei zwischen Bergamo und Mailand, gemeinsam mit ihren Eltern und drei jüngeren Geschwistern. Die Familie lebt zurückgezogen und katholisch geprägt; der Vater arbeitet als Handwerker, die Mutter kümmert sich um die vier Kinder. Yara besucht die Mittelschule und ist, wie Nachbarn und Lehrer später berichten, ein aufgewecktes, sportliches Mädchen mit vielen Freundinnen. Ihre große Leidenschaft ist die Gymnastik: Mehrmals wöchentlich trainiert sie im örtlichen Sportzentrum, wo sie zu den zuverlässigsten und ehrgeizigsten jungen Athletinnen zählt. Am Tag ihres Verschwindens bereitet sich ihr Verein auf einen Wettkampf vor, für den Yara noch eine letzte Besorgung erledigen will. Freunde beschreiben sie als fürsorglich gegenüber jüngeren Kindern im Verein und als jemanden, der Verabredungen zuverlässig einhält - ein Umstand, der ihre Familie schon in den ersten Stunden nach ihrem Verschwinden alarmiert, weil ein unangekündigtes Fernbleiben so gar nicht zu ihr passt. In der Schule gilt sie als gewissenhaft, im Freundeskreis als loyal. Die Gemeinde Brembate di Sopra, in der viele einander kennen, beschreibt sie einhellig als unauffälliges, behütetes Kind aus geordneten Verhältnissen.",
   "lastDay": "Am Freitagabend, den 26. November 2010, verlässt Yara gegen 17:30 Uhr ihr Zuhause, um im nahegelegenen Sportzentrum von Brembate di Sopra eine Musikanlage für einen Gymnastikwettkampf am folgenden Wochenende abzuliefern. Gegen 18:30 bis 18:45 Uhr verlässt sie das Zentrum wieder allein, um die rund 700 Meter nach Hause zu Fuß zurückzulegen - ein Weg, den sie unzählige Male gegangen ist. Zuhause kommt sie nie an. Als sie zum Abendessen nicht erscheint, schlägt die Familie noch am selben Abend Alarm und verständigt die Carabinieri. Eine der größten Suchaktionen der italienischen Kriminalgeschichte beginnt, an der sich Hunderte Freiwillige beteiligen. Erst drei Monate später, am 26. Februar 2011, entdeckt ein Mann beim Fliegen eines Modellflugzeugs zufällig ihre stark verweste Leiche in einem Feld bei Chignolo d'Isola, etwa zehn Kilometer von Brembate entfernt."
  },
  "intro": [
   "Am Abend des 26. November 2010 verschwindet die 13-jährige Yara Gambirasio auf einem Fußweg, den sie ihr Leben lang gegangen ist: den letzten 700 Metern zwischen Sportzentrum und Elternhaus in Brembate di Sopra. Die Carabinieri starten noch in derselben Nacht eine Fahndung, binnen weniger Tage durchkämmen Hunderte Freiwillige, Hubschrauber und Spürhunde die Region. Drei Monate vergehen ohne eine einzige verlässliche Spur - bis ein Zufallsfund alles verändert.",
   "Die erste greifbare Spur führt in die falsche Richtung: Ein junger Mann aus der Nachbarschaft wird festgenommen, nachdem Ermittler ein abgehörtes Telefonat missdeuten. Erst unabhängige Dolmetscher stellen klar, dass sein Satz nichts mit der Tat zu tun hat - er kommt frei. Als Yaras Leiche im Februar 2011 gefunden wird, scheint auch die Todesursache zunächst mehrdeutig: Schnittwunden, ein Kopftreffer, keine eindeutige Vergewaltigung. Auf ihrer Kleidung sichern Gerichtsmediziner jedoch männliches Erbgut.",
   "Die einzige Spur, die bleibt, ist eine DNA, zu der es in keiner Datenbank einen Treffer gibt. Anstatt aufzugeben, entscheiden sich die Ermittler für ein beispielloses Mittel: Sie wollen die Region Mann für Mann durchtesten. Was folgt, ist die größte DNA-Reihenuntersuchung in der Geschichte Italiens - ein Verfahren, das über Jahre ins Leere läuft, bis eine zufällige Nebenspur aus einem völlig anderen Ermittlungsverfahren die entscheidende Wendung bringt."
  ],
  "suspects": [
   {
    "id": "bossetti",
    "name": "Massimo Bossetti (44)",
    "init": "M",
    "role": "Bauarbeiter aus Mapello",
    "bio": "Bauarbeiter aus Mapello bei Bergamo, verheiratet, Vater von drei Kindern, kein Vorstrafenregister. Kein bekannter persönlicher Kontakt zu Yara oder ihrer Familie. Gegen ihn spricht: Seine DNA stimmt exakt mit der Spur überein, die auf Yaras Unterwäsche gesichert wurde. Für ihn spricht: Er beteuert durchgehend seine Unschuld, seine Frau bestätigt ein Alibi, und er will Chignolo d'Isola kaum kennen."
   },
   {
    "id": "bruder",
    "name": "Der Bruder",
    "init": "B",
    "role": "Leiblicher Bruder des Hauptverdächtigen",
    "bio": "Gezeugt von derselben Mutter und demselben verstorbenen Busfahrer wie „Ignoto 1“. Genetisch gehört er exakt zu jener kleinen Familiengruppe, auf die sich die Ermittler nach Jahren einengen. Erst der Abgleich der vollständigen Kern-DNA - nicht nur der mütterlichen Linie - kann klären, welcher der Söhne tatsächlich infrage kommt."
   },
   {
    "id": "discobesucher",
    "name": "Der Diskobesucher",
    "init": "D",
    "role": "Zufälliger Teiltreffer in fremder Akte",
    "bio": "Ein junger Mann, dessen DNA Jahre zuvor in einem ganz anderen Ermittlungsverfahren gespeichert wurde. Sein Profil teilt mehrere Merkmale mit der Spur von Yaras Kleidung - genug, um Ermittler auf die Fährte einer ganzen Verwandtschaft zu bringen, obwohl er selbst nachweislich nichts mit der Tat zu tun hat."
   },
   {
    "id": "nachbar",
    "name": "Der zu Unrecht Festgenommene",
    "init": "N",
    "role": "Nachbar, erste Festnahme",
    "bio": "Junger Nachbar aus Brembate, als Erster festgenommen, nachdem ein abgehörtes Telefonat falsch übersetzt wurde. Er soll laut erster Übertragung ein Geständnis gemurmelt haben - tatsächlich bat er nur darum, dass jemand ans Telefon geht. Nach wenigen Tagen wird er entlastet und aus der Untersuchungshaft entlassen."
   },
   {
    "id": "trainerin",
    "name": "Die Trainerin",
    "init": "T",
    "role": "Übungsleiterin im Sportzentrum",
    "bio": "Arbeitet in Yaras Sportzentrum. Auf einem Ärmel von Yaras Jacke findet die Spurensicherung ihr Blut. In der Nacht von Yaras Verschwinden soll sie ungewöhnlich aufgelöst gewirkt haben, und ausgerechnet aus diesem Zeitraum löscht sie SMS mit ihrem Bruder - für die Verteidigung ein willkommener Ansatzpunkt."
   },
   {
    "id": "baustellenkollege",
    "name": "Der Baustellenkollege",
    "init": "K",
    "role": "Angebliche Ausrede der Verteidigung",
    "bio": "Einer von mehreren Männern, die auf denselben Baustellen wie Bossetti arbeiteten und theoretisch Zugriff auf dieselben Werkzeuge gehabt hätten. Bossettis Verteidigung deutete an, ihm seien kurz vor der Tat Messer, Ahle und Kelle gestohlen worden. Ein konkreter Name oder Tatnachweis gegen einen Kollegen existiert jedoch nie."
   }
  ],
  "truth": {
   "taeter": [
    "bossetti"
   ],
   "helfer": []
  },
  "policeTrack": [
   {
    "after": 1,
    "focus": "Unfall, Entführung oder Flucht?",
    "note": "Ohne Leiche und ohne Tatverdächtigen bleibt zunächst jede Erklärung denkbar."
   },
   {
    "after": 3,
    "focus": "Falscher Verdacht entkräftet",
    "note": "Die vorschnelle erste Festnahme erweist sich als Übersetzungsfehler - die Ermittler stehen wieder bei null."
   },
   {
    "after": 4,
    "focus": "Massenscreening „Ignoto 1“",
    "note": "Die Soko setzt auf eine beispiellose Reihenuntersuchung der männlichen Bevölkerung der Region."
   },
   {
    "after": 7,
    "focus": "Eine Familie im Visier",
    "note": "Über eine zufällige Nebenspur verengt sich der Kreis erstmals auf eine ganz bestimmte Verwandtschaft."
   },
   {
    "after": 8,
    "focus": "Verdeckter Treffer",
    "note": "Eine unbemerkte Speichelprobe liefert den entscheidenden Abgleich - der Hauptverdächtige wird festgenommen."
   }
  ],
  "clues": [
   {
    "cat": "tatort",
    "label": "Zufallsfund im Feld",
    "title": "Ein Modellflugzeug führt zur Entdeckung",
    "text": "Drei Monate nach Yaras Verschwinden, am 26. Februar 2011, lässt ein Mann in einem Feld bei Chignolo d'Isola, rund zehn Kilometer von Brembate di Sopra entfernt, ein Modellflugzeug steigen. Als das Fluggerät abstürzt und er es bergen will, entdeckt er in der Böschung eine stark verweste Leiche. Die Carabinieri identifizieren den Fund noch am selben Tag anhand persönlicher Gegenstände als Yara Gambirasio. Der Ort liegt weit außerhalb jedes Bereichs, den die Suchtrupps in den Wochen zuvor systematisch abgesucht hatten - ein Hinweis darauf, dass die Leiche entweder dorthin transportiert oder erst später dort abgelegt wurde. Warum der Fundort so weit vom letzten gesicherten Weg entfernt liegt, den Yara ging, bleibt zu diesem frühen Zeitpunkt der Ermittlungen vollkommen offen.",
    "src": "Wikipedia: Murder of Yara Gambirasio",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Yara_Gambirasio"
   },
   {
    "cat": "forensik",
    "label": "Rechtsmedizinischer Befund",
    "title": "Keine einzelne Wunde war tödlich",
    "text": "Die Rechtsmedizin dokumentiert am Leichnam mehrere tiefe, für sich genommen nicht tödliche Schnittverletzungen an Hals, Rücken und Handgelenken sowie eine massive Kopfverletzung - Spuren, die auf einen spitzen Gegenstand wie einen Nagel, eine Ahle oder ein Messer hindeuten. Keine dieser Verletzungen allein hätte Yara umgebracht. Todesursache war letztlich eine Kombination aus Blutverlust und Unterkühlung: Sie wurde verletzt, aber lebend im Freien zurückgelassen und starb im Lauf der eiskalten Novembernacht. Eine eindeutige sexuelle Nötigung lässt sich nicht nachweisen, doch auf der Unterwäsche und dem oberen Bund der Leggings sichern die Ermittler männliche DNA-Spuren - insgesamt werden am Körper und an der Kleidung elf unterschiedliche männliche Profile gefunden, von denen die meisten nie einer Person zugeordnet werden können.",
    "src": "ANSA: Court explains Yara killer life sentence",
    "url": "https://www.ansa.it/english/news/general_news/2016/09/28/court-explains-yara-killer-life-sentence_f524f8e0-4890-40bc-956e-4ac61e9fa4ec.html"
   },
   {
    "cat": "zeuge",
    "label": "Falsche erste Festnahme",
    "title": "Ein missverstandener Satz",
    "text": "Nur wenige Tage nach Yaras Verschwinden nehmen Ermittler einen jungen Mann aus der Nachbarschaft fest. Grundlage ist ein abgehörtes Telefonat, in dem er auf Arabisch einen Satz sagt, den ein erster Dolmetscher als sinngemäßes Schuldeingeständnis übersetzt. Die Festnahme sorgt landesweit für Schlagzeilen - scheinbar ist der Fall gelöst. Doch als weitere, unabhängige Übersetzer die Aufnahme prüfen, stellt sich heraus: Der Mann bittet lediglich darum, dass jemand ans Telefon geht, nicht um Vergebung für eine Tat. Er wird nach wenigen Tagen wieder freigelassen. Der Fall zeigt schon in dieser frühen Phase, wie leicht sich Ermittlungen in eine falsche Richtung lenken lassen - und wie wenig belastbar erste Verdachtsmomente sind.",
    "src": "Wikipedia: Murder of Yara Gambirasio",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Yara_Gambirasio"
   },
   {
    "cat": "dokument",
    "label": "Die Spur ohne Namen",
    "title": "„Ignoto 1“ - eine Formel wird zur Jagd",
    "text": "Da sich in keiner polizeilichen DNA-Datenbank ein Treffer zur männlichen Spur auf Yaras Kleidung findet, geben Ermittler dem unbekannten Träger einen Arbeitsnamen: „Ignoto 1“, Unbekannter Nummer eins. Um ihn zu identifizieren, entscheidet sich die Staatsanwaltschaft Bergamo für ein in Italien beispielloses Vorgehen: den systematischen Abgleich Tausender freiwilliger Speichelproben von Männern aus der Region. Über mehrere Jahre hinweg werden am Ende mehr als 22.000, nach späteren Angaben sogar rund 25.700 DNA-Profile gesammelt und verglichen - ein Verfahren, das mehrere Millionen Euro kostet und als größte genetische Reihenuntersuchung in der italienischen Kriminalgeschichte gilt. Unter den ersten Zehntausenden Getesteten findet sich jedoch kein einziger Treffer.",
    "src": "L'Unione Sarda English: Gambirasio case, Bossetti wins the appeal",
    "url": "https://www.unionesarda.it/en/italy/gambirasio-case-bossetti-wins-the-appeal-he-will-be-able-to-access-the-exhibits-cqeeenlx"
   },
   {
    "cat": "zeuge",
    "label": "Blut auf dem Jackenärmel",
    "title": "Die Trainerin und ihr Schweigen",
    "text": "Die Ermittler richten ihren Blick zwischenzeitlich auf das direkte Umfeld: Auf dem Ärmel von Yaras Jacke findet die Spurensicherung Blut, das sich per DNA einer Übungsleiterin aus Yaras Sportzentrum zuordnen lässt. Zur Nacht von Yaras Verschwinden befragt, berichtet der Vater der Frau später, seine Tochter habe die ganze Nacht geweint, ohne einen Grund zu nennen. Bei ihrer eigenen Vernehmung will sich die Trainerin an nichts erinnern - kann aber auch nicht erklären, warum sie sich ausgerechnet in den Stunden von Yaras Verschwinden per SMS mit ihrem Bruder austauschte und diese Nachrichten anschließend gezielt löschte, während sie Nachrichten davor und danach unangetastet ließ.",
    "src": "Wikipedia: Murder of Yara Gambirasio",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Yara_Gambirasio"
   },
   {
    "cat": "dokument",
    "label": "Zufallstreffer in fremder Akte",
    "title": "Gemeinsame Merkmale, ein Familienname",
    "text": "Die entscheidende Wendung kommt aus einem völlig anderen Verfahren: Die DNA eines jungen Mannes, gespeichert im Rahmen einer unabhängigen Ermittlung nach einem nächtlichen Vorfall, teilt mehrere genetische Merkmale mit „Ignoto 1“ - zu viele für einen Zufall, zu wenige für eine Identität. Das Muster deutet auf eine Verwandtschaft ersten oder zweiten Grades hin. Über den jungen Mann führt die Spur zu seinem Onkel, einem 1999 verstorbenen Busfahrer aus der Region Bergamo. Die Ermittler rekonstruieren dessen Genom über lebende Verwandte - und stellen fest: Die beiden bekannten, ehelichen Söhne des Busfahrers stimmen nicht mit „Ignoto 1“ überein. Es muss ein weiteres, bislang unbekanntes Kind geben.",
    "src": "Wikipedia: Murder of Yara Gambirasio",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Yara_Gambirasio"
   },
   {
    "cat": "dokument",
    "label": "Die Bekannte des Busfahrers",
    "title": "Ein Geheimnis, das niemand kannte",
    "text": "Ermittler rekonstruieren die Kontakte des verstorbenen Busfahrers aus den 1970er-Jahren und stoßen auf eine frühere Bekannte, die damals mit ihm denselben Bus zur Arbeit nahm. Ihre DNA wird abgeglichen - mit eindeutigem Ergebnis: „Ignoto 1“ muss einer ihrer Söhne sein. Für die Frau, verheiratet und Mutter mehrerer Kinder, bedeutet das eine doppelte Erschütterung, denn die genetische Auswertung zeigt zugleich, dass ihre Kinder nicht vom eigenen Ehemann abstammen - ein Umstand, von dem dieser selbst nie erfahren hatte. Unter ihren Söhnen befindet sich ein Bauarbeiter aus Mapello: Massimo Bossetti. Die Ermittler beobachten ihn ab diesem Zeitpunkt monatelang, ohne ihn mit ihrem Verdacht zu konfrontieren.",
    "src": "Wikipedia: Murder of Yara Gambirasio",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Yara_Gambirasio"
   },
   {
    "cat": "forensik",
    "label": "Verdeckte Probenentnahme",
    "title": "Eine Verkehrskontrolle als Falle",
    "text": "Um nicht vorzeitig Verdacht zu wecken und die knappe Vergleichsmenge der Originalspur nicht zu riskieren, wählen die Ermittler einen Umweg: Sie inszenieren eine routinemäßig wirkende Verkehrskontrolle mit Atemalkoholtest, bei der Bossetti - ohne es zu wissen - Speichel abgibt. Das Probenmaterial wird für einen verdeckten DNA-Abgleich verwendet. Wenige Tage später steht das Ergebnis fest: Die Probe stimmt mit der genetischen Spur überein, die als Asservat „31 G20“ seit Jahren in einem versiegelten Karton beim Landgericht Bergamo lagert - jener Spur, die 2010 auf Yaras Leggings und Unterwäsche gesichert wurde. Am 16. Juni 2014 wird Massimo Bossetti festgenommen.",
    "src": "L'Unione Sarda English: Yara case, the leggings and DNA tests that framed Bossetti",
    "url": "https://www.unionesarda.it/en/italy/yara-case-the-leggings-and-dna-tests-that-framed-bossetti-for-the-first-time-in-the-courtroom-wrq8g5fn"
   },
   {
    "cat": "verhoer",
    "label": "Die Verteidigungslinie",
    "title": "Nasenbluten und gestohlenes Werkzeug",
    "text": "In seinen Vernehmungen bestreitet Bossetti jede Beteiligung. Er erklärt sich die DNA-Spur zunächst mit eigenem Nasenbluten, das seine Spuren überallhin verschleppt haben könne, später mit einer möglichen Verunreinigung der Probe im Labor. Zudem gibt er an, ihm seien kurz vor Yaras Verschwinden Werkzeuge von der Baustelle gestohlen worden - ein Messer, eine Ahle, eine Maurerkelle -, die blutverschmiert gewesen sein könnten. Die Ermittler widersprechen: Die Probe sei von exzellenter Qualität und lasse keinen Raum für eine Verunreinigung. Bossettis Ehefrau bestätigt sein Alibi für den Tatabend - ihre Aussage wird jedoch durch abgehörte Telefonate infrage gestellt.",
    "quote": "Das Werkzeug mag meins gewesen sein, aber die Hand, die sie getötet hat, war nicht meine. (sinngemäße Übersetzung)",
    "src": "Wikipedia: Murder of Yara Gambirasio",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Yara_Gambirasio"
   },
   {
    "cat": "prozess",
    "label": "Das Urteil",
    "title": "„Die DNA beweist seine Schuld“",
    "text": "Am 1. Juli 2016 verurteilt das Schwurgericht Bergamo Massimo Bossetti wegen Mordes, begangen mit besonderer Grausamkeit und in sexuellem Kontext, zu lebenslanger Haft. In der 158 Seiten starken schriftlichen Urteilsbegründung, veröffentlicht im September 2016, bezeichnen die Richter die Tat als Tötungsdelikt von beispielloser Schwere, begangen im Zusammenhang mit sexuellen Annäherungsversuchen, die Yara mutmaßlich zurückgewiesen habe. Die DNA-Spur auf der Unterwäsche sei zweifelsfrei und auf absolut zuverlässige Weise Bossetti zugeordnet worden; die Verteidigung habe dem nichts Stichhaltiges entgegensetzen können. Das Urteil wird im Juli 2017 vom Berufungsgericht Brescia bestätigt und am 12. Oktober 2018 vom Kassationsgerichtshof endgültig rechtskräftig.",
    "quote": "Die Anwesenheit der DNA des Angeklagten ist der Beweis für seine Schuld. (Übersetzung aus der Urteilsbegründung)",
    "src": "ANSA: Court explains Yara killer life sentence",
    "url": "https://www.ansa.it/english/news/general_news/2016/09/28/court-explains-yara-killer-life-sentence_f524f8e0-4890-40bc-956e-4ac61e9fa4ec.html"
   }
  ],
  "links": [
   {
    "t": "Murder of Yara Gambirasio (Wikipedia)",
    "u": "https://en.wikipedia.org/wiki/Murder_of_Yara_Gambirasio",
    "kind": "artikel"
   },
   {
    "t": "Court explains Yara killer life sentence (ANSA)",
    "u": "https://www.ansa.it/english/news/general_news/2016/09/28/court-explains-yara-killer-life-sentence_f524f8e0-4890-40bc-956e-4ac61e9fa4ec.html",
    "kind": "artikel"
   },
   {
    "t": "Yara case: die Leggings und DNA-Tests, die Bossetti belasteten (L'Unione Sarda)",
    "u": "https://www.unionesarda.it/en/italy/yara-case-the-leggings-and-dna-tests-that-framed-bossetti-for-the-first-time-in-the-courtroom-wrq8g5fn",
    "kind": "artikel"
   },
   {
    "t": "Gambirasio case: Bossetti gewinnt Berufung um Aktenzugang (L'Unione Sarda)",
    "u": "https://www.unionesarda.it/en/italy/gambirasio-case-bossetti-wins-the-appeal-he-will-be-able-to-access-the-exhibits-cqeeenlx",
    "kind": "artikel"
   }
  ],
  "solution": {
   "who": "Massimo Bossetti (44)",
   "text": "Täter ist der Bauarbeiter Massimo Bossetti aus Mapello bei Bergamo - ein Mann, der öffentlich nie mit Yara oder ihrer Familie in Verbindung gebracht worden war. Seine Identifizierung gelang nicht über klassische Ermittlungsarbeit, sondern über eine mehrstufige genetische Spurensuche: Eine zufällige Teilübereinstimmung in einer fremden Ermittlungsakte führte zu einem verstorbenen Busfahrer, dessen bekannte Söhne jedoch nicht passten. Erst der Abgleich mit einer früheren Bekannten des Busfahrers offenbarte ein bis dahin geheimes Familiengeheimnis: Sie hatte drei Kinder von ihm, ohne dass ihr eigener Ehemann je davon erfuhr. Einer dieser Söhne war Bossetti. Eine verdeckt entnommene Speichelprobe bei einer Verkehrskontrolle bestätigte schließlich, was Ermittler seit Monaten vermuteten: Seine DNA stimmte mit der Spur auf Yaras Unterwäsche überein. Bossetti wurde am 1. Juli 2016 zu lebenslanger Haft verurteilt, das Urteil 2017 und endgültig am 12. Oktober 2018 vom Kassationsgerichtshof bestätigt. Offene Kritikpunkte bleiben: Bossettis Verteidigung bezweifelt bis heute die Probenkette und verweist auf eine zeitweise diskutierte Diskrepanz zwischen mitochondrialer und nuklearer DNA; 2021 wurde eine erneute Untersuchung der Asservate mangels ausreichenden Restmaterials abgelehnt, 2022 sogar gegen die frühere leitende Ermittlerin wegen möglicher Ermittlungsfehler ermittelt. An der Rechtskraft des Urteils ändert das bislang nichts - alle drei Instanzen kamen unabhängig voneinander zum selben Ergebnis.",
   "quote": "Die vorwiegend körperlichen Qualen und die moralische, subjektive Grausamkeit, mit der der Angeklagte sein Bedürfnis stillte, Schmerz zuzufügen, sind Ausdruck seines bösen Geistes. (Übersetzung aus der Urteilsbegründung, ANSA)",
   "verdict": "Corte d'Assise Bergamo, 1. Juli 2016; bestätigt durch Corte d'Assise d'Appello Brescia, Juli 2017; rechtskräftig durch Corte di Cassazione, 12. Oktober 2018 - lebenslange Freiheitsstrafe",
   "status": "rechtskräftig"
  }
 },
 {
  "id": "es-diana-quer-2016",
  "land": "Spanien",
  "title": "Der Brunnen von Rianxo",
  "subtitle": "Der Mordfall Diana Quer und die Festnahme von „El Chicle“",
  "file": "Asesinato de Diana Quer / Audiencia Provincial de A Coruña",
  "place": "A Pobra do Caramiñal / Rianxo, Provinz A Coruña, Galicien",
  "date": "22. August 2016",
  "year": 2016,
  "court": "Landgericht A Coruña (Jurado), Sitzung Santiago de Compostela",
  "difficulty": 3,
  "perpCount": 1,
  "teaser": "Eine 18-Jährige verschwindet auf dem Heimweg von einem Sommerfest. Über 500 Tage bleibt ihr Schicksal ungewiss - bis ein zweiter, fast identischer Angriff die Wahrheit ans Licht bringt.",
  "tags": [
   "Galizien",
   "2016",
   "Handyortung",
   "Ferienort"
  ],
  "victim": {
   "name": "Diana Q. (18)",
   "dossier": "Diana Quer López-Pinel wächst in Pozuelo de Alarcón auf, einer wohlhabenden Gemeinde im Großraum Madrid, gemeinsam mit ihrer jüngeren Schwester. Als sie 14 ist, lassen sich ihre Eltern scheiden; beide Töchter durchleben danach schwierige Jahre. Diana kämpft mit einer Magersucht-Erkrankung und nimmt zeitweise Antidepressiva, überwindet die Krankheit nach eigenen und familiären Angaben jedoch weitgehend - ein Kapitel, an das sie sich mit einem Tattoo des Wortes „Courage“ auf der Hüfte erinnert. Zum Zeitpunkt ihres Todes besucht sie die Oberstufe einer Schule in Boadilla del Monte, bereitet sich auf die theoretische Führerscheinprüfung vor und hat gerade begonnen, als Model zu arbeiten. Jeden Sommer verbringt die Familie die Ferien im eigenen Ferienhaus in A Pobra do Caramiñal an der galicischen Küste, wo Diana seit ihrem dritten Lebensjahr einen festen Freundeskreis hat. Trotz der Trennung der Eltern bleibt sie beiden eng verbunden. Freunde und Familie beschreiben sie als lebensfroh und zukunftsgewandt - ein junger Mensch, der gerade dabei war, eine schwere Zeit hinter sich zu lassen.",
   "lastDay": "Am Abend des Sonntags, 21. August 2016, bringt Dianas Mutter sie gegen 22:30 Uhr zu einem Open-Air-Fest im Rahmen der Sommerfiestas von A Pobra do Caramiñal. Die 18-Jährige will später den rund zwei Kilometer langen Weg zum Ferienhaus der Familie zu Fuß zurücklegen - eine Strecke, die in dieser Nacht Hunderte junge Menschen auf denselben Straßen zurücklegen. Um 02:20 Uhr schreibt sie einer Freundin in Madrid eine WhatsApp-Nachricht: Ein Mann rufe ihr hinterher und scheine ihr zu folgen. Es ist ihr letztes Lebenszeichen. Als ihre Mutter am nächsten Morgen gegen 08:00 Uhr feststellt, dass Dianas Bett unberührt ist, meldet sie ihre Tochter sofort als vermisst. Handydaten zeigen später, dass sich Diana nach dieser Nachricht nicht mehr zu Fuß, sondern in einem Fahrzeug fortbewegte."
  },
  "intro": [
   "In der Nacht zum 22. August 2016 verschwindet die 18-jährige Diana Quer auf dem Heimweg von einem Sommerfest im galicischen Küstenort A Pobra do Caramiñal. Ihre letzte Nachricht - sie fühle sich verfolgt - lässt zunächst alles offen: Unfall, Entführung, freiwilliges Verschwinden. Die Suche wird zu einer der größten Vermisstenaktionen der jüngeren spanischen Geschichte, mit Hubschraubern, Tauchern und Hunderten Freiwilligen.",
   "Handydaten liefern die erste harte Spur: Statt zu Fuß bewegt sich Dianas Telefon in der fraglichen Nacht mit einem Fahrzeug rund 15 Kilometer landeinwärts, bevor das Signal auf einer Brücke abbricht. Die Ermittler grenzen den Kreis verdächtiger Männer mit Vorstrafen in der Region von rund 200 auf etwa 80 ein - doch monatelang führt keine dieser Spuren zu einem Durchbruch.",
   "Die öffentliche Anteilnahme kippt zunehmend in Sensationsgier, Medien spekulieren offen über Dianas Lebensstil, während die Familie zwischen Hoffnung und Verzweiflung schwankt. Erst 15 Monate später, an Weihnachten 2017, bringt ein völlig unabhängiger Vorfall - der versuchte Übergriff auf eine andere junge Frau - die entscheidende Wendung in einem Fall, der zu diesem Zeitpunkt bereits als nahezu unlösbar gilt."
  ],
  "suspects": [
   {
    "id": "elchicle",
    "name": "José Enrique Abuín Gey, „El Chicle“ (41)",
    "init": "J",
    "role": "Gelegenheitsarbeiter aus Rianxo",
    "bio": "Gelegenheitsarbeiter, wohnt keine 200 Meter vom späteren Fundort entfernt. Vorbestraft wegen Kokainhandels, laut mehreren Zeuginnen seit Jahren dafür bekannt, jungen Frauen nachzustellen und sie zum Einsteigen in sein Auto zu drängen. Für die Tatnacht bestätigt zunächst seine Partnerin ein Alibi. Ein den Ermittlern damals bekannter direkter Kontakt zu Diana besteht nicht."
   },
   {
    "id": "handyverdaechtiger",
    "name": "Der Mann von der Verdächtigenliste",
    "init": "H",
    "role": "Einer von rund 80 Vorbestraften",
    "bio": "Einer von rund 200, später auf etwa 80 eingegrenzten Männern mit Vorstrafen aus der Region, deren Mobilfunkdaten sie in Tatortnähe verorten. Ortskundig, aber ohne belegbare Verbindung zu Diana oder ihrer Familie - für die Ermittler zunächst nicht von den anderen Namen der Liste zu unterscheiden."
   },
   {
    "id": "festbesucher",
    "name": "Der Mann vom Sommerfest",
    "init": "F",
    "role": "Unbekannter aus Dianas letzter Nachricht",
    "bio": "Ein Diana unbekannter Mann, der ihr laut ihrer letzten WhatsApp-Nachricht auf dem Rückweg vom Fest hinterherrief und ihr zu folgen schien. Seine Identität bleibt monatelang völlig ungeklärt und nährt die Theorie eines spontanen Angriffs durch einen Fremden, der beim Fest selbst unterwegs war."
   },
   {
    "id": "entfuehrer_geld",
    "name": "Unbekannter mit Lösegeldmotiv",
    "init": "E",
    "role": "Theorie: Entführung wegen Familienvermögen",
    "bio": "Da Dianas Vater als vermögender Unternehmer gilt, hält die Familie lange eine Entführung mit Lösegeldforderung für plausibel. Wochenlang wird auf einen Erpresserbrief oder -anruf gewartet, der nie eintrifft - eine Spur, die sich weder bestätigen noch endgültig ausschließen lässt, solange kein Täter feststeht."
   },
   {
    "id": "dealer",
    "name": "Rivale aus dem Drogenmilieu",
    "init": "R",
    "role": "Theorie: Verbindung ins organisierte Milieu",
    "bio": "Da sich später herausstellt, dass einer der Hauptverdächtigen selbst im Kokainhandel aktiv war, prüft die Guardia Civil zeitweise Verbindungen ins organisierte Drogenmilieu der Küstenregion - etwa Rivalitäten, die Diana rein zufällig zum Opfer gemacht haben könnten. Konkrete Hinweise darauf finden sich nie."
   },
   {
    "id": "feriengast",
    "name": "Unbekannter Feriengast",
    "init": "G",
    "role": "Ortsfremder während der Festwoche",
    "bio": "A Pobra do Caramiñal füllt sich im August mit Tausenden Feriengästen. Monatelang schließen die Ermittler nicht aus, dass eine völlig ortsfremde Person für Dianas Verschwinden verantwortlich ist und die Region nach der Tat einfach wieder verlassen hat - ein Szenario, das eine Aufklärung nahezu unmöglich gemacht hätte."
   }
  ],
  "truth": {
   "taeter": [
    "elchicle"
   ],
   "helfer": []
  },
  "policeTrack": [
   {
    "after": 2,
    "focus": "Kein freiwilliges Verschwinden mehr",
    "note": "Die Handyortung macht eine Straftat wahrscheinlich - der Kreis möglicher Täter bleibt aber riesig."
   },
   {
    "after": 4,
    "focus": "80 Namen, kein Treffer",
    "note": "Ein plausibles Alibi lässt einen späteren Hauptverdächtigen zunächst wieder von der Liste rutschen."
   },
   {
    "after": 6,
    "focus": "Ein zweiter Angriff öffnet den Fall",
    "note": "Ein fast identischer Vorfall an Weihnachten 2017 lenkt den Fokus zurück auf einen einzelnen Mann."
   },
   {
    "after": 7,
    "focus": "Das Alibi fällt",
    "note": "Erstmals steht ein Name ohne schützendes Alibi da."
   },
   {
    "after": 8,
    "focus": "Geständnis und Fundort",
    "note": "Der Verdächtige führt die Ermittler selbst zur Wahrheit."
   }
  ],
  "clues": [
   {
    "cat": "digital",
    "label": "Die letzte Nachricht",
    "title": "„Ich glaube, mir folgt jemand“",
    "text": "Um 02:20 Uhr in der Nacht zum 22. August 2016 schreibt Diana einem Schulfreund in Madrid eine WhatsApp-Nachricht: Sie glaube, ein Mann folge ihr und rufe ihr etwas hinterher. Es ist die letzte bekannte Lebensäußerung der 18-Jährigen. Die Nachricht liest sich zunächst wie die überschaubare Sorge einer jungen Frau auf dem nächtlichen Nachhauseweg - junge Frauen, die sich verfolgt fühlen, kommen in belebten Ferienorten meist sicher zu Hause an. Erst im Rückblick wird klar, dass dieser kurze Text der einzige direkte Hinweis ist, den Diana selbst zu ihrem eigenen Verschwinden hinterlassen hat. Wer der Mann war, den sie meinte, und ob er überhaupt etwas mit ihrem Verschwinden zu tun hat, bleibt zunächst vollkommen offen.",
    "src": "Wikipedia: Murder of Diana Quer",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Diana_Quer"
   },
   {
    "cat": "digital",
    "label": "Handyortung",
    "title": "Vom Schritttempo auf Fahrzeuggeschwindigkeit",
    "text": "Die Auswertung der Mobilfunkzellen zeigt: Nach der letzten Nachricht bewegt sich Dianas Telefon nicht mehr im Schritttempo einer Fußgängerin, sondern mit der Geschwindigkeit eines Fahrzeugs - über eine Strecke von rund 15 Kilometern in Richtung der Ortschaft Rianxo. Gegen 04:00 Uhr bricht das Signal auf einer Brücke über den Hafen von Taragoña abrupt ab. Für die Ermittler ist das ein Wendepunkt: Diana ist demnach nicht zu Fuß weitergegangen oder freiwillig verschwunden, sondern wurde mit hoher Wahrscheinlichkeit in ein Fahrzeug gezwungen oder gelockt. Warum das Signal ausgerechnet auf einer Brücke endet und wessen Fahrzeug es war, lässt sich zu diesem Zeitpunkt jedoch noch nicht klären.",
    "src": "thinkSPAIN: Diana Quer's killer sentenced to permanent reviewable prison",
    "url": "https://www.thinkspain.com/news-spain/31951/diana-quer-s-killer-sentenced-to-permanent-reviewable-prison"
   },
   {
    "cat": "dokument",
    "label": "Die Verdächtigenliste",
    "title": "Zweihundert Namen, ein Raster",
    "text": "Die Guardia Civil gleicht systematisch Mobilfunkdaten aus der Tatnacht mit dem Register vorbestrafter Männer über 35 Jahren aus der Region ab. Rund 200 Namen bleiben zunächst übrig, nach genauerer Prüfung der Zellendaten wird die Liste auf etwa 80 Männer eingegrenzt, die sich in der fraglichen Nacht nachweislich in Tatortnähe aufhielten. Unter ihnen befindet sich auch ein bereits wegen Kokainhandels vorbestrafter Gelegenheitsarbeiter aus Rianxo - einer von vielen auf der Liste, ohne dass zunächst irgendetwas ihn von den anderen 79 unterscheidet. Die Ermittler stehen vor einem strukturellen Problem: Ohne Leiche, ohne Tatwaffe und ohne verwertbare Videoaufnahmen lässt sich aus der Liste kein einzelner Name mit Sicherheit herausgreifen. Monate vergehen, ohne dass sich ein eindeutiger Treffer herauskristallisiert.",
    "src": "Wikipedia: Murder of Diana Quer",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Diana_Quer"
   },
   {
    "cat": "alibi",
    "label": "Ein erstes Alibi",
    "title": "Unterwegs, um Benzin zu stehlen",
    "text": "Befragt zu seinem Aufenthaltsort in der fraglichen Nacht, gibt der vorbestrafte Gelegenheitsarbeiter aus Rianxo an, gemeinsam mit seiner Partnerin unterwegs gewesen zu sein - die beiden hätten, wie schon öfter, nachts Benzin von einer Tankstelle gestohlen. Seine Partnerin bestätigt diese Version zunächst gegenüber den Ermittlern. Es ist ein Alibi, das zwar eine kleinere eigene Straftat eingesteht, ihn aber zugleich für die Tatnacht entlastet - ein in Ermittlerkreisen bekanntes Muster, bei dem eine kleine Wahrheit eine größere Lüge decken soll. Zu diesem Zeitpunkt gibt es keinen Grund, an der Aussage zu zweifeln, und der Mann bleibt vorerst nur einer von 80 Namen auf der Liste.",
    "src": "thinkSPAIN: Diana Quer's body found after killer confesses",
    "url": "https://www.thinkspain.com/news-spain/29975/diana-quer-s-body-found-after-killer-confesses"
   },
   {
    "cat": "tatort",
    "label": "Ein Telefon ohne Besitzerin",
    "title": "Der Fund im Fluss",
    "text": "Ende Oktober 2016, gut zwei Monate nach Dianas Verschwinden, findet ein Fischer ihr Mobiltelefon im Fluss Arousa nahe dem Hafen von Taragoña - exakt an jener Stelle, an der das Handysignal in der Tatnacht abgebrochen war. Das Gerät ist stark beschädigt, liefert aber keine verwertbaren neuen Daten und vor allem keinen Hinweis auf Diana selbst. Der Fund bestätigt zwar die Route, die die Handyortung bereits nahegelegt hatte, verschärft für die Familie aber vor allem die Ungewissheit: Ist das Telefon einfach weggeworfen worden, oder liegt in der Nähe auch die Besitzerin? Eine gezielte Suche im Flussbereich in den folgenden Wochen bleibt ergebnislos.",
    "src": "Wikipedia: Murder of Diana Quer",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Diana_Quer"
   },
   {
    "cat": "verhoer",
    "label": "Der zweite Angriff",
    "title": "Weihnachten 2017 wiederholt sich das Muster",
    "text": "In der Nacht auf den 25. Dezember 2017, mehr als 15 Monate nach Dianas Verschwinden, versucht ein Mann im nahen Ort Boiro, eine junge Frau zum Einsteigen in seinen grauen Alfa Romeo zu überreden. Die 32-Jährige wehrt sich, als er versucht, sie in den Kofferraum zu zwingen und ihr das Handy zu entreißen - exakt das Muster, das auch in der Nacht von Dianas Verschwinden beschrieben wurde. Ihre Schreie alarmieren Passanten, die den Angreifer in die Flucht schlagen. Die Beschreibung von Mann und Fahrzeug stimmt mit Überwachungsaufnahmen überein, die in der fraglichen Nacht entstanden sind. Die Guardia Civil, die den Mann längst auf ihrer Liste der 80 Verdächtigen führte, nimmt ihn fest.",
    "src": "Wikipedia: Murder of Diana Quer",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Diana_Quer"
   },
   {
    "cat": "alibi",
    "label": "Das Alibi bricht zusammen",
    "title": "Die Partnerin widerruft",
    "text": "In Untersuchungshaft und selbst wegen möglicher Beihilfe vernommen, ändert die Partnerin des Festgenommenen ihre Aussage: Entgegen ihrer ursprünglichen Angabe sei sie in der fraglichen Nacht nicht bei ihm gewesen. Damit fällt das einzige Alibi, das den Mann bislang von den übrigen 79 Namen der Verdächtigenliste unterschied. Zusätzlich berichtet sie den Ermittlern von aus ihrer Sicht auffälligem Verhalten: Sie habe sich gefragt, ob ihr Partner unter einer Art sexueller Störung leide, und ihr sei aufgefallen, dass mehrere Kleidungsstücke aus ihrer eigenen Wäscheschublade verschwunden seien. Erstmals rückt damit ein einzelner Name klar in den Mittelpunkt der Ermittlungen.",
    "src": "thinkSPAIN: Diana Quer's body found after killer confesses",
    "url": "https://www.thinkspain.com/news-spain/29975/diana-quer-s-body-found-after-killer-confesses"
   },
   {
    "cat": "verhoer",
    "label": "Das Geständnis",
    "title": "Er führt die Ermittler selbst zum Brunnen",
    "text": "Nach stundenlangem Verhör, das die Polizei zunächst als „arrogant“ beschreibt, bricht der Verdächtige zusammen und gesteht: Er habe Diana von hinten überwältigt, ihr das Telefon entrissen, sie gefesselt und geknebelt in den Kofferraum seines Wagens gezwungen. Er führt die Beamten zu einem stillgelegten Lagerhaus in Rianxo, keine 200 Meter von seinem eigenen Elternhaus entfernt, und zu einem durch einen Kanaldeckel verschlossenen, acht Meter tiefen Brunnen im Inneren des Gebäudes. Zunächst behauptet er noch, Diana beim Fahren aus Versehen angefahren und ihre Leiche in Panik entsorgt zu haben - eine Version, die weder zu den Fesselspuren noch zum späteren Autopsiebefund passt und die er im Lauf der Ermittlungen revidieren muss.",
    "src": "thinkSPAIN: Diana Quer's body found after killer confesses",
    "url": "https://www.thinkspain.com/news-spain/29975/diana-quer-s-body-found-after-killer-confesses"
   },
   {
    "cat": "forensik",
    "label": "Der Brunnen von Rianxo",
    "title": "Betonblöcke und ein gebrochenes Zungenbein",
    "text": "Am 31. Dezember 2017 bergen Taucher Dianas sterbliche Überreste aus dem Brunnen - mit Betongewichten beschwert, die der Täter eigenen Angaben zufolge erst drei Wochen nach der Tat dort befestigt hatte, um ein Auftreiben der Leiche zu verhindern. Die lange Verweildauer im Wasser - mehr als 500 Tage - macht einen eindeutigen DNA-Nachweis eines Sexualdelikts unmöglich. Die Rechtsmedizin stellt jedoch ein gebrochenes Zungenbein fest, wie es typisch für eine Strangulation ist, dazu Reste einer Kunststoffkordel, die noch immer in einer für einen Erwachsenenhals viel zu engen Schlaufe in Dianas Haaren hängt. Ein von der Familie beauftragtes zweites Gutachten kommt zusätzlich zu dem Schluss, dass die Körperhaltung der Leiche im Moment des Todes nur durch fremde Gewalteinwirkung erklärbar ist.",
    "src": "thinkSPAIN: Diana Quer's killer sentenced to permanent reviewable prison",
    "url": "https://www.thinkspain.com/news-spain/31951/diana-quer-s-killer-sentenced-to-permanent-reviewable-prison"
   },
   {
    "cat": "prozess",
    "label": "Das Urteil",
    "title": "Schuldig - bis auf einen Punkt",
    "text": "Am 17. Dezember 2019 spricht eine neunköpfige Jury am Landgericht A Coruña, verhandelt in Santiago de Compostela, José Enrique Abuín Gey nach vier Tagen Beratung einstimmig des Mordes mit Heimtücke („alevosía“) schuldig, begangen um ein vorangegangenes Sexualdelikt an Diana zu verdecken, außerdem der Freiheitsberaubung und der sexuellen Nötigung. Vom Vorwurf der vollendeten Vergewaltigung spricht ihn die Jury dagegen frei - die 500 Tage im Wasser hatten die entscheidenden biologischen Spuren zerstört. Das Gericht verhängt lebenslange Freiheitsstrafe mit Überprüfungsmöglichkeit („prisión permanente revisable“). Sowohl das Oberste Gericht Galiciens (Juli 2020) als auch der Oberste Gerichtshof Spaniens (26. November 2020) bestätigen das Urteil in vollem Umfang.",
    "quote": "Diana lächelt heute vom Himmel herab. (Übersetzung, Reaktion des Vaters auf das Urteil)",
    "src": "Wikipedia: Murder of Diana Quer",
    "url": "https://en.wikipedia.org/wiki/Murder_of_Diana_Quer"
   }
  ],
  "links": [
   {
    "t": "Murder of Diana Quer (Wikipedia)",
    "u": "https://en.wikipedia.org/wiki/Murder_of_Diana_Quer",
    "kind": "artikel"
   },
   {
    "t": "Diana Quer's body found after killer confesses (thinkSPAIN)",
    "u": "https://www.thinkspain.com/news-spain/29975/diana-quer-s-body-found-after-killer-confesses",
    "kind": "artikel"
   },
   {
    "t": "Diana Quer's killer sentenced to permanent reviewable prison (thinkSPAIN)",
    "u": "https://www.thinkspain.com/news-spain/31951/diana-quer-s-killer-sentenced-to-permanent-reviewable-prison",
    "kind": "artikel"
   },
   {
    "t": "Diana Quer's rapist and killer faces life imprisonment (thinkSPAIN)",
    "u": "https://www.thinkspain.com/news-spain/31351/diana-quer-s-rapist-and-killer-faces-life-imprisonment",
    "kind": "artikel"
   },
   {
    "t": "Diana Quer's murderer appeals again (Euro Weekly News)",
    "u": "https://euroweeklynews.com/2020/11/17/diana-quers-murderer-appeals-again/",
    "kind": "artikel"
   }
  ],
  "solution": {
   "who": "José Enrique Abuín Gey, „El Chicle“ (41)",
   "text": "Täter ist José Enrique Abuín Gey, ein vorbestrafter Gelegenheitsarbeiter aus Rianxo, der Diana in der Nacht ihres Verschwindens von hinten überwältigte, fesselte und in den Kofferraum seines Wagens zwang. In einem stillgelegten Lagerhaus, keine 200 Meter von seinem eigenen Elternhaus entfernt, verging er sich an ihr und erstickte sie anschließend mit einer Kunststoffkordel, um die Tat zu verdecken. Er warf ihre Leiche in einen acht Meter tiefen Brunnen und beschwerte sie drei Wochen später mit Betonblöcken. Über 15 Monate blieb er unter dem Radar der Ermittler, obwohl er als vorbestrafter Mann mit passenden Handydaten früh auf der Verdächtigenliste stand - ein von seiner Partnerin bestätigtes Alibi schützte ihn zunächst. Erst ein fast identischer Angriff auf eine andere junge Frau an Weihnachten 2017 führte zu seiner Festnahme; unter Vernehmungsdruck gestand er und führte die Polizei selbst zum Fundort. Die Jury verurteilte ihn im Dezember 2019 wegen Mordes, Freiheitsberaubung und sexueller Nötigung zu lebenslanger Haft mit Überprüfungsmöglichkeit - freigesprochen wurde er nur vom Vorwurf der vollendeten Vergewaltigung, weil die lange Verweildauer der Leiche im Wasser die entscheidenden Spuren vernichtet hatte. Abuín legte mehrfach Rechtsmittel ein; sowohl das Oberste Gericht Galiciens als auch der spanische Tribunal Supremo wiesen seine Berufungen zurück und bestätigten die Tatsachenfeststellung als zweifelsfrei. Das Urteil ist seit November 2020 in jeder Instanz rechtskräftig.",
   "quote": "Es bestehe kein Zweifel, dass Diana allein zu dem Zweck in das Lagerhaus verbracht wurde, sie sexuell zu missbrauchen. (Übersetzung aus der gerichtlichen Tatsachenfeststellung)",
   "verdict": "Landgericht A Coruña / Jurado, Santiago de Compostela, Urteil vom 17. Dezember 2019; bestätigt durch das Oberste Gericht Galiciens (Juli 2020) und den Tribunal Supremo (26. November 2020) - prisión permanente revisable (lebenslange Freiheitsstrafe mit Überprüfungsmöglichkeit)",
   "status": "rechtskräftig"
  }
 }
];
