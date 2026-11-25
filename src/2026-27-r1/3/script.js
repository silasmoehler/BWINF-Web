// Translations
const translations = {
    german: {
        title: 'BWINF Aufgabe 3',
        footer_p: 'Entwickelt mit ❤️ von Silas Möhler',
        back: 'Zurück',
        err_h1: 'Lade App...',
        err_p: 'Funktioniert nicht? Stellen Sie sicher, dass JS aktiviert ist.',
        err_btn: 'Erneut versuchen',
        nav_hub_h1: 'Navigations Zentrale',
        nav_hub_p: 'Verzeichnis aller Apps und Unterseiten von der Teilnahme von Silas Möhler an BWINF 2026/27 Runde 1.',
        nav_hub_h2: 'Aufgaben',
        nav_hub_a_1: 'Aufgabe 1 - Kreuzwortkreuze',
        nav_hub_a_2: 'Aufgabe 3 - Spielshow',
        nav_hub_a_3: 'Aufgabe 4 - Pétanque',
        nav_hub_h2_2: 'Extern',
        nav_hub_a_4: 'BWINF - Webseite',
        nav_hub_a_5: 'Silas Möhler - Webseite',
        settings_h1: 'Einstellungen',
        settings_p: 'Passen Sie Ihr App-Erlebnis individuell an.',
        settings_h2: 'Darstellung',
        settings_setting_p_1: 'Erscheinungsbild',
        settings_setting_p_2: 'Erhöhte Kontraste',
        settings_setting_p_3: 'Sprache',
        settings_btn: 'Zurücksetzen',
        load_h1: 'Analyse läuft',
        load_p: 'Warten Sie kurz.',
        init_h1: 'BWINF Aufgabe 3',
        init_p: 'Anwendung zur Bewertung von Spielen mit Punkten und Runden.',
        init_h2: 'Editor',
        num_rounds_p: 'Runden',
        num_win_p: 'Punkte für Gewinn',
        init_round_p: 'Punkte für Runde ',
        init_files: 'Datei hochladen',
        init_btn: 'Analyse starten',
        out_h1: 'Ergebnis',
        out_p: 'Die beiden pillenformigen UI-Elemente zeigen ob Optimierungsmöglichkeiten gefunden worden.',
        out_h2: 'Ausgabe',
        out_h2_2: 'Eingabe',
        pill_positive_play: 'Kein "langweiliger" Spielverlauf',
        pill_positive_round: 'Keine "immer irrelevante" Runde',
        pill_negative_play: '"Langweiligen" Spielverlauf gefunden',
        pill_negative_round: '"Immer irrelevante" Runde gefunden',
        out_rounds_h1: "Runden",
        out_rounds_p: 'Liste an "immer irrelevanten" Runden.',
        out_play_h1: 'Spielverlauf',
        out_play_p: 'Beispiel Spielverlauf mit Rechenbegleitung.',
        out_play_round: 'Runde',
        out_play_btn_a: 'Mit Runde',
        out_play_btn_b: 'Ohne Runde',
        out_play_defeat: 'Niederlage',
        out_play_win: 'Sieg',
    },
    english: {
        title: 'BWINF Task 3',
        footer_p: 'Developed with ❤️ by Silas Möhler',
        back: 'Go back',
        err_h1: 'Loading app...',
        err_p: "Doesn't work? Ensure that JavaScript is enabled.",
        err_btn: 'Try again',
        nav_hub_h1: 'Navigation Hub',
        nav_hub_p: "List of all apps and subpages from Silas Möhler's participation in BWINF 2026/27, Round 1.",
        nav_hub_h2: 'Tasks',
        nav_hub_a_1: 'Task 1 - Strange Crossword Puzzles',
        nav_hub_a_2: 'Task 3 - Game Show',
        nav_hub_a_3: 'Task 4 - Pétanque',
        nav_hub_h2_2: 'External',
        nav_hub_a_4: 'BWINF - Website',
        nav_hub_a_5: 'Silas Möhler - Website',
        settings_h1: 'Settings',
        settings_p: 'Customize your app experience.',
        settings_h2: 'Display',
        settings_setting_p_1: 'Appearance',
        settings_setting_p_2: 'Increased contrast',
        settings_setting_p_3: 'Language',
        settings_btn: 'Reset to default',
        load_h1: 'Analysis in progress',
        load_p: 'Please wait a moment.',
        init_h1: 'BWINF Task 3',
        init_p: 'Application for evaluating game shows with rounds and points.',
        init_h2: 'Editor',
        num_rounds_p: 'Rounds',
        num_win_p: 'Points to win',
        init_round_p: 'Points for round ',
        init_files: 'Upload file',
        init_btn: 'Start analysis',
        out_h1: 'Result',
        out_p: 'The two pill-shaped UI elements indicate whether optimization opportunities have been found.',
        out_h2: 'Output',
        out_h2_2: 'Input',
        pill_positive_play: 'No "boring" game scenario',
        pill_positive_round: 'Not an "always irrelevant" round',
        pill_negative_play: '"Boring" game scenario found',
        pill_negative_round: '"Always irrelevant" round found',
        out_rounds_h1: "Rounds",
        out_rounds_p: 'List of "always irrelevant" rounds.',
        out_play_h1: 'Game scenario',
        out_play_p: 'Example game scenario with accompanying calculations.',
        out_play_round: 'Round',
        out_play_btn_a: 'With round',
        out_play_btn_b: 'Without round',
        out_play_defeat: 'Defeat',
        out_play_win: 'Win',
    },
};

// Set variables
const contentRoot = document.getElementById('content-root');
const navRoot = document.querySelector('header');
const appsRoot = document.getElementById('apps-root');
const settingsRoot = document.getElementById('settings-root');

// Settings buttons
const settingsButtonThemeSystem = document.getElementById('settings-system-btn');
const settingsButtonThemeDark = document.getElementById('settings-dark-btn');
const settingsButtonThemeLight = document.getElementById('settings-light-btn');
const settingsButtonThemeHCOn = document.getElementById('settings-hc-true-btn');
const settingsButtonThemeHCOff = document.getElementById('settings-hc-false-btn');
const settingsButtonLangEnglish = document.getElementById('settings-lang-en-btn');
const settingsButtonLangGerman = document.getElementById('settings-lang-de-btn');
const settingsButtonReset = document.getElementById('settings-reset-btn');

let outputPlay = [];
let outputRound = [];

let inputRounds = 3;
let inputRoundPoints = [10, 10, 10];
let inputWinPoints = 20;

let systemTheme = "light";

localStorage.getItem('theme') ? console.log('Loaded theme from previous session') : localStorage.setItem('theme', 'system')
if (localStorage.getItem('lang')) {
    console.log('Loaded language from previous session');
} else {
    if (navigator.languages.includes('de') || navigator.language === ('de') || navigator.languages.includes('de-DE') || navigator.language === ('de-DE')) {
        localStorage.setItem('lang', 'german');
    } else {
        localStorage.setItem('lang', 'english');
    };
};
localStorage.getItem('hc') ? console.log('Loaded higher contrasts option from previous session') : localStorage.setItem('hc', 'false')

