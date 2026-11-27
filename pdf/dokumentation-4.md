# Dokumentation: Aufgabe 4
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
Aufgabe ist es das Spiel `Pétanque` digital spielbar zumachen. In diesem Mehr-Personen-Spiel geht es darum, Kugeln möglichst nah an eine Zielkugel zu werfen. Das quadratische Spielfeld muss aus 13 x 13 Feldern bestehen. Die Anzahl an gespielten Runden muss anpassbar sein. Pro Runde hat jeder Spieler einen Zug. Der Spieler muss während seines Zugs eine Kugel auf einem Randfeld (= ein Feld mit mindestens einer Koordinate 1 oder 13) positionieren und eine Zielrichtung angeben können. Die Kugel bewegt sich dann zufällig 0 bis 5 Felder in diese Richtung. Zusätzlich kann sie sich 0 bis 1 Feld orthogonal bewegen. Ist auf dem Zielfeld bereits eine Kugel, bewegt sich diese ebenfalls in die Zielrichtung. Ist dort auch eine Kugel, bewegt sich diese ebenfalls in die Richtung und so weiter. Fällt die Zielkugel aus dem Feld, ist das Spiel unentschieden. Ansonsten ist das Spiel beendet, sobald alle Züge durchgeführt wurden.
### Lösungsansatz
Das Spielfeld wird als "quadratischer" JS-Array (Matrix) gespeichert. Die Richtungsauswahl von Spielern wird zur passenden Position in Relation zu der Zielkugelposition beschränkt. Kommt es zu einer Kettenkollision, wird eine virtuelle Kette gebildet, die von hinten nach vorne abgearbeitet wird. Dadurch wird keine Kugel überschrieben und damit vergessen. Wird eine Kugel außerhalb des Spielfelds neu positioniert, wird sie gelöscht. Falls es sich dabei um die Zielkugel handelt, wird das Spiel vorzeitig beendet und unentschieden bewertet. Ist das Spiel beendet, werden alle (bis zu 8) Felder um die Zielkugel nach Kugeln durchsucht und jeweils dem besitzenden Spieler als Punkt gutgeschrieben.
## Umsetzung
Die Anwendung zeigt nach dem Starten zunächst ein Konfigurationsmenü an. Konfiguriert werden können die Anzahl der Mitspieler (2 - 6) und die Anzahl der Runden (1 - 20). Während des Spiels kann pro Runde jeder Spieler einen Zug machen. Wer aktuell dran ist und welche Runde gespielt wird, wird unterhalb des Spielfelds angezeigt. Während eines Spielzugs kann der Spieler eine Randposition wählen (anklicken) und dann eine Richtung, in die er werfen möchte wählen. Nach der Auswahl dieser beiden Optionen wird mit "Weiter" der Spielzug bestätigt und ausgeführt. Nun ist der nächste Spieler dran. Unterhalb des Feldes wird die Rückmeldung des letzten Spielzuges angezeigt und auf dem Feld rot umrandet markiert. Ist die Zielkugel außerhalb des Spielfelds oder alle Runden sind gespielt, ist das Spiel zu Ende. Einen Punkt gibt es pro Kugel direkt neben (auch schräg neben) der Zielkugel.

## Werkzeuge
Folgende Werkzeuge wurden zur Entwicklung verwendet:
* VS Code
* Live Server Plug-In
* Markdown PDF Plug-In
* Figma

VS Code ermöglicht die schnelle Produktion von Code in JavaScript, HTML, CSS und Markdown. Zudem ist einfacher Zugriff auf Git und GitHub, sowie die Einbindung von Erweiterungen (z.B. dem Live Server Plug-In) möglich.

Das Live Server Plug-In (ritwickdey.liveserver) beschleunigt den Entwicklungsprozess von Websites und Web-Apps. Code wird bei Änderungen live im Browser aktualisiert und vom Plug-In als Localhost bereitgestellt.

Durch das Markdown PDF Plug-In (yzane.Markdown-pdf) lassen sich Markdown-Dateien über einen klick in VS Code lokal in PDF-Dateien konvierteren.

Mit Figma wird der Design-Prozess von Interfaces und Ideen einfach gemacht. Für Aufgabe 4 wurden beispielsweise unterschiedliche Versionen des Interfaces mit verschiedenen Schriftarten und Icon-Libraries getestet.

Folgende Komponenten Dritter werden zur Bereitstellung verwendet:
* HTML, CSS
* JavaScript
* Inter (Schriftart, OFL-Lizenz)
* Google Material Symbols (verwendete Grafiken im HTML-Code als SVG-Tags eingebunden, Lizenz: Apache 2.0)
* Jeweils ohne Erweiterung oder Framework

Hinweis: Die Favicons der Anwendung werden über meinen privaten Media-Server für bessere Kompatibilität bereitgestellt. Diese sind ebenfalls unter `../assets/icons` lokal aufrufbar. `Inter` (Schriftart) wird lokal eingebunden (../assets/Inter). Falls die Schriftart nicht lädt, kann sie auch über die ttf Datei oder Google Fonts lokal installiert werden.
## Beispiele
Da keine Beispiele bereitgestellt wurden, hier nun zwei Beispiel-Situationen.

board = [

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][Spieler1Kugel][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][Spieler1NeueKugel]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][Spieler2Kugel]]

