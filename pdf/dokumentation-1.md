# Dokumentation: Aufgabe 1
Teamname: "Silas"

Team-ID: `00561`

Teilnahme-ID: `84369`

Bearbeitet von: "Silas Möhler"
## Inhaltsverzeichnis
1. Lösungsidee
2. Umsetzung
3. Werkzeuge
4. Beispiele
5. Quellcode
## Lösungsidee
### Interpretation der Aufgabe
Ziel ist es, eine Benutzeroberfläche zu bauen, die ein Raster (2 + 4 + 4 + 2) mit einem oder keinem Zeichen pro Kasten als Eingabe akzeptiert und daraufhin ein neues Raster, das jedes seiner Kästchen mit einem Zeichen gefüllt hat, ausgibt. Dabei sollen vierbuchstabige horizontale Wörter (von links nach rechts) und vierbuchstabige vertikale Wörter (von oben nach unten) aus einer ausgewählten Wortliste aus dem Raster identifizierbar sein. Die von der Eingabe bereitgestellten Zeichen werden vom Output (auf den jeweils gleichen Rasterpositionen) ergänzt und müssen dann entweder horizontal oder vertikal in einem Wort vorkommen. Die doppelten Eingabe-Zeichen müssen dabei ebenfalls fest in einem Wort vorkommen. Identische Zeichen dürfen auch als doppelte Zeichen auf einer gemeinsamen Rasterposition positioniert sein. Die Benutzeroberfläche soll auf Nachfrage nach und nach alle möglichen Lösungen ausgeben können.
### Lösungsansatz
Die Liste an erlaubten Wörtern wird als [JS-Array](https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Array) gespeichert und über die Benutzeroberfläche austauschbar gemacht (sowie für schnelle Existenzprüfung in einem [JS-Set](https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Set) hinterlegt). Das eingegebene Raster wird ebenfalls in einem JS-Array (`fieldInput`) gespeichert.

Im ersten Schritt (Vorfilterung) werden für jede der vier Wortspuren (`w1` bis `w4`) alle Wörter aus der Wortliste herausgefiltert, die mit den äußeren Randfeldern kompatibel sind (`matchesOuter`). Ist ein äußeres Randfeld im Input bereits mit einem Buchstaben belegt, wird geprüft, ob das jeweilige Kandidatenwort auch dann ein gültiges Wort der Wortliste bleibt, wenn man seinen Anfangs- bzw. Endbuchstaben durch den vorgegebenen Buchstaben ersetzt. *In einigen Fällen wäre es daher möglich, dass in einer Wortspur mehrere Wörter vorhanden sind.*

Im zweiten Schritt prüft dann eine vierstufige Backtracking-Suche über die vorgefilterten Kandidaten die vier inneren Kreuzungsfelder (`checkIntersection`): Ist ein inneres Feld im Input leer, müssen das horizontale und vertikale Wort dort denselben Buchstaben besitzen. Ist bereits ein Buchstabe vorgegeben, muss mindestens eines der beiden sich kreuzenden Wörter diesen vorgegebenen Buchstaben nutzen, während der Buchstabe des anderen Wortes über `getAddedChar` als ergänztes Zeichen in das Lösungsraster eingetragen wird.
## Umsetzung
Umgesetzt wurde Aufgabe 1 als Web-Anwendung mit reinem HTML, CSS und JavaScript ohne weitere Libraries oder Frameworks. Die Eingabe erfolgt über die graphische Nutzeroberfläche im Browser. Dabei kann eine `.txt`-Datei hochgeladen oder der graphische Editor zur Eingabe verwendet werden. Beim Hochladen werden die ersten 12 Zeichen der `.txt`-Datei in den Editor eingefügt, wobei `#`-Zeichen und Zeilenumbrüche ignoriert und `.`-Zeichen in leere Felder umgewandelt werden. Die Beispiel-`.txt`-Dateien von BWINF sind dabei kompatibel. Die vorgegebene Wortliste von BWINF ist als Array fest in das Skript integriert und lässt sich über eine `.txt`-Datei austauschen. Dabei wird ein Zeilenumbruch als Trennfaktor für die einzelnen Wörter gewertet. Sind die Wörter ungleich vier Zeichen lang, werden sie vom Such-Algorithmus ignoriert. Die Ausgabe läuft ebenfalls über die graphische Nutzeroberfläche des Browsers. Ausgegeben wird hierbei Folgendes:
* Name der verwendeten Wortliste
* Eingaberaster
* Anzahl an gefundenen Lösungen
* Erste drei gefundene Lösungen (bzw. alle Lösungen, falls weniger als vier Lösungen gefunden wurden)
* Möglichkeit, weitere Lösungen zu laden

Doppelte Buchstaben an derselben Rasterposition werden im Lösungsraster (wie die blauen Zeichen im vorgegebenen Beispiel) nicht erneut aufgeführt und müssen vom erneut ausgegebenen Eingabeinhalt abgelesen werden. Während des Suchvorgangs kann das Interface kurz "einfrieren", bevor die Ausgabe erscheint. 
## Werkzeuge
Folgende Werkzeuge wurden zur Entwicklung verwendet:
* VS Code
* Live Server Plug-In
* Markdown PDF Plug-In
* Figma

VS Code ermöglicht die schnelle Produktion von Code in JavaScript, HTML, CSS und Markdown. Zudem ist einfacher Zugriff auf Git und GitHub, sowie die Einbindung von Erweiterungen (z.B. dem Live Server Plug-In) möglich.

Das Live Server Plug-In (ritwickdey.liveserver) beschleunigt den Entwicklungsprozess von Websites und Web-Apps. Code wird bei Änderungen live im Browser aktualisiert und vom Plug-In als Localhost bereitgestellt.