const holdOnForAMoment = () => new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));

async function runAnalysis() {
    buildSceneLoad();
    await holdOnForAMoment();
    generateSolutions();
    buildSceneAnalysis();
};

function buildSceneLoad() {
    contentRoot.innerHTML = scLoad;
    updateLanguage();
};

function buildSceneOutRounds() {
    contentRoot.innerHTML = `
<!-- Output / Rounds -->
<div class="island">
    <h1 data-i18n="out_rounds_h1">Runden</h1>
    <p data-i18n="out_rounds_p" class="secondary">Liste an "immer irrelevanten" Runden.</p>
    <h2 id="out-rounds-string">Error</h2>
    <div class="action-div">
        <button data-i18n="back" class="button-primary" onclick="buildSceneAnalysis()">Zurück</button>
    </div>
</div>
    `;
    if (outputRound.length) {
        const root = document.getElementById('out-rounds-string');
        let string = '';
        outputRound.forEach((element) => {
            if (outputRound.indexOf(element) === 0) {
                string += `R${element}`;
            } else {
                string += `, R${element}`;
            };
        });
        root.innerText = string;
    };
    updateLanguage();
};

function buildSceneOutPlay() {
    contentRoot.innerHTML = `
<!-- Output / Play -->
<div class="island">
    <h1 data-i18n="out_play_h1">Spielverlauf</h1>
    <p data-i18n="out_play_p" class="secondary">Beispiel Spielverlauf mit Rechenbegleitung.</p>
    <div class="action-div">
        <button class="option-btn selected" id="with-round-btn"><p data-i18n="out_play_btn_a">Mit Runde</p></button>
        <button class="option-btn" id="without-round-btn"><p data-i18n="out_play_btn_b">Ohne Runde</p></button>
    </div>
    <div id="out-result-div"></div>
    <div class="div-line"></div>
    <div id="out-end-result-div"></div>
    <div class="action-div">
        <button data-i18n="back" class="button-primary" onclick="buildSceneAnalysis()">Zurück</button>
    </div>
</div>
    `;
    function loadWith() {
        const root = document.getElementById('out-result-div');
        const root2 = document.getElementById('out-end-result-div');
        root.innerHTML = '';
        if (outputPlay.length) {
            let sum = 0;
            let i = 1;
            outputPlay[1].forEach((item) => {
                let o = inputRoundPoints[i - 1];
                if (outputPlay[0] + 1 === i) {
                    sum += o;
                    root.insertAdjacentHTML('beforeend', `
<!-- Output / Play / True -->
<div class="out-item">
    <div class="out-lefted-div">
        ${svgPlusNormal}
        <p><span class="accent"><span data-i18n="out_play_round">Runde</span> ${i}</span> (${o}P)</p>
    </div>
    <p>= ${sum}P</p>
</div>
                    `);
                } else {
                    if (item) {
                        sum += o;
                        root.insertAdjacentHTML('beforeend', `
<!-- Output / Play / True -->
<div class="out-item">
    <div class="out-lefted-div">
        ${svgPlusNormal}
        <p><span data-i18n="out_play_round">Runde</span> ${i} (${o}P)</p>
    </div>
    <p>= ${sum}P</p>
</div>
                `);
                    } else {
                        root.insertAdjacentHTML('beforeend', `
<!-- Output / Play / False -->
<div class="out-item">
    <div class="out-lefted-div">
        ${svgCancel}
        <p><span data-i18n="out_play_round">Runde</span> ${i} (${o}P)</p>
    </div>
    <p class="disabled">= ${sum}P</p>
</div>
                    `);
                    };
                };
                i++;
            });
            if (sum >= inputWinPoints) {
                root2.innerHTML = `
<!-- Output / Play / Win -->
<div class="out-item">
    <div class="out-lefted-div">
        ${svgCup}
        <p data-i18n="out_play_win">Sieg</p>
    </div>
    <p>${sum}P / ${inputWinPoints}P</p>
</div>
`;
            } else {
                root2.innerHTML = `
<!-- Output / Play / Defeat -->
 <div class="out-item">
    <div class="out-lefted-div">
        ${svgFail}
        <p data-i18n="out_play_defeat">Niederlage</p>
    </div>
    <p>${sum}P / ${inputWinPoints}P</p>
</div>
                `;
            };
        };
        updateLanguage()
    };
    function loadWithout() {
        const root = document.getElementById('out-result-div');
        const root2 = document.getElementById('out-end-result-div');
        root.innerHTML = '';
        if (outputPlay.length) {
            let sum = 0;
            let i = 1;
            outputPlay[1].forEach((item) => {
                let o = inputRoundPoints[i - 1];
                if (outputPlay[0] + 1 === i) {
                    root.insertAdjacentHTML('beforeend', `
<!-- Output / Play / False -->
<div class="out-item">
    <div class="out-lefted-div">
        ${svgCancel}
         <p><span class="accent"><span data-i18n="out_play_round">Runde</span> ${i}</span> (${o}P)</p>
    </div>
    <p class="disabled">= ${sum}P</p>
</div>
                    `);
                } else {
                    if (item) {
                        sum += o;
                        root.insertAdjacentHTML('beforeend', `
<!-- Output / Play / True -->
<div class="out-item">
    <div class="out-lefted-div">
        ${svgPlusNormal}
        <p><span data-i18n="out_play_round">Runde</span> ${i} (${o}P)</p>
    </div>
    <p>= ${sum}P</p>
</div>
                `);
                    } else {
                        root.insertAdjacentHTML('beforeend', `
<!-- Output / Play / False -->
<div class="out-item">
    <div class="out-lefted-div">
        ${svgCancel}
        <p><span data-i18n="out_play_round">Runde</span> ${i} (${o}P)</p>
    </div>
    <p class="disabled">= ${sum}P</p>
</div>
                    `);
                    };
                };
                i++;
            });
            if (sum >= inputWinPoints) {
                root2.innerHTML = `
<!-- Output / Play / Win -->
<div class="out-item">
    <div class="out-lefted-div">
        ${svgCup}
        <p data-i18n="out_play_win">Sieg</p>
    </div>
    <p>${sum}P / ${inputWinPoints}P</p>
</div>
`;
            } else {
                root2.innerHTML = `
<!-- Output / Play / Defeat -->
 <div class="out-item">
    <div class="out-lefted-div">
        ${svgFail}
        <p data-i18n="out_play_defeat">Niederlage</p>
    </div>
    <p>${sum}P / ${inputWinPoints}P</p>
</div>
                `;
            };
        };
        updateLanguage()
    };

    const withButton = document.getElementById('with-round-btn');
    const withoutButton = document.getElementById('without-round-btn');
    withButton.addEventListener('click', () => {
        loadWith();
        if (!withButton.classList.contains('selected')) {
            withButton.classList.add('selected');
        };
        if (withoutButton.classList.contains('selected')) {
            withoutButton.classList.remove('selected');
        };
    });
    withoutButton.addEventListener('click', () => {
        loadWithout();
        if (!withoutButton.classList.contains('selected')) {
            withoutButton.classList.add('selected');
        };
        if (withButton.classList.contains('selected')) {
            withButton.classList.remove('selected');
        };
    });
    loadWith();
    updateLanguage();
};