[[o][o][o][o][o][o][o][o][o][o][o][o][Zielkugel]]

]

Spieler 1 hat seine neue Kugel auf folgendem Feld positioniert. Er gibt als Zielrichtung **"unten"** an. Die Kugel fliegt zwei Felder nach unten. Dadurch bewegt sich Spieler2Kugel auch eins nach unten, wodurch wiederum die Zielkugel aus dem Spielfeld gelöscht wird. Das Spiel endet somit unentschieden.

board = [

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][Spieler2Kugel][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][Spieler2Kugel][o][o][o][o][o][o][o][o][o][o]]

[[o][Spieler1Kugel][Zielkugel][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][Spieler1Kugel][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

]

Runde 2/2 ist vorbei. Spieler 1 erhält 2 Punkte, da seine beiden Kugeln jeweils direkt neben der Zielkugel liegen. Spieler 2 erhält nur einen Punkt und verliert damit.

## Quellcode
Der gesamte Quellcode ist über 750 Zeilen lang und wird daher nicht vollständig gelistet.

Das ist die Wurf-Funktion der Kugel:

``` JavaScript
function executeThrow() {
    if (!selectedDir) return;
    const validDirs = getValidDirections(selectedStart.r, selectedStart.c);
    if (!validDirs.includes(selectedDir)) return;

    const { dr, dc, symbol } = DIRECTIONS[selectedDir];

    // 0 bis 5 Felder in Zielrichtung
    const dist = Math.floor(Math.random() * 6);

    // 0 oder 1 Feld orthogonal zur Zielrichtung
    const orthoStep = Math.random() < 0.5 ? 0 : (Math.random() < 0.5 ? -1 : 1);
    const orthoR = dc !== 0 ? orthoStep : 0;
    const orthoC = dr !== 0 ? orthoStep : 0;

    // Landeplatz auf die Grenzen des Spielfelds begrenzt
    const landR = Math.max(0, Math.min(BOARD_SIZE - 1, selectedStart.r + dr * dist + orthoR));
    const landC = Math.max(0, Math.min(BOARD_SIZE - 1, selectedStart.c + dc * dist + orthoC));

    // Wählt eine zusammenhängende Menge von Kugeln aus, zum Verschieben in Zielrichtung
    const chain = [];
    let cr = landR;
    let cc = landC;
    while (cr >= 0 && cr < BOARD_SIZE && cc >= 0 && cc < BOARD_SIZE && board[cr][cc] !== null) {
        chain.push({ r: cr, c: cc, item: board[cr][cc] });
        cr += dr;
        cc += dc;
    }

    // Feld von hinten nach vorne verändern
    for (let i = chain.length - 1; i >= 0; i--) {
        const { r, c, item } = chain[i];
        const nr = r + dr;
        const nc = c + dc;
        board[r][c] = null;

        if (nr < 0 || nr >= BOARD_SIZE || nc < 0 || nc >= BOARD_SIZE) {
            if (item.type === 'target') {
                gameDraw = true;
            }
        } else {
            board[nr][nc] = item;
            if (item.type === 'target') {
                targetPos = { r: nr, c: nc };
            }
        }
    }

    // Platziert gerade geworfene Kugel
    board[landR][landC] = { type: 'player', player: currentPlayer };
    lastLanded = { r: landR, c: landC };

    const isEn = localStorage.getItem('lang') === 'english';
    lastActionText = isEn
        ? `Player ${currentPlayer + 1}: ${dist} ${symbol} (offset ${orthoStep >= 0 ? '+' + orthoStep : orthoStep}) → (${landC + 1}, ${landR + 1})`
        : `Spieler ${currentPlayer + 1}: ${dist} ${symbol} (Abweichung ${orthoStep >= 0 ? '+' + orthoStep : orthoStep}) → (${landC + 1}, ${landR + 1})`;

    if (gameDraw) {
        buildSceneEnd();
        return;
    }

    // Zug vorrücken
    currentPlayer++;
    if (currentPlayer >= inputPlayers) {
        currentPlayer = 0;
        currentRound++;
    }

    if (currentRound > inputRounds) {
        buildSceneEnd();
        return;
    }

    // Stellt sicher, dass selectedStart nicht auf der Zielkugel ist
    if (selectedStart.r === targetPos.r && selectedStart.c === targetPos.c) {
        selectedStart = pickDefaultStartField();
    }
    const nextValid = getValidDirections(selectedStart.r, selectedStart.c);
    if (!nextValid.includes(selectedDir)) {
        selectedDir = pickDefaultDirection(selectedStart.r, selectedStart.c);
    }

    buildScenePlay();
}
```

### Aufbau
Der Code lässt sich als Web-Anwendung in der [`./src/index.html`](./src/index.html)-Datei dieses Directories öffnen. Der separate JavaScript-Code für die Logik der Anwendung und den Algorithmus ist unter [`./src/script.js`](./src/script.js) auffindbar.

Die gesamte Anwendung ist ebenfalls im Internet via [**bwinf.silasmoehler.me/2026-27-r1/aufgabe-4**](https://bwinf.silasmoehler.me/2026-27-r1/aufgabe-4) aufrufbar. *(Veröffentlichung erfolgt nach Einsendeschluss)*