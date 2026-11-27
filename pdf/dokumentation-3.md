# Dokumentation: Aufgabe 3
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
Ziel ist es, eine Anwendung zu bauen, welche Spielshows mit einem Teilnehmer(-Team), Runden, Punkten und der Möglichkeit zu Gewinnen, analysieren kann. Eingegeben wird dabei Folgendes:
* Anzahl an gespielten Spielrunden
* Anzahl an Punkten, die benötigt ist, um zu Gewinnen
* Sammelbare Anzahl an Punkten für die jeweiligen Runden

Daraufhin gibt die Anwendung folgende Daten aus:
* Sind Spielverläufe möglich, in denen eine Runde überflüssig ist? (Boolean)
* Spielverauf und irrelevante Runde für alle Spielverläufe mit für den Ausgang überflüssigen Runden (falls vorhanden)
* Gibt es Runden, die für den Ausgang überflüssig und in allen möglichen Spielverläufen vorhanden sind? (Boolean)
* Liste aller in jedem möglichen Spielverlauf überflüssigen Runden (falls vorhanden)

Bei jeder Runde kann man entweder die Punktanzahl erhalten oder nicht erhalten. Teilpunkte gibt es nicht. Kann man das Spiel nicht mehr gewinnen oder hat schon gewonnen, ist das Spiel vorbei.
### Lösungsansatz
Um eine exponentielle Laufzeit zu vermeiden, nutzt der Algorithmus **Dynamische Programmierung** über die möglichen Punktestände $0 \le s < W$ (hierbei steht $s$ für den aktuellen Punktestand und $W$ für die Gewinnpunktzahl) in drei Schritten:
1. Restpunkte berechnen (Suffixsummen)
Zuerst wird für jede Runde bestimmt, wie viele Punkte ab dieser Runde maximal noch erzielt werden können. Ist $W \le 0$ oder reichen selbst alle Punkte zusammen nicht für $W$ aus, bricht der Algorithmus sofort ab.

2. Vorwärts-DP (Erreichbare offene Zustände)
Ausgehend von 0 Punkten vor Runde 1 wird ermittelt, welche Punktestände $s < W$ vor jeder Runde $i$ erreichbar sind, solange das Spiel noch offen ist (also $s + Restpunkte \ge W$). Für jeden Zustand wird zusätzlich gespeichert, über welche Entscheidung (Sieg oder Niederlage) er erreicht wurde, um später einen Beispiel-Spielverlauf ausgeben zu können.

3. Rückwärts-DP (Relevanzprüfung)
Nun werden die Runden rückwärts von der letzten zur ersten durchlaufen. Dabei wird in einem Array festgehalten, welche Punktsummen sich aus den nachfolgenden Runden kombinieren lassen. Über dieses Array wird eine Präfixsumme gebildet, um Bereichsabfragen in konstanter Zeit durchzuführen.

Für jeden erreichbaren offenen Zustand ($i, s$) fehlen also noch $needed = W - s$ Punkte. Runde $i$ ist genau dann relevant, wenn es eine erreichbare Restsumme aus späteren Runden im kritischen Intervall $[max(0, needed - p_i), needed - 1]$ gibt.

Liegt keine erreichbare Restsumme in diesem Intervall, ist die Runde in diesem Zustand irrelevant. Bei dem ersten solchen Fund wird der bisherige Spielverlauf rückwerts rekonstruiert und als Beispiel gespeichert. Ist eine Runde in allen offenen Zuständen irrelevant, wird sie als "immer irrelevant" notiert. Vor dem Wechsel zur vorherigen Runde wird $p_i$ nach dem Prinzip klassischer Optimierungsprobleme in die erreichbaren Restsummen aufgenommen. Zum Schluss wird die Liste der irrelevanten Runden aufsteigend sortiert.