function buildSceneAnalysis() {
    contentRoot.innerHTML = scAnalysis;
    document.getElementById('out-rounds-display').innerText = inputRounds;
    document.getElementById('out-win-display').innerText = inputWinPoints;
    const root = document.querySelector('.round-points');
    let o = 1;
    inputRoundPoints.forEach((i) => {
        root.insertAdjacentHTML('beforeend', `
<!-- Snippet round -->
<div class="custom-number-input round-input">
    <h2>${i}</h2>
    <p><span data-i18n="init_round_p">Punkte für Runde </span>${o}</p>
</div>
        `);
        o++;
    });
    const pillContainer = document.getElementById('output-div');
    pillContainer.innerHTML = '';
    if (!outputPlay.length) {
        pillContainer.insertAdjacentHTML('beforeend', `
<div id="pill-positive-play" class="pill-positive">
    ${svgCheck}
    <p data-i18n="pill_positive_play">Kein 'langweiliger' Spielverlauf</p>
</div>
        `);
    } else {
        pillContainer.insertAdjacentHTML('beforeend', `
<!-- Snippet negative pill progression of play -->
<button id="pill-negative-play" onclick="buildSceneOutPlay()" class="pill-negative">
    <div>
        ${svgCancel}
        <p data-i18n="pill_negative_play"></p>
    </div>
    ${svgArrow}
</button>
        `);
    };
    if (!outputRound.length) {
        pillContainer.insertAdjacentHTML('beforeend', `
<div id="pill-positive-round" class="pill-positive">
    ${svgCheck}
    <p data-i18n="pill_positive_round">Keine immer überflüssige Runde</p>
</div>
        `);
    } else {
        pillContainer.insertAdjacentHTML('beforeend', `
<!-- Snippet negative pill redundand round -->
<button id="pill-negative-round" onclick="buildSceneOutRounds()" class="pill-negative">
    <div>
        ${svgCancel}
        <p><span id="pill-negative-round-num"></span> <span data-i18n="pill_negative_round">"immer irrelevante"
                Runden</span></p>
    </div>
    ${svgArrow}
</button>
        `);
    };
    updateLanguage();
};

function generateSolutions() {
    outputPlay = [];
    outputRound = [];

    // Initialization
    const n = inputRoundPoints.length;
    const W = inputWinPoints;

    // Suffix sums for maximum remaining points
    const maxRemaining = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        maxRemaining[i] = maxRemaining[i + 1] + inputRoundPoints[i];
    }

    // Early exit if game is already decided before round 1
    if (W <= 0 || maxRemaining[0] < W) {
        return;
    }

    // Forward DP: reachable open game states and path tracking
    const reachable = [];
    const parent = [];
    for (let i = 0; i <= n; i++) {
        reachable.push(new Array(W).fill(false));
        parent.push(new Array(W).fill(null));
    }
    reachable[0][0] = true;

    for (let i = 0; i < n; i++) {
        const p = inputRoundPoints[i];
        for (let s = 0; s < W; s++) {
            if (!reachable[i][s] || s + maxRemaining[i] < W) {
                continue;
            }

            // Transition: round lost
            if (!reachable[i + 1][s]) {
                reachable[i + 1][s] = true;
                parent[i + 1][s] = { prevScore: s, won: false };
            }

            // Transition: round won (if game remains open)
            if (s + p < W && !reachable[i + 1][s + p]) {
                reachable[i + 1][s + p] = true;
                parent[i + 1][s + p] = { prevScore: s, won: true };
            }
        }
    }

    // Backward DP: achievable point sums from subsequent rounds
    const canMake = new Array(W).fill(false);
    canMake[0] = true;

    for (let i = n - 1; i >= 0; i--) {
        const p = inputRoundPoints[i];

        // Prefix sums for range queries
        const pref = new Array(W + 1).fill(0);
        for (let x = 0; x < W; x++) {
            pref[x + 1] = pref[x] + (canMake[x] ? 1 : 0);
        }

        let hasOpenState = false;
        let alwaysIrrelevant = true;

        // Evaluate relevance of round i across all reachable open states
        for (let s = 0; s < W; s++) {
            if (!reachable[i][s] || s + maxRemaining[i] < W) {
                continue;
            }

            hasOpenState = true;
            const needed = W - s;
            const low = Math.max(0, needed - p);
            const high = needed - 1;
            const criticalCount = high >= low ? pref[high + 1] - pref[low] : 0;

            if (criticalCount === 0) {
                // Reconstruct example play if none recorded yet
                if (outputPlay.length === 0) {
                    const playHistory = [];
                    let currScore = s;
                    for (let r = i; r > 0; r--) {
                        const step = parent[r][currScore];
                        playHistory.push(step.won);
                        currScore = step.prevScore;
                    }
                    playHistory.reverse();

                    // Pad remaining rounds with true
                    while (playHistory.length < n) {
                        playHistory.push(true);
                    }

                    outputPlay = [i, playHistory];
                }
            } else {
                alwaysIrrelevant = false;
            }
        }

        // Record 1-based round number if irrelevant in all open states
        if (hasOpenState && alwaysIrrelevant) {
            outputRound.push(i + 1);
        }

        // Update achievable sums with current round points
        for (let x = W - 1 - p; x >= 0; x--) {
            if (canMake[x]) {
                canMake[x + p] = true;
            }
        }
    }

    // Sort output rounds in ascending order
    outputRound.reverse();
}

//Build scene "init"
function buildSceneInit() {
    contentRoot.innerHTML = `
<!-- Scene init -->
<div class="island">
    <h1 data-i18n="init_h1">BWINF Aufgabe 3</h1>
    <p data-i18n="init_p" class="secondary">Anwendung zur Bewertung von Spielen mit Punkten und Runden.</p>
    <h2 data-i18n="init_h2">Editor</h2>
    <div class="custom-number-input" id="rounds-input">
        <button type="button" class="button-svg less-btn" aria-label="Weniger">${svgMinus}</button>
        <input type="number" class="number-display" id="input-rounds" value="${inputRounds}" min="1" max="99">
        <button type="button" class="button-svg more-btn" aria-label="Mehr">${svgPlus}</button>
        <p data-i18n="num_rounds_p">Runden</p>
    </div>
    <div class="custom-number-input" id="win-input">
        <button type="button" class="button-svg less-btn" aria-label="Weniger">${svgMinus}</button>
        <input type="number" class="number-display" id="input-win" value="${inputWinPoints}" min="1" max="999">
        <button type="button" class="button-svg more-btn" aria-label="Mehr">${svgPlus}</button>
        <p data-i18n="num_win_p">Punkte für Gewinn</p>
    </div>
    <div class="div-line"></div>
    <div class="round-points">
    </div>
    <div class="action-div">
        <label for="fileInput">
            <input type="file" id="fileInput" accept=".txt">
            <span data-i18n="init_files" class="button-secondary">Datei hochladen</span>
        </label>
        <button data-i18n="init_btn" id="run-analysis" class="button-primary">Analyse starten</button>
    </div>
</div>
    `;
    initScInitListeners();
    updateRoundsUI();
    initCustomNumberInputs();
    updateLanguage();
};

function updateRoundsUI() {
    let root = document.querySelector('.round-points');
    root.innerHTML = "";
    for (let i = 1; i - 1 < inputRoundPoints.length; i++) {
        let currentPoints = inputRoundPoints[(i - 1)] ?? 10;
        root.insertAdjacentHTML('beforeend', `
<!-- Snippet round input -->
<div class="custom-number-input round-input" id="r${i}-input">
    <button type="button" class="button-svg less-btn" aria-label="Weniger">${svgMinus}</button>
    <input type="number" class="number-display" id="input-r${i}" value="${currentPoints}" min="1" max="999">
    <button type="button" class="button-svg more-btn" aria-label="Mehr">${svgPlus}</button>
    <p><span data-i18n="init_round_p">Punkte für Runde </span>${i}</p>
</div>
        `);

        // Add functionality to round inputs
        document.getElementById(`input-r${i}`).addEventListener('change', (event) => {
            inputRoundPoints[(i - 1)] = parseInt(event.target.value, 10) || 1;
        });
    };
    updateLanguage();
    initCustomNumberInputs();
};

// Add functionality to specific classes
function initScInitListeners() {
    // File input
    const fileBtn = document.getElementById('fileInput');
    fileBtn.addEventListener('change', function (event) {
        const file = event.target.files[0];
        if (!file) {
            return;
        };
        const reader = new FileReader();
        reader.onload = function (e) {
            let input = String(e.target.result);
            console.log(input);
            // Building data snippets
            let inputArr = input.split(/\r?\n/);
            let newRounds = parseInt(inputArr[0]);
            let newRoundPointsTemp = inputArr[1].trim();
            let newRoundPoints = newRoundPointsTemp.split(/\s+/);
            newRoundPoints.length = newRounds;
            newRoundPoints = newRoundPoints.map(Number);
            let newWinPoints = parseInt(inputArr[2].trim());
            // Deploying data
            inputRoundPoints = newRoundPoints;
            inputRounds = newRounds;
            inputWinPoints = newWinPoints;
            const event = new Event('change', { bubbles: true })
            document.getElementById('input-rounds').value = inputRounds;
            document.getElementById('input-rounds').dispatchEvent(event);
            document.getElementById('input-win').value = newWinPoints;
            document.getElementById('input-win').dispatchEvent(event);
            updateRoundsUI();
        };
        reader.readAsText(file);
    });

    // Add functionality to the dynamic round points UI
    let newInputRounds = document.getElementById('input-rounds');
    newInputRounds.addEventListener('change', (event) => {
        console.log(event.target.value);
        let newCount = parseInt(event.target.value, 10) || 1;
        let oldLength = inputRoundPoints.length;
        inputRounds = newCount;
        inputRoundPoints.length = newCount;
        if (newCount > oldLength) {
            inputRoundPoints.fill(10, oldLength, newCount);
        };
        updateRoundsUI();
    });

    document.getElementById('input-win').addEventListener('change', (event) => {
        inputWinPoints = parseInt(event.target.value, 10) || 1;
    });

    // Add functionality to the analysis button
    let newRunAnalysisBtn = document.getElementById('run-analysis');
    newRunAnalysisBtn.addEventListener('click', () => {
        const sum = inputRoundPoints
            .filter(Number.isInteger)
            .reduce((acc, val) => acc + val, 0);
        if (inputWinPoints > sum) {
            if (localStorage.getItem('lang') === 'english') {
                alert('For the game to make sense, the sum of the points from all rounds must be at least equal to the number of points required to win.');
            } else {
                alert('Damit das Spiel Sinn ergibt, muss die Summe der Punkte aus allen Runden mindestens der für den Sieg erforderlichen Punktzahl entsprechen.');
            }
        } else {
            runAnalysis();
        }
    });
};

// Add functionality to custom number inputs
function initCustomNumberInputs() {
    document.querySelectorAll('.custom-number-input:not([custom-number-input-initialized])').forEach(container => {
        container.setAttribute('custom-number-input-initialized', 'true');

        const input = container.querySelector('.number-display');
        const btnLess = container.querySelector('.less-btn');
        const btnMore = container.querySelector('.more-btn');
        const min = parseInt(input.min) || 1;
        const max = parseInt(input.max) || 999;

        function resize() {
            const length = Math.max(1, input.value.toString().length);
            input.style.width = (length * 16) + 'px';
        };

        function validateAndResize() {
            let value = parseInt(input.value);

            if (isNaN(value) || value < min) value = min;
            if (value > max) value = max;

            input.value = value;

            // Resize
            resize();
        };

        input.addEventListener('input', resize);

        input.addEventListener('blur', () => {
            validateAndResize();
            input.dispatchEvent(new Event('change', { bubbles: true }));
        });

        input.addEventListener('change', validateAndResize);

        btnLess.addEventListener('click', () => {
            const value = parseInt(input.value) || 0;
            if (value > min) {
                input.value = value - 1;
                validateAndResize();
                input.dispatchEvent(new Event('change', { bubbles: true }));
            };
        });

        btnMore.addEventListener('click', () => {
            const value = parseInt(input.value) || 0;
            if (value < max) {
                input.value = value + 1;
                validateAndResize();
                input.dispatchEvent(new Event('change', { bubbles: true }));
            };
        });

        validateAndResize();
    });
};

function buildHeader() {
    navRoot.innerHTML = navDefault;
    //Add functionality to settings
    document.getElementById('nav-settings').addEventListener('click', () => {
        if (settingsRoot.classList.contains('hidden')) {
            settingsRoot.classList.remove('hidden');
        };
        if (!appsRoot.classList.contains('hidden')) {
            appsRoot.classList.add('hidden');
        };
        if (!contentRoot.classList.contains('hidden')) {
            contentRoot.classList.add('hidden');
        };
        buildHeaderClose();
    });
    //Add functionality to apps
    document.getElementById('nav-apps').addEventListener('click', () => {
        if (appsRoot.classList.contains('hidden')) {
            appsRoot.classList.remove('hidden');
        };
        if (!settingsRoot.classList.contains('hidden')) {
            settingsRoot.classList.add('hidden');
        };
        if (!contentRoot.classList.contains('hidden')) {
            contentRoot.classList.add('hidden');
        };
        buildHeaderClose();
    });
};

function updateLanguage() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[localStorage.getItem('lang')][key]) {
            element.textContent = translations[localStorage.getItem('lang')][key];
        };
    });
    if (localStorage.getItem('lang') === 'english') {
        document.documentElement.setAttribute('lang', 'en');
    } else {
        document.documentElement.setAttribute('lang', 'de');
    }
};

function updateContrast() {
    if (localStorage.getItem('hc') === "true") {
        document.documentElement.setAttribute('increased-contrast', 'on');
    } else {
        document.documentElement.setAttribute('increased-contrast', 'off');
    };
};

function updateTheme() {
    if (localStorage.getItem('theme') === 'system') {
        if (systemTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
        }
    } else if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    };
};

function updateSettingsUI() {
    if (localStorage.getItem('theme') === 'dark') {
        if (!settingsButtonThemeDark.classList.contains('selected')) {
            settingsButtonThemeDark.classList.add('selected');
        };
        if (settingsButtonThemeSystem.classList.contains('selected')) {
            settingsButtonThemeSystem.classList.remove('selected');
        };
        if (settingsButtonThemeLight.classList.contains('selected')) {
            settingsButtonThemeLight.classList.remove('selected');
        };
    } else if (localStorage.getItem('theme') === 'light') {
        if (!settingsButtonThemeLight.classList.contains('selected')) {
            settingsButtonThemeLight.classList.add('selected');
        };
        if (settingsButtonThemeSystem.classList.contains('selected')) {
            settingsButtonThemeSystem.classList.remove('selected');
        };
        if (settingsButtonThemeDark.classList.contains('selected')) {
            settingsButtonThemeDark.classList.remove('selected');
        };
    } else {
        if (!settingsButtonThemeSystem.classList.contains('selected')) {
            settingsButtonThemeSystem.classList.add('selected');
        };
        if (settingsButtonThemeDark.classList.contains('selected')) {
            settingsButtonThemeDark.classList.remove('selected');
        };
        if (settingsButtonThemeLight.classList.contains('selected')) {
            settingsButtonThemeLight.classList.remove('selected');
        };
    };
    if (localStorage.getItem('hc') === 'true') {
        if (!settingsButtonThemeHCOn.classList.contains('selected')) {
            settingsButtonThemeHCOn.classList.add('selected');
        };
        if (settingsButtonThemeHCOff.classList.contains('selected')) {
            settingsButtonThemeHCOff.classList.remove('selected');
        };
    } else {
        if (!settingsButtonThemeHCOff.classList.contains('selected')) {
            settingsButtonThemeHCOff.classList.add('selected');
        };
        if (settingsButtonThemeHCOn.classList.contains('selected')) {
            settingsButtonThemeHCOn.classList.remove('selected');
        };
    }
    if (localStorage.getItem('lang') === 'english') {
        if (!settingsButtonLangEnglish.classList.contains('selected')) {
            settingsButtonLangEnglish.classList.add('selected');
        };
        if (settingsButtonLangGerman.classList.contains('selected')) {
            settingsButtonLangGerman.classList.remove('selected');
        };
    } else {
        if (!settingsButtonLangGerman.classList.contains('selected')) {
            settingsButtonLangGerman.classList.add('selected');
        };
        if (settingsButtonLangEnglish.classList.contains('selected')) {
            settingsButtonLangEnglish.classList.remove('selected');
        };
    }
};

function buildSettings() {
    // Dynamically update the system theme
    function updateSystemTheme() {
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            systemTheme = 'dark';
        } else {
            systemTheme = 'light';
        };
    };

    // Dynamic system theme updates
    const themeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    themeQuery.addEventListener('change', () => {
        updateSystemTheme();
        if (localStorage.getItem('theme') === "system") {
            updateTheme();
        };
    });

    // Apply event listeners
    settingsButtonThemeSystem.addEventListener('click', () => {
        localStorage.setItem('theme', 'system');
        updateSettingsUI();
        updateTheme();
    });
    settingsButtonThemeDark.addEventListener('click', () => {
        localStorage.setItem('theme', 'dark');
        updateSettingsUI();
        updateTheme();
    });
    settingsButtonThemeLight.addEventListener('click', () => {
        localStorage.setItem('theme', 'light');
        updateSettingsUI();
        updateTheme();
    });
    settingsButtonLangGerman.addEventListener('click', () => {
        localStorage.setItem('lang', 'german');
        updateSettingsUI();
        updateLanguage();
    });
    settingsButtonLangEnglish.addEventListener('click', () => {
        localStorage.setItem('lang', 'english');
        updateSettingsUI();
        updateLanguage();
    });
    settingsButtonThemeHCOff.addEventListener('click', () => {
        localStorage.setItem('hc', 'false');
        updateSettingsUI();
        updateContrast();
    });
    settingsButtonThemeHCOn.addEventListener('click', () => {
        localStorage.setItem('hc', 'true');
        updateSettingsUI();
        updateContrast();
    });
    settingsButtonReset.addEventListener('click', () => {
        localStorage.setItem('theme', 'system');
        if (navigator.languages.includes('de') || navigator.language === ('de') || navigator.languages.includes('de-DE') || navigator.language === ('de-DE')) {
            localStorage.setItem('lang', 'german');
        } else {
            localStorage.setItem('lang', 'english');
        };
        localStorage.setItem('hc', 'false');
        updateSettingsUI();
        updateTheme();
        updateLanguage();
        updateContrast();
    });

    updateSystemTheme();
    updateTheme();
    updateLanguage();
    updateContrast();
    updateSettingsUI();
};

function buildHeaderClose() {
    navRoot.innerHTML = navClose;
    document.querySelector('.nav-close').addEventListener('click', () => {
        if (contentRoot.classList.contains('hidden')) {
            contentRoot.classList.remove('hidden');
        };
        if (!appsRoot.classList.contains('hidden')) {
            appsRoot.classList.add('hidden');
        };
        if (!settingsRoot.classList.contains('hidden')) {
            settingsRoot.classList.add('hidden');
        };
        buildHeader();
    });
};

//Built tokens
const svgCup = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_101_956" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_101_956)">
        <path
            d="M7 21V19H11V15.9C10.1833 15.7167 9.45417 15.3708 8.8125 14.8625C8.17083 14.3542 7.7 13.7167 7.4 12.95C6.15 12.8 5.10417 12.2542 4.2625 11.3125C3.42083 10.3708 3 9.26667 3 8V7C3 6.45 3.19583 5.97917 3.5875 5.5875C3.97917 5.19583 4.45 5 5 5H7V3H17V5H19C19.55 5 20.0208 5.19583 20.4125 5.5875C20.8042 5.97917 21 6.45 21 7V8C21 9.26667 20.5792 10.3708 19.7375 11.3125C18.8958 12.2542 17.85 12.8 16.6 12.95C16.3 13.7167 15.8292 14.3542 15.1875 14.8625C14.5458 15.3708 13.8167 15.7167 13 15.9V19H17V21H7ZM7 10.8V7H5V8C5 8.63333 5.18333 9.20417 5.55 9.7125C5.91667 10.2208 6.4 10.5833 7 10.8ZM14.125 13.125C14.7083 12.5417 15 11.8333 15 11V5H9V11C9 11.8333 9.29167 12.5417 9.875 13.125C10.4583 13.7083 11.1667 14 12 14C12.8333 14 13.5417 13.7083 14.125 13.125ZM17 10.8C17.6 10.5833 18.0833 10.2208 18.45 9.7125C18.8167 9.20417 19 8.63333 19 8V7H17V10.8Z"
            fill="currentColor" />
    </g>
</svg>
`;

const svgFail = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_100_940" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_100_940)">
        <path
            d="M8.4 17L12 13.4L15.6 17L17 15.6L13.4 12L17 8.4L15.6 7L12 10.6L8.4 7L7 8.4L10.6 12L7 15.6L8.4 17ZM12 22C10.6167 22 9.31667 21.7375 8.1 21.2125C6.88333 20.6875 5.825 19.975 4.925 19.075C4.025 18.175 3.3125 17.1167 2.7875 15.9C2.2625 14.6833 2 13.3833 2 12C2 10.6167 2.2625 9.31667 2.7875 8.1C3.3125 6.88333 4.025 5.825 4.925 4.925C5.825 4.025 6.88333 3.3125 8.1 2.7875C9.31667 2.2625 10.6167 2 12 2C13.3833 2 14.6833 2.2625 15.9 2.7875C17.1167 3.3125 18.175 4.025 19.075 4.925C19.975 5.825 20.6875 6.88333 21.2125 8.1C21.7375 9.31667 22 10.6167 22 12C22 13.3833 21.7375 14.6833 21.2125 15.9C20.6875 17.1167 19.975 18.175 19.075 19.075C18.175 19.975 17.1167 20.6875 15.9 21.2125C14.6833 21.7375 13.3833 22 12 22ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76667 19.225 7.875 17.675 6.325C16.125 4.775 14.2333 4 12 4C9.76667 4 7.875 4.775 6.325 6.325C4.775 7.875 4 9.76667 4 12C4 14.2333 4.775 16.125 6.325 17.675C7.875 19.225 9.76667 20 12 20Z"
            fill="currentColor" />
    </g>
</svg>
`;

const svgApps = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_77_96" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_77_96)">
        <path
            d="M4.5875 19.4125C4.19583 19.0208 4 18.55 4 18C4 17.45 4.19583 16.9792 4.5875 16.5875C4.97917 16.1958 5.45 16 6 16C6.55 16 7.02083 16.1958 7.4125 16.5875C7.80417 16.9792 8 17.45 8 18C8 18.55 7.80417 19.0208 7.4125 19.4125C7.02083 19.8042 6.55 20 6 20C5.45 20 4.97917 19.8042 4.5875 19.4125ZM10.5875 19.4125C10.1958 19.0208 10 18.55 10 18C10 17.45 10.1958 16.9792 10.5875 16.5875C10.9792 16.1958 11.45 16 12 16C12.55 16 13.0208 16.1958 13.4125 16.5875C13.8042 16.9792 14 17.45 14 18C14 18.55 13.8042 19.0208 13.4125 19.4125C13.0208 19.8042 12.55 20 12 20C11.45 20 10.9792 19.8042 10.5875 19.4125ZM16.5875 19.4125C16.1958 19.0208 16 18.55 16 18C16 17.45 16.1958 16.9792 16.5875 16.5875C16.9792 16.1958 17.45 16 18 16C18.55 16 19.0208 16.1958 19.4125 16.5875C19.8042 16.9792 20 17.45 20 18C20 18.55 19.8042 19.0208 19.4125 19.4125C19.0208 19.8042 18.55 20 18 20C17.45 20 16.9792 19.8042 16.5875 19.4125ZM4.5875 13.4125C4.19583 13.0208 4 12.55 4 12C4 11.45 4.19583 10.9792 4.5875 10.5875C4.97917 10.1958 5.45 10 6 10C6.55 10 7.02083 10.1958 7.4125 10.5875C7.80417 10.9792 8 11.45 8 12C8 12.55 7.80417 13.0208 7.4125 13.4125C7.02083 13.8042 6.55 14 6 14C5.45 14 4.97917 13.8042 4.5875 13.4125ZM10.5875 13.4125C10.1958 13.0208 10 12.55 10 12C10 11.45 10.1958 10.9792 10.5875 10.5875C10.9792 10.1958 11.45 10 12 10C12.55 10 13.0208 10.1958 13.4125 10.5875C13.8042 10.9792 14 11.45 14 12C14 12.55 13.8042 13.0208 13.4125 13.4125C13.0208 13.8042 12.55 14 12 14C11.45 14 10.9792 13.8042 10.5875 13.4125ZM16.5875 13.4125C16.1958 13.0208 16 12.55 16 12C16 11.45 16.1958 10.9792 16.5875 10.5875C16.9792 10.1958 17.45 10 18 10C18.55 10 19.0208 10.1958 19.4125 10.5875C19.8042 10.9792 20 11.45 20 12C20 12.55 19.8042 13.0208 19.4125 13.4125C19.0208 13.8042 18.55 14 18 14C17.45 14 16.9792 13.8042 16.5875 13.4125ZM4.5875 7.4125C4.19583 7.02083 4 6.55 4 6C4 5.45 4.19583 4.97917 4.5875 4.5875C4.97917 4.19583 5.45 4 6 4C6.55 4 7.02083 4.19583 7.4125 4.5875C7.80417 4.97917 8 5.45 8 6C8 6.55 7.80417 7.02083 7.4125 7.4125C7.02083 7.80417 6.55 8 6 8C5.45 8 4.97917 7.80417 4.5875 7.4125ZM10.5875 7.4125C10.1958 7.02083 10 6.55 10 6C10 5.45 10.1958 4.97917 10.5875 4.5875C10.9792 4.19583 11.45 4 12 4C12.55 4 13.0208 4.19583 13.4125 4.5875C13.8042 4.97917 14 5.45 14 6C14 6.55 13.8042 7.02083 13.4125 7.4125C13.0208 7.80417 12.55 8 12 8C11.45 8 10.9792 7.80417 10.5875 7.4125ZM16.5875 7.4125C16.1958 7.02083 16 6.55 16 6C16 5.45 16.1958 4.97917 16.5875 4.5875C16.9792 4.19583 17.45 4 18 4C18.55 4 19.0208 4.19583 19.4125 4.5875C19.8042 4.97917 20 5.45 20 6C20 6.55 19.8042 7.02083 19.4125 7.4125C19.0208 7.80417 18.55 8 18 8C17.45 8 16.9792 7.80417 16.5875 7.4125Z"
            fill="currentColor" />
    </g>
</svg>
`;

const svgSettings = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_77_92" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_77_92)">
        <path
            d="M9.24995 22L8.84995 18.8C8.63328 18.7167 8.42912 18.6167 8.23745 18.5C8.04578 18.3833 7.85828 18.2583 7.67495 18.125L4.69995 19.375L1.94995 14.625L4.52495 12.675C4.50828 12.5583 4.49995 12.4458 4.49995 12.3375V11.6625C4.49995 11.5542 4.50828 11.4417 4.52495 11.325L1.94995 9.375L4.69995 4.625L7.67495 5.875C7.85828 5.74167 8.04995 5.61667 8.24995 5.5C8.44995 5.38333 8.64995 5.28333 8.84995 5.2L9.24995 2H14.75L15.15 5.2C15.3666 5.28333 15.5708 5.38333 15.7625 5.5C15.9541 5.61667 16.1416 5.74167 16.325 5.875L19.3 4.625L22.05 9.375L19.475 11.325C19.4916 11.4417 19.5 11.5542 19.5 11.6625V12.3375C19.5 12.4458 19.4833 12.5583 19.45 12.675L22.025 14.625L19.275 19.375L16.325 18.125C16.1416 18.2583 15.95 18.3833 15.75 18.5C15.55 18.6167 15.35 18.7167 15.15 18.8L14.75 22H9.24995ZM11 20H12.975L13.325 17.35C13.8416 17.2167 14.3208 17.0208 14.7625 16.7625C15.2041 16.5042 15.6083 16.1917 15.975 15.825L18.45 16.85L19.425 15.15L17.275 13.525C17.3583 13.2917 17.4166 13.0458 17.45 12.7875C17.4833 12.5292 17.5 12.2667 17.5 12C17.5 11.7333 17.4833 11.4708 17.45 11.2125C17.4166 10.9542 17.3583 10.7083 17.275 10.475L19.425 8.85L18.45 7.15L15.975 8.2C15.6083 7.81667 15.2041 7.49583 14.7625 7.2375C14.3208 6.97917 13.8416 6.78333 13.325 6.65L13 4H11.025L10.675 6.65C10.1583 6.78333 9.67912 6.97917 9.23745 7.2375C8.79578 7.49583 8.39162 7.80833 8.02495 8.175L5.54995 7.15L4.57495 8.85L6.72495 10.45C6.64162 10.7 6.58328 10.95 6.54995 11.2C6.51662 11.45 6.49995 11.7167 6.49995 12C6.49995 12.2667 6.51662 12.525 6.54995 12.775C6.58328 13.025 6.64162 13.275 6.72495 13.525L4.57495 15.15L5.54995 16.85L8.02495 15.8C8.39162 16.1833 8.79578 16.5042 9.23745 16.7625C9.67912 17.0208 10.1583 17.2167 10.675 17.35L11 20ZM12.05 15.5C13.0166 15.5 13.8416 15.1583 14.525 14.475C15.2083 13.7917 15.55 12.9667 15.55 12C15.55 11.0333 15.2083 10.2083 14.525 9.525C13.8416 8.84167 13.0166 8.5 12.05 8.5C11.0666 8.5 10.2375 8.84167 9.56245 9.525C8.88745 10.2083 8.54995 11.0333 8.54995 12C8.54995 12.9667 8.88745 13.7917 9.56245 14.475C10.2375 15.1583 11.0666 15.5 12.05 15.5Z"
            fill="currentColor" />
    </g>
</svg>
`;

const svgMinus = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.33333 8.66668V7.33334H12.6667V8.66668H3.33333Z" fill="currentColor" />
</svg>
`;

const svgPlus = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.33333 14V8.66667H2V7.33333H7.33333V2H8.66667V7.33333H14V8.66667H8.66667V14H7.33333Z" fill="currentColor" />
</svg>
`;

const svgPlusNormal = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_100_842" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_100_842)">
        <path d="M11 13H5V11H11V5H13V11H19V13H13V19H11V13Z" fill="currentColor" />
    </g>
</svg>
`;

const svgCancel = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_6_73" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_6_73)">
        <path d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z"
            fill="currentColor" />
    </g>
</svg>
`;

const svgCheck = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_6_8" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_6_8)">
        <path d="M9.54998 18L3.84998 12.3L5.27498 10.875L9.54998 15.15L18.725 5.97501L20.15 7.40001L9.54998 18Z"
            fill="currentColor" />
    </g>
</svg>
`;

const svgAuto = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_85_112" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_85_112)">
        <path
            d="M8.4375 12.425C7.99583 11.8417 7.59167 11.225 7.225 10.575C7.14167 10.8083 7.0875 11.0458 7.0625 11.2875C7.0375 11.5292 7.025 11.7667 7.025 12C7.025 13.3833 7.50833 14.5583 8.475 15.525C9.44167 16.4917 10.6167 16.975 12 16.975C12.2333 16.975 12.4708 16.9583 12.7125 16.925C12.9542 16.8917 13.1917 16.8417 13.425 16.775C12.775 16.4083 12.1583 16.0042 11.575 15.5625C10.9917 15.1208 10.4333 14.6333 9.9 14.1C9.36667 13.5667 8.87917 13.0083 8.4375 12.425ZM14.175 14.8875C15.225 15.4958 16.35 15.9667 17.55 16.3C16.8833 17.15 16.0667 17.8125 15.1 18.2875C14.1333 18.7625 13.1083 19 12.025 19C10.075 19 8.42083 18.3208 7.0625 16.9625C5.70417 15.6042 5.025 13.95 5.025 12C5.025 10.9167 5.2625 9.89167 5.7375 8.925C6.2125 7.95833 6.875 7.14167 7.725 6.475C8.05833 7.675 8.52917 8.8 9.1375 9.85C9.74583 10.9 10.475 11.85 11.325 12.7C12.175 13.55 13.125 14.2792 14.175 14.8875ZM18.575 14.5C18.2417 14.4167 17.9125 14.325 17.5875 14.225C17.2625 14.125 16.9417 14.0083 16.625 13.875C16.7583 13.575 16.8542 13.2708 16.9125 12.9625C16.9708 12.6542 17 12.3333 17 12C17 10.6167 16.5125 9.4375 15.5375 8.4625C14.5625 7.4875 13.3833 7 12 7C11.6667 7 11.3458 7.02917 11.0375 7.0875C10.7292 7.14583 10.425 7.24167 10.125 7.375C9.99167 7.05833 9.87917 6.74167 9.7875 6.425C9.69583 6.10833 9.60833 5.78333 9.525 5.45C9.925 5.3 10.3333 5.1875 10.75 5.1125C11.1667 5.0375 11.5917 5 12.025 5C13.975 5 15.6292 5.67917 16.9875 7.0375C18.3458 8.39583 19.025 10.05 19.025 12C19.025 12.4333 18.9875 12.8583 18.9125 13.275C18.8375 13.6917 18.725 14.1 18.575 14.5ZM11 3V0H13V3H11ZM11 24V21H13V24H11ZM19.075 6.35L17.65 4.925L19.775 2.825L21.2 4.225L19.075 6.35ZM4.225 21.175L2.8 19.775L4.925 17.65L6.35 19.075L4.225 21.175ZM21 13V11H24V13H21ZM0 13V11H3V13H0ZM19.775 21.2L17.65 19.075L19.075 17.65L21.175 19.775L19.775 21.2ZM4.925 6.35L2.825 4.225L4.225 2.8L6.35 4.925L4.925 6.35Z"
            fill="currentColor" />
    </g>
</svg>
`;

const svgMoon = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_85_116" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_85_116)">
        <path
            d="M12 21C9.5 21 7.375 20.125 5.625 18.375C3.875 16.625 3 14.5 3 12C3 9.5 3.875 7.375 5.625 5.625C7.375 3.875 9.5 3 12 3C12.2333 3 12.4625 3.00833 12.6875 3.025C12.9125 3.04167 13.1333 3.06667 13.35 3.1C12.6667 3.58333 12.1208 4.2125 11.7125 4.9875C11.3042 5.7625 11.1 6.6 11.1 7.5C11.1 9 11.625 10.275 12.675 11.325C13.725 12.375 15 12.9 16.5 12.9C17.4167 12.9 18.2583 12.6958 19.025 12.2875C19.7917 11.8792 20.4167 11.3333 20.9 10.65C20.9333 10.8667 20.9583 11.0875 20.975 11.3125C20.9917 11.5375 21 11.7667 21 12C21 14.5 20.125 16.625 18.375 18.375C16.625 20.125 14.5 21 12 21ZM12 19C13.4667 19 14.7833 18.5958 15.95 17.7875C17.1167 16.9792 17.9667 15.925 18.5 14.625C18.1667 14.7083 17.8333 14.775 17.5 14.825C17.1667 14.875 16.8333 14.9 16.5 14.9C14.45 14.9 12.7042 14.1792 11.2625 12.7375C9.82083 11.2958 9.1 9.55 9.1 7.5C9.1 7.16667 9.125 6.83333 9.175 6.5C9.225 6.16667 9.29167 5.83333 9.375 5.5C8.075 6.03333 7.02083 6.88333 6.2125 8.05C5.40417 9.21667 5 10.5333 5 12C5 13.9333 5.68333 15.5833 7.05 16.95C8.41667 18.3167 10.0667 19 12 19Z"
            fill="currentColor" />
    </g>
</svg>
`;

const svgSun = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_85_120" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_85_120)">
        <path
            d="M14.125 14.125C14.7083 13.5417 15 12.8333 15 12C15 11.1667 14.7083 10.4583 14.125 9.875C13.5417 9.29167 12.8333 9 12 9C11.1667 9 10.4583 9.29167 9.875 9.875C9.29167 10.4583 9 11.1667 9 12C9 12.8333 9.29167 13.5417 9.875 14.125C10.4583 14.7083 11.1667 15 12 15C12.8333 15 13.5417 14.7083 14.125 14.125ZM8.4625 15.5375C7.4875 14.5625 7 13.3833 7 12C7 10.6167 7.4875 9.4375 8.4625 8.4625C9.4375 7.4875 10.6167 7 12 7C13.3833 7 14.5625 7.4875 15.5375 8.4625C16.5125 9.4375 17 10.6167 17 12C17 13.3833 16.5125 14.5625 15.5375 15.5375C14.5625 16.5125 13.3833 17 12 17C10.6167 17 9.4375 16.5125 8.4625 15.5375ZM5 13H1V11H5V13ZM23 13H19V11H23V13ZM11 5V1H13V5H11ZM11 23V19H13V23H11ZM6.4 7.75L3.875 5.325L5.3 3.85L7.7 6.35L6.4 7.75ZM18.7 20.15L16.275 17.625L17.6 16.25L20.125 18.675L18.7 20.15ZM16.25 6.4L18.675 3.875L20.15 5.3L17.65 7.7L16.25 6.4ZM3.85 18.7L6.375 16.275L7.75 17.6L5.325 20.125L3.85 18.7Z"
            fill="currentColor" />
    </g>
</svg>
`;

const svgArrow = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_6_77" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="currentColor" />
    </mask>
    <g mask="url(#mask0_6_77)">
        <path d="M14 18L12.6 16.55L16.15 13H4V11H16.15L12.6 7.45L14 6L20 12L14 18Z" fill="currentColor" />
    </g>
</svg>
`;

const navClose = `
<!-- Navigation close -->
<button class="nav-close nav-button">${svgCancel}</button>
`;

const navDefault = `
<!-- Navigation default -->
<button id="nav-settings" class="nav-button">${svgSettings}</button>
<button id="nav-apps" class="nav-button">${svgApps}</button>
`;

const scLoad = `
<!-- Scene load -->
<div class="island">
    <h1 data-i18n="load_h1">Analyse läuft</h1>
    <p data-i18n="load_p" class="secondary">Warten Sie kurz.</p>
</div>
`;

const scAnalysis = `
<!-- Scene analysis -->
<div class="island">
    <h1 data-i18n="out_h1">Ergebnis</h1>
    <p data-i18n="out_p" class="secondary">Die beiden pillenformigen UI-Elemente zeigen ob Optimierungsmöglichkeiten gefunden worden.</p>
    <h2 data-i18n="out_h2">Ausgabe</h2>
    <div id="output-div">
        <p>Error</p>
    </div>
    <h2 data-i18n="out_h2_2">Eingabe</h2>
    <div class="badges">
        <div class="badge-container">
            <div class="badge">
                <h2 id="out-rounds-display" class="badge-data">NaN</h2>
            </div>
            <p data-i18n="num_rounds_p">Runden</p>
        </div>
        <div class="badge-container">
            <div class="badge">
                <h2 id="out-win-display" class="badge-data">NaN</h2>
            </div>
            <p data-i18n="num_win_p">Punkte für Gewinn</p>
        </div>
    </div>
    <div class="div-line"><span data-i18n="num_rounds_p" class="secondary">Runden</span></div>
    <div class="round-points"></div>
    <div class="action-div">
        <button data-i18n="back" class="button-primary" onclick="window.location.reload()">Zurück</button>
    </div>
</div>
`;

const scApps = `
<!-- Scene apps -->
<div class="island">
    <h1>Navigation Hub</h1>
    <p class="secondary">Liste an allen wichtigen Unterseiten der App</p>
    <h2>Aufgaben</h2>
    <p class="disabled">Aufgabe 1 - Kreuzwortkreuze</p>
    <a href="../../aufgabe-3/src/index.html">Aufgabe 3 - Spielshow</p>
    <a href="../../aufgabe-4/src/index.html">Aufgabe 4 - Pétanque</a>
    <h2>Weiteres</h2>
    <a class="disabled">Startseite</a>
    <a class="disabled">Dokumentation</a>
    <a href="https://bwinf.silasmoehler.me/2026-27-r1/legal">Rechtliches & Lizenzen</a>
    <h2>Extern</h2>
    <a href="https://bwinf.de">BWINF - Website</a>
    <a href="https://silasmoehler.me">Silas Möhler - Website</a>
</div>
`;

const scSettings = `
<!-- Scene apps -->
<div class="island">
    <h1>Navigation Hub</h1>
    <p class="secondary">Liste an allen wichtigen Unterseiten der App</p>
    <h2>Aufgaben</h2>
    <p class="disabled">Aufgabe 1 - Kreuzwortkreuze</p>
    <a href="../../aufgabe-3/src/index.html">Aufgabe 3 - Spielshow</p>
        <a href="../../aufgabe-4/src/index.html">Aufgabe 4 - Pétanque</a>
        <h2>Weiteres</h2>
        <a class="disabled">Startseite</a>
        <a class="disabled">Dokumentation</a>
        <a href="https://bwinf.silasmoehler.me/2026-27-r1/legal">Rechtliches & Lizenzen</a>
        <h2>Extern</h2>
        <a href="https://bwinf.de">BWINF - Website</a>
        <a href="https://silasmoehler.me">Silas Möhler - Website</a>
</div>
`;

buildHeader();
buildSceneInit();
buildSettings();

window.addEventListener('storage', () => {
    updateContrast();
    updateLanguage();
    updateTheme();
    updateSettingsUI();
});