Durch das Markdown PDF Plug-In (yzane.Markdown-pdf) lassen sich Markdown-Dateien über einen klick in VS Code lokal in PDF-Dateien konvierteren.

Mit Figma wird der Design-Prozess von Interfaces und Ideen einfach gemacht. Für Aufgabe 1 wurden beispielsweise unterschiedliche Versionen des Interfaces mit verschiedenen Schriftarten und Icon-Libraries getestet.

Folgende Komponenten Dritter werden zur Bereitstellung verwendet:
* HTML, CSS
* JavaScript
* Inter (Schriftart, OFL-Lizenz)
* Jeweils ohne Erweiterung oder Framework

Hinweis: Die Favicons der Anwendung werden über meinen privaten Media-Server für bessere Kompatibilität bereitgestellt. Diese sind ebenfalls unter `../assets/icons` lokal aufrufbar. `Inter` (Schriftart) wird lokal eingebunden (../assets/Inter). Falls die Schriftart nicht lädt, kann sie auch über die TTF-Datei oder Google Fonts lokal installiert werden.
## Beispiele
Die Anwendung versucht, die Lösungen von einfach bis schwer errechenbar zu sortieren. Die vorgegebenen Beispiele führten dabei zu folgenden ersten Lösungen:
* **kreuz0a.txt** -> `#AB# ABYL CEST #RE#`
* **kreuz0b.txt** -> `#AB# ABFE JEVA #RY#`
* **kreuz01.txt** -> `#AB# ABDS BOJE #RE#`
* **kreuz02.txt** -> Keine Lösung gefunden
* **kreuz03.txt** -> `#AP# ALOE ISST #OT#`
* **kreuz04.txt** -> `#AA# ABEX SEAN #RR#`
* **kreuz05.txt** -> `#MV# BALG GROB #SG#`
* **kreuz06.txt** -> Keine Lösung gefunden
## Quellcode
Der gesamte Quellcode ist über 1200 Zeilen lang und wird daher nicht vollständig gelistet.

Das ist der eigentliche Such-Algorithmus:
``` JavaScript
function generateSolutions() {
    setSolutions = []; //Für globalen Zugang bereits vorher deklariert

    // Filtere wordDB auf Kriterien
    const validWords = wordDB
        .map(w => w.trim().toUpperCase())
        .filter(w => w.length === 4);

    const wordSet = new Set(validWords);

    // Überprüft die äußeren Felder (Randfelder)
    function matchesOuter(word, idx0, idx3) {
        const in0 = fieldInput[idx0];
        const in3 = fieldInput[idx3];
        if (in0 && !wordSet.has(in0 + word.slice(1))) return false;
        if (in3 && !wordSet.has(word.slice(0, 3) + in3)) return false;
        return true;
    }

    // Filtert mögliche Kandidaten vor
    const w1Candidates = validWords.filter(w => matchesOuter(w, 0, 10)); // Vertical left
    const w2Candidates = validWords.filter(w => matchesOuter(w, 1, 11)); // Vertical right
    const w3Candidates = validWords.filter(w => matchesOuter(w, 2, 5));  // Horizontal top
    const w4Candidates = validWords.filter(w => matchesOuter(w, 6, 9));  // Horizontal bottom

    // Überprüft die inneren Felder
    function checkIntersection(charVert, charHoriz, inputIndex) {
        const given = fieldInput[inputIndex];
        if (!given) {
            return charVert === charHoriz;
        }
        return charVert === given || charHoriz === given;
    }

    // Gibt das hinzugefügte Zeichen zurück (oder das gemeinsame, falls die Zeichen an der Rasterposition in der Ein- und Ausgabe gleich sind)
    function getAddedChar(cV, cH, inputIndex) {
        const given = fieldInput[inputIndex];
        if (!given || cV === cH) return cV;
        return cV === given ? cH : cV;
    }

    // 2. Backtracking-Suche über vier Wörter
    for (const w1 of w1Candidates) {
        for (const w3 of w3Candidates) {
            if (!checkIntersection(w1[1], w3[1], 3)) continue;

            for (const w2 of w2Candidates) {
                if (!checkIntersection(w2[1], w3[2], 4)) continue;

                for (const w4 of w4Candidates) {
                    if (!checkIntersection(w1[2], w4[1], 7)) continue;
                    if (!checkIntersection(w2[2], w4[2], 8)) continue;

                    setSolutions.push([
                        w1[0],                         // Box 1
                        w2[0],                         // Box 2
                        w3[0],                         // Box 3
                        getAddedChar(w1[1], w3[1], 3), // Box 4 (Crossing)
                        getAddedChar(w2[1], w3[2], 4), // Box 5 (Crossing)
                        w3[3],                         // Box 6
                        w4[0],                         // Box 7
                        getAddedChar(w1[2], w4[1], 7), // Box 8 (Crossing)
                        getAddedChar(w2[2], w4[2], 8), // Box 9 (Crossing)
                        w4[3],                         // Box 10
                        w1[3],                         // Box 11
                        w2[3]                          // Box 12
                    ]);
                }
            }
        }
    }
};
```

### Aufbau
Der Code lässt sich als Web-Anwendung in der [`./src/index.html`](./src/index.html)-Datei dieses Directories öffnen. Der separate JavaScript-Code für die Logik der Anwendung und den Algorithmus ist unter [`./src/script.js`](./src/script.js) auffindbar.

Die gesamte Anwendung ist ebenfalls im Internet via [**bwinf.silasmoehler.me/2026-27-r1/aufgabe-1**](https://bwinf.silasmoehler.me/2026-27-r1/aufgabe-1) aufrufbar. *(Veröffentlichung erfolgt nach Einsendeschluss)*