### Komplexität
Der Rechen- und Speicheraufwand hängt direkt von der Anzahl an Runden und der Gewinnpunktzahl ab. Er entsteht dadurch, dass der Algorithmus für jede Runde alle möglichen Punktestände bis zum Ziel einmal durchgeht und speichert. Da die Präfixsummen eine sofortige Prüfung ohne zusätzliche Schleifen ermöglichen, wächst der Aufwand gleichmäßig mit diesen beiden Werten.
## Umsetzung
Umgesetzt wurde Aufgabe 3 als Web-Anwendung mit reinem HTML, CSS und JavaScript ohne weitere Libraries oder Frameworks. Die Eingabe erfolgt über die graphische Nutzeroberfläche im Browser. Dabei kann eine `.txt`-Datei hochgeladen oder der graphische Editor zur Eingabe verwendet werden. Beim Hochladen wird der Wert bis zum ersten Zeilenumbruch als [JS-Number](https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Number) (Integer) als Anzahl an Runden gespeichert. Der Wert bis zum zweiten Zeilenumbruch wird als [JS-Array](https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Array) gespeichert. Die einzelnen Array-Elemente werden durch Leerzeichen getrennt und wieder als Number (Integer) als sammelbare Punktanzahl für die einzelnen Runden gespeichert. Der Wert nach dem zweiten Zeilenumbruch wird als Number (Integer) als benötigte Punktanzahl für den Gewinn gespeichert. Die gespeicherten Elemente werden dann in den Editor eingefügt. Der Editor kann über die Plus- und Minusschaltflächen oder via Klick auf die jeweilige Nummer und dann via Tastatur bedient werden. Sobald die Analyse beendet ist, wird über der neu visualisierten Eingabe auch die Ausgabe in Pillen-Form gezeigt. Die obere Pille zeigt an, ob ein langweiliger Spielverlauf möglich ist. Die untere Pille zeigt an, ob es eine immer irrelevante Runde gibt. Trifft die jeweilige Bedingung nicht zu, ist die Pille grün. Trifft die jeweilige Bedingung zu, ist die Pille rot und lässt sich anklicken. Bei der roten Spielverlaufpille wird dann ein Interface angezeigt, welches einen Beispiel-Spielverlauf mit Beweis zeigt. Über die Knöpfe oben lässt sich der jeweilige Zwischenstand zwischen den einzelnen Runden und das Endergebnis des Spielverlaufs einmal mit und einmal ohne eine überflüssige Runde angezeigt. Dabei wird bewiesen, dass die markierte Runde jeweils keinen Einfluss auf das Endergebnis hat. Bei der roten Rundenpille wird eine Liste mit allen immer irrelevanten Runden ausgegeben.
## Werkzeuge
Folgende Werkzeuge wurden zur Entwicklung verwendet:
* VS Code
* Live Server Plug-In
* Markdown PDF Plug-In
* Figma

VS Code ermöglicht die schnelle Produktion von Code in JavaScript, HTML, CSS und Markdown. Zudem ist einfacher Zugriff auf Git und GitHub, sowie die Einbindung von Erweiterungen (z.B. dem Live Server Plug-In) möglich.

Das Live Server Plug-In (ritwickdey.liveserver) beschleunigt den Entwicklungsprozess von Websites und Web-Apps. Code wird bei Änderungen live im Browser aktualisiert und vom Plug-In als Localhost bereitgestellt.

Durch das Markdown PDF Plug-In (yzane.Markdown-pdf) lassen sich Markdown-Dateien über einen klick in VS Code lokal in PDF-Dateien konvierteren.

Mit Figma wird der Design-Prozess von Interfaces und Ideen einfach gemacht. Für Aufgabe 3 wurden beispielsweise unterschiedliche Versionen des Interfaces mit verschiedenen Schriftarten und Icon-Libraries getestet.

Folgende Komponenten Dritter werden zur Bereitstellung verwendet:
* HTML, CSS
* JavaScript
* Inter (Schriftart, OFL-Lizenz)
* Google Material Symbols (verwendete Grafiken im HTML-Code als SVG-Tags eingebunden, Lizenz: Apache 2.0)
* Jeweils ohne Erweiterung oder Framework

Hinweis: Die Favicons der Anwendung werden über meinen privaten Media-Server für bessere Kompatibilität bereitgestellt. Diese sind ebenfalls unter `../assets/icons` lokal aufrufbar. `Inter` (Schriftart) wird lokal eingebunden (../assets/Inter). Falls die Schriftart nicht lädt, kann sie auch über die TTF-Datei oder Google Fonts lokal installiert werden.
## Beispiele
Die vorgegebenen Beispiele führen zu folgenden Ausgaben:
* **punkte00.txt** -> Langweiliger Spielverlauf: Ja [Runde gewonnen; irrelevante Runde; Runde gewonnen]; Immer irrelevante Runde: Nein;
* **punkte01.txt** -> Langweiliger Spielverlauf: Ja [Runde verloren; Runde verloren; Runde verloren; Runde gewonnen; irrelevante Runde; Runde gewonnen]; Immer irrelevante Runde: Nein;
* **punkte02.txt** -> Langweiliger Spielverlauf: Ja [Runde verloren; Runde gewonnen; irrelevante Runde; Runde gewonnen]; Immer irrelevante Runde: Ja [Runde 3];
* **punkte03.txt** -> Langweiliger Spielverlauf: Nein; Immer irrelevante Runde: Nein;
* **punkte04.txt** -> Langweiliger Spielverlauf: Nein; Immer irrelevante Runde: Nein;
* **punkte05.txt** -> Langweiliger Spielverlauf: Ja [Runde gewonnen; Runde gewonnen; Runde gewonnen; Runde gewonnen; Runde verloren; Runde verloren; Runde verloren; Runde verloren; Runde verloren; Runde verloren; Runde verloren; Runde gewonnen; Runde gewonnen; irrelevante Runde; Runde gewonnen;]; Immer irrelevante Runde: Nein;
* **punkte06.txt** -> Langweiliger Spielverlauf: Nein; Immer irrelevante Runde: Nein;

## Quellcode
Der gesamte Quellcode ist (auch in dieser Aufgabe) über 1200 Zeilen lang und wird daher nicht vollständig gelistet.

Das ist der eigentliche Analyse-Algorithmus:

``` JavaScript
function generateSolutions() {
    outputPlay = [];
    outputRound = [];

    // Initialisierung
    const n = inputRoundPoints.length;
    const W = inputWinPoints;

    // Suffixsummen für die maximal verbleibenden Punkte
    const maxRemaining = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        maxRemaining[i] = maxRemaining[i + 1] + inputRoundPoints[i];
    };

    // Vorzeitiges Ausscheiden, falls das Spiel bereits vor Runde 1 entschieden ist
    if (W <= 0 || maxRemaining[0] < W) {
        return;
    };

    // Vorwärts-DP: erreichbare offene Spielszenarien und Pfadverfolgung
    const reachable = [];
    const parent = [];
    for (let i = 0; i <= n; i++) {
        reachable.push(new Array(W).fill(false));
        parent.push(new Array(W).fill(null));
    };
    reachable[0][0] = true;

    for (let i = 0; i < n; i++) {
        const p = inputRoundPoints[i];
        for (let s = 0; s < W; s++) {
            if (!reachable[i][s] || s + maxRemaining[i] < W) {
                continue;
            };

            // Transition: Runde verloren
            if (!reachable[i + 1][s]) {
                reachable[i + 1][s] = true;
                parent[i + 1][s] = { prevScore: s, won: false };
            };

            // Transition: Runde gewonnen (falls Spiel offen bleibt)
            if (s + p < W && !reachable[i + 1][s + p]) {
                reachable[i + 1][s + p] = true;
                parent[i + 1][s + p] = { prevScore: s, won: true };
            };
        };
    };

    // Rückwerts DP: aus nachfolgenden Runden erzielbare Punktzahlen
    const canMake = new Array(W).fill(false);
    canMake[0] = true;

    for (let i = n - 1; i >= 0; i--) {
        const p = inputRoundPoints[i];

        // Präfixsummen für Bereichsabfragen
        const pref = new Array(W + 1).fill(0);
        for (let x = 0; x < W; x++) {
            pref[x + 1] = pref[x] + (canMake[x] ? 1 : 0);
        };

        let hasOpenState = false;
        let alwaysIrrelevant = true;

        // Bewertet die Relevanz von Runde i über alle erreichbaren offenen Szenarien hinweg.
        for (let s = 0; s < W; s++) {
            if (!reachable[i][s] || s + maxRemaining[i] < W) {
                continue;
            };

            hasOpenState = true;
            const needed = W - s;
            const low = Math.max(0, needed - p);
            const high = needed - 1;
            const criticalCount = high >= low ? pref[high + 1] - pref[low] : 0;

            if (criticalCount === 0) {
                // Rekonstruiert Beispielspiel, falls noch keines aufgezeichnet wurde
                if (outputPlay.length === 0) {
                    const playHistory = [];
                    let currScore = s;
                    for (let r = i; r > 0; r--) {
                        const step = parent[r][currScore];
                        playHistory.push(step.won);
                        currScore = step.prevScore;
                    };
                    playHistory.reverse();

                    // Verbleibende Runden mit „true“ auffüllen
                    while (playHistory.length < n) {
                        playHistory.push(true);
                    };

                    outputPlay = [i, playHistory];
                };
            } else {
                alwaysIrrelevant = false;
            };
        };

        // Rundennummer (beginnend bei 1) erfassen, sofern sie in allen offenen Zuständen irrelevant ist
        if (hasOpenState && alwaysIrrelevant) {
            outputRound.push(i + 1);
        };

        // Erreichbare Summen mit den Punkten der aktuellen Runde aktualisieren
        for (let x = W - 1 - p; x >= 0; x--) {
            if (canMake[x]) {
                canMake[x + p] = true;
            };
        };
    };

    // Ausgaberunden in aufsteigender Reihenfolge sortieren
    outputRound.reverse();
};
```

### Aufbau
Der Code lässt sich als Web-Anwendung in der [`./src/index.html`](./src/index.html)-Datei dieses Directories öffnen. Der separate JavaScript-Code für die Logik der Anwendung und den Algorithmus ist unter [`./src/script.js`](./src/script.js) auffindbar.

Die gesamte Anwendung ist ebenfalls im Internet via [**bwinf.silasmoehler.me/2026-27-r1/aufgabe-3**](https://bwinf.silasmoehler.me/2026-27-r1/aufgabe-3) aufrufbar. *(Veröffentlichung erfolgt nach Einsendeschluss)*