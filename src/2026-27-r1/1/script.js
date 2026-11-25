// Translations
const translations = {
    german: {
        title: 'BWINF Aufgabe 1',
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
        load_h1: 'Suche läuft',
        load_p: 'Warten Sie kurz.',
        init_h1: 'BWINF Aufgabe 1',
        init_p: 'Anwendung zur automatisierten Lösungssuche für Kreuzwortkreuze.',
        init_h2: 'Editor',
        world_list: 'Verwendete Wortliste: ',
        init_files: 'Datei hochladen',
        init_btn: 'Lösungen suchen',
        out_h1: 'Suchergebnis',
        out_h2: 'Eingabe',
        out_h2_2: 'Lösungen',
        out_found_solutions: ' Lösungen gefunden',
        out_further_solutions: 'WEITERE LÖSUNGEN',
        out_more: 'Mehr laden',
    },
    english: {
        title: 'BWINF Task 1',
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
        load_h1: 'Search in progress',
        load_p: 'Please wait a moment.',
        init_h1: 'BWINF Task 1',
        init_p: 'Application for automated solution-finding for special crossword puzzles.',
        init_h2: 'Editor',
        world_list: 'Used word list: ',
        init_files: 'Upload file',
        init_btn: 'Search solutions',
        out_h1: 'Search result',
        out_h2: 'Input',
        out_h2_2: 'Solutions',
        out_found_solutions: ' found solutions',
        out_further_solutions: 'FURTHER SOLUTIONS',
        out_more: 'Show more',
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

let fieldInput = [];
let lastSet = 0;
let setSolutions = [];
let wordlistName = "Standard";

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

async function runSearch() {
    fieldInput = [];
    // Extract input
    for (let i = 1; i < 13; i++) {
        fieldInput.push(document.getElementById(`f1-${i}`).value);
    };
    buildSceneLoad();
    await holdOnForAMoment(); // Ensures loading screen can show up, only works on some browsers
    buildSceneSearch();
    generateSolutions();
    document.getElementById('numberOfSolutions').innerText = new Intl.NumberFormat('de-DE').format(setSolutions.length);
    const newSet = fetchSet(1);
    if (newSet === "last") {
        document.getElementById('sets').innerHTML = `
<p>Keine möglichen Lösungen gefunden.</p>
`;
        lastSet = "last";
        return;
    };
    for (let i = 1; i < 13; i++) {
        document.getElementById(`s1-${i}`).value = newSet[i - 1];
    };
    lastSet = 1;
    buildNextSet();
    buildNextSet();
};

const holdOnForAMoment = () => new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));

function buildNextSet() {
    if (lastSet === "last") {
        return;
    };
    lastSet++;
    const newSet = fetchSet(lastSet);
    if (newSet === "last") {
        lastSet = "last";
        document.getElementById('sets').insertAdjacentHTML('beforeend', `
<p>Keine weiteren Lösungen gefunden.</p>
`);
        return;
    };
    document.getElementById('sets').insertAdjacentHTML('beforeend', `
<div id="s${lastSet}" class="field">
    <div id="s${lastSet}-row1" class="row">
        <input id="s${lastSet}-1" class="letter" type="text" disabled>
        <input id="s${lastSet}-2" class="letter" type="text" disabled>
    </div>
    <div id="s${lastSet}-row2" class="row">
        <input id="s${lastSet}-3" class="letter" type="text" disabled>
        <input id="s${lastSet}-4" class="letter letter-center-set" type="text" disabled>
        <input id="s${lastSet}-5" class="letter letter-center-set" type="text" disabled>
        <input id="s${lastSet}-6" class="letter" type="text" disabled>
    </div>
    <div id="s${lastSet}-row3">
        <input id="s${lastSet}-7" class="letter" type="text" disabled>
        <input id="s${lastSet}-8" class="letter letter-center-set" type="text" disabled>
        <input id="s${lastSet}-9" class="letter letter-center-set" type="text" disabled>
        <input id="s${lastSet}-10" class="letter" type="text" disabled>
    </div>
    <div id="s${lastSet}-row4">
        <input id="s${lastSet}-11" class="letter" type="text" disabled>
        <input id="s${lastSet}-12" class="letter" type="text" disabled>
    </div>
</div>
`);
    for (let i = 1; i < 13; i++) {
        document.getElementById(`s${lastSet}-${i}`).value = newSet[i - 1];
    };
};

function fetchSet(seed) {
    // Return solution
    if (seed - 1 < setSolutions.length) {
        return setSolutions[seed - 1];
    } else {
        return 'last';
    }
};

//Actual algorithm -> Generates all solutions at once
function generateSolutions() {
    setSolutions = [];

    // Filter wordDB list according to criteria
    const validWords = wordDB
        .map(w => w.trim().toUpperCase())
        .filter(w => w.length === 4);

    const wordSet = new Set(validWords);

    // Checks if a word matches to the outer boxes
    function matchesOuter(word, idx0, idx3) {
        const in0 = fieldInput[idx0];
        const in3 = fieldInput[idx3];
        if (in0 && !wordSet.has(in0 + word.slice(1))) return false;
        if (in3 && !wordSet.has(word.slice(0, 3) + in3)) return false;
        return true;
    }

    // Pre-filter candidates for each word
    const w1Candidates = validWords.filter(w => matchesOuter(w, 0, 10)); // Vertical left
    const w2Candidates = validWords.filter(w => matchesOuter(w, 1, 11)); // Vertical right
    const w3Candidates = validWords.filter(w => matchesOuter(w, 2, 5));  // Horizontal top
    const w4Candidates = validWords.filter(w => matchesOuter(w, 6, 9));  // Horizontal bottom

    // Check the four inner boxes (3, 4, 7, 8)
    function checkIntersection(charVert, charHoriz, inputIndex) {
        const given = fieldInput[inputIndex];
        if (!given) {
            return charVert === charHoriz;
        }
        return charVert === given || charHoriz === given;
    }

    // Returns only added character if field already contains pre-existing value in input (or shared character if both are same)
    function getAddedChar(cV, cH, inputIndex) {
        const given = fieldInput[inputIndex];
        if (!given || cV === cH) return cV;
        return cV === given ? cH : cV;
    }

    // 2. Backtracking search via 4 words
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

function buildSceneLoad() {
    contentRoot.innerHTML = scLoad;
    updateLanguage();
};

//Build scene "search"
function buildSceneSearch() {
    contentRoot.innerHTML = scSearch;
    updateLanguage();
    //Add data
    for (let i = 1; i < 13; i++) {
        document.getElementById(`f1-${i}`).value = fieldInput[i - 1];
    };

    //Add wordlist title
    document.getElementById("word-list-title-disabled").innerText = wordlistName;

    //Load more button
    document.getElementById("load-more").addEventListener('click', () => {
        buildNextSet();
    });
};

//Build scene "init"
function buildSceneInit() {
    contentRoot.innerHTML = scInit;
    updateLanguage();
    //Field 1 file button
    const fileBtn1 = document.getElementById("fileInput1");
    fileBtn1.addEventListener('change', function (event) {
        const file = event.target.files[0];
        if (!file) {
            return;
        }
        const reader = new FileReader();

        reader.onload = function (e) {
            let output = String(e.target.result);
            console.log(output);
            output = output.toString().replace(/[\n#\r]/g, "");
            console.log(output);
            for (let i = 1; i < 13; i++) {
                //Filter dots and display
                let val = output[i - 1];
                if (val === ".") {
                    document.getElementById(`f1-${i}`).value = "";
                } else {
                    document.getElementById(`f1-${i}`).value = val;
                }
            };
        };
        reader.readAsText(file);
    });

    const fileBtn2 = document.getElementById("fileInput2");
    fileBtn2.addEventListener('change', function (event) {
        const file = event.target.files[0];
        if (!file) {
            return;
        }
        wordlistName = file.name;
        document.getElementById("word-list-title").innerText = wordlistName;
        const reader = new FileReader();
        reader.onload = function (e) {
            let output = String(e.target.result);
            wordDB = output.split(/\r?\n/).filter(Boolean);
        };
        reader.readAsText(file);
    });

    //Capital letters & no space
    document.querySelectorAll(".letter").forEach(item => {
        item.addEventListener('input', (e) => {
            e.target.value = e.target.value.toUpperCase();
            if (e.target.value === " ") {
                e.target.value = "";
            };
            if (e.target.value === ".") {
                e.target.value = "";
            };
        });
    });

    //Search button
    document.getElementById("run-search").addEventListener('click', () => {
        runSearch();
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

// Update UI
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
    <h1 data-i18n="load_h1">Suche läuft</h1>
    <p data-i18n="load_p" class="secondary">Warten Sie kurz.</p>
</div>
`;

const scSearch = `
<!-- Scene search -->
<div class="island">
    <h1 data-i18n="out_h1">Suchergebnis</h1>
    <h2 data-i18n="out_h2">Eingabe</h2>
    <p class="secondary"><span data-i18n="world_list">Verwendete Wortliste: </span><span id="word-list-title-disabled">Standard</span></p>
    <div id="field1" class="field">
        <div id="f1-row1" class="row">
            <input id="f1-1" class="letter" type="text" disabled>
            <input id="f1-2" class="letter" type="text" disabled>
        </div>
        <div id="f1-row2" class="row">
            <input id="f1-3" class="letter" type="text" disabled>
            <input id="f1-4" class="letter letter-center" type="text" disabled>
            <input id="f1-5" class="letter letter-center" type="text" disabled>
            <input id="f1-6" class="letter" type="text" disabled>
        </div>
        <div id="f1-row3">
            <input id="f1-7" class="letter" type="text" disabled>
            <input id="f1-8" class="letter letter-center" type="text" disabled>
            <input id="f1-9" class="letter letter-center" type="text" disabled>
            <input id="f1-10" class="letter" type="text" disabled>
        </div>
        <div id="f1-row4">
            <input id="f1-11" class="letter" type="text" disabled>
            <input id="f1-12" class="letter" type="text" disabled>
        </div>
    </div>
    <h2 data-i18n="out_h2_2">Lösungen</h2>
    <div id="sets" style="display: contents">
        <p class="secondary"><span id="numberOfSolutions"></span><span data-i18n="out_found_solutions"> Lösungen gefunden</span></p>
        <div id="s1" class="field">
            <div id="s1-row1" class="row">
                <input id="s1-1" class="letter" type="text" disabled>
                <input id="s1-2" class="letter" type="text" disabled>
            </div>
            <div id="s1-row2" class="row">
                <input id="s1-3" class="letter" type="text" disabled>
                <input id="s1-4" class="letter letter-center-set" type="text" disabled>
                <input id="s1-5" class="letter letter-center-set" type="text" disabled>
                <input id="s1-6" class="letter" type="text" disabled>
            </div>
            <div id="s1-row3">
                <input id="s1-7" class="letter" type="text" disabled>
                <input id="s1-8" class="letter letter-center-set" type="text" disabled>
                <input id="s1-9" class="letter letter-center-set" type="text" disabled>
                <input id="s1-10" class="letter" type="text" disabled>
            </div>
            <div id="s1-row4">
                <input id="s1-11" class="letter" type="text" disabled>
                <input id="s1-12" class="letter" type="text" disabled>
            </div>
        </div>
        <div class="div-line">
            <span data-i18n="out_further_solutions">WEITERE LÖSUNGEN</span>
        </div>
    </div>
    <div class="action-div">
        <button data-i18n="out_more" id="load-more" class="button-secondary">Mehr laden</button>
        <button data-i18n="back" class="button-primary" onclick="window.location.reload();">Zurück</button>
    </div>
</div>
`;

const scInit = `
<!-- Scene init -->
<div class="island">
    <h1 data-i18n="init_h1">BWINF Aufgabe 1</h1>
    <p data-i18n="init_p" class="secondary">Anwendung zur automatisierten Lösungssuche für Kreuzwortkreuze.</p>
    <h2 data-i18n="init_h2">Editor</h2>
    <p><span data-i18n="world_list">Verwendete Wortliste: </span><label for="fileInput2"><input type="file" id="fileInput2" accept=".txt"><span
                id="word-list-title">Standard</span></label></p>
    <div id="field1" class="field">
        <div id="f1-row1" class="row">
            <input id="f1-1" class="letter" type="text" maxlength="1">
            <input id="f1-2" class="letter" type="text" maxlength="1">
        </div>
        <div id="f1-row2" class="row">
            <input id="f1-3" class="letter" type="text" maxlength="1">
            <input id="f1-4" class="letter letter-center" type="text" maxlength="1">
            <input id="f1-5" class="letter letter-center" type="text" maxlength="1">
            <input id="f1-6" class="letter" type="text" maxlength="1">
        </div>
        <div id="f1-row3">
            <input id="f1-7" class="letter" type="text" maxlength="1">
            <input id="f1-8" class="letter letter-center" type="text" maxlength="1">
            <input id="f1-9" class="letter letter-center" type="text" maxlength="1">
            <input id="f1-10" class="letter" type="text" maxlength="1">
        </div>
        <div id="f1-row4">
            <input id="f1-11" class="letter" type="text" maxlength="1">
            <input id="f1-12" class="letter" type="text" maxlength="1">
        </div>
    </div>
    <div class="action-div">
        <label for="fileInput1">
            <input type="file" id="fileInput1" accept=".txt">
            <span data-i18n="init_files" class="button-secondary">Datei hochladen</span>
        </label>
        <button data-i18n="init_btn" id="run-search" class="button-primary">Lösungen suchen</button>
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

// Default list already built-in
let wordDB = [
    "ABER",
    "ADER",
    "ADEL",
    "AFFE",
    "AGAR",
    "AGIL",
    "AIDS",
    "AKKU",
    "AKNE",
    "AKTE",
    "AKUT",
    "ALGE",
    "ALOE",
    "ALSO",
    "AMEN",
    "AMME",
    "AMOR",
    "ANIS",
    "ANNO",
    "ANUS",
    "APEX",
    "ARAK",
    "ARID",
    "ARIE",
    "ARZT",
    "ASYL",
    "ATEM",
    "ATOM",
    "AUCH",
    "AUGE",
    "AULA",
    "AURA",
    "AUTO",
    "BABY",
    "BACH",
    "BALD",
    "BALG",
    "BALL",
    "BALZ",
    "BAND",
    "BANK",
    "BANN",
    "BART",
    "BASE",
    "BASS",
    "BAST",
    "BAUM",
    "BEAT",
    "BEET",
    "BEIL",
    "BEIN",
    "BETA",
    "BETT",
    "BIER",
    "BIKE",
    "BILD",
    "BIMS",
    "BISS",
    "BLAU",
    "BLEI",
    "BLOG",
    "BLÖD",
    "BLUT",
    "BOAH",
    "BOCK",
    "BOJE",
    "BONG",
    "BOOM",
    "BOOT",
    "BORD",
    "BOSS",
    "BOTE",
    "BÖSE",
    "BREI",
    "BROM",
    "BROT",
    "BRUT",
    "BUBE",
    "BUCH",
    "BUDE",
    "BUFF",
    "BUND",
    "BUNT",
    "BURG",
    "BÜRO",
    "BYTE",
    "CALL",
    "CAMP",
    "CAPE",
    "CASH",
    "CAST",
    "CENT",
    "CHAT",
    "CHEF",
    "CHIC",
    "CHIP",
    "CHOR",
    "CIAO",
    "CITY",
    "CLAN",
    "CLIP",
    "CLUB",
    "COCO",
    "CODE",
    "COLA",
    "COOL",
    "CORD",
    "CREW",
    "CRUX",
    "CYAN",
    "DACH",
    "DAME",
    "DAMM",
    "DANK",
    "DANN",
    "DARM",
    "DART",
    "DATE",
    "DEAL",
    "DECK",
    "DEMO",
    "DEPP",
    "DERB",
    "DEUT",
    "DIÄT",
    "DICK",
    "DIEB",
    "DILL",
    "DING",
    "DINO",
    "DIVA",
    "DOCH",
    "DOCK",
    "DODO",
    "DOJO",
    "DOKU",
    "DOLL",
    "DORF",
    "DORN",
    "DORT",
    "DOSE",
    "DRAN",
    "DREH",
    "DREI",
    "DRIN",
    "DRUM",
    "DUAL",
    "DUFT",
    "DUMM",
    "DUNG",
    "DUTT",
    "DÜNE",
    "DÜNN",
    "DÜRR",
    "DÜSE",
    "EBBE",
    "EBEN",
    "EBER",
    "ECHO",
    "ECKE",
    "EDEL",
    "EDEN",
    "EFEU",
    "EGAL",
    "EGEL",
    "EGGE",
    "EHRE",
    "EHER",
    "EIBE",
    "EILE",
    "EINS",
    "EKEL",
    "ELCH",
    "ELFE",
    "ENTE",
    "ERBE",
    "ERDE",
    "ERLE",
    "ESEL",
    "ESSE",
    "ETUI",
    "EURO",
    "EULE",
    "EWIG",
    "EPOS",
    "EPIK",
    "ERGO",
    "ESPE",
    "ERZE",
    "ENGE",
    "EXIL",
    "EXOT",
    "EXPO",
    "GLAS",
    "GLUT",
    "GOLD",
    "GOLF",
    "GONG",
    "GORE",
    "GOTT",
    "GROB",
    "GROG",
    "GRAS",
    "GRAT",
    "GRAU",
    "GRAL",
    "GRIP",
    "GRIT",
    "GRÜN",
    "GURU",
    "GUSS",
    "GURT",
    "GÜTE",
    "GRAB",
    "GRAD",
    "GRAF",
    "GRAM",
    "HAAR",
    "HAHN",
    "HALS",
    "HAND",
    "HANG",
    "HANF",
    "HASE",
    "HASS",
    "HAST",
    "HAUT",
    "HAXE",
    "HEER",
    "HEFE",
    "HEFT",
    "HEIL",
    "HEIM",
    "HEIN",
    "HELD",
    "HELL",
    "HELM",
    "HEMD",
    "HERR",
    "HERZ",
    "HIEB",
    "HIRN",
    "HOCH",
    "HOFE",
    "HOHN",
    "HOSE",
    "HUHN",
    "HUPE",
    "HUFE",
    "HULK",
    "HUND",
    "IGEL",
    "ISST",
    "ITEM",
    "JAGD",
    "JAGT",
    "JAHR",
    "JAVA",
    "JAZZ",
    "JEEP",
    "JIVE",
    "JOCH",
    "JUDO",
    "JUTE",
    "KAFF",
    "KAHL",
    "KAHN",
    "KAKI",
    "KALB",
    "KALK",
    "KALT",
    "KAMM",
    "KANU",
    "KARO",
    "KEKS",
    "KERL",
    "KERN",
    "KIEL",
    "KIES",
    "KILO",
    "KINO",
    "KITT",
    "KOHL",
    "KOJE",
    "KOMA",
    "KORN",
    "KORB",
    "KORK",
    "KOST",
    "KUBA",
    "KUFE",
    "KULI",
    "KULT",
    "KURS",
    "KUSS",
    "LAAB",
    "LADE",
    "LADY",
    "LAGE",
    "LAMA",
    "LAMM",
    "LAND",
    "LANG",
    "LAVA",
    "LEHM",
    "LEIM",
    "LENZ",
    "LEID",
    "LEER",
    "LIEB",
    "LIED",
    "LILA",
    "LIMO",
    "LUST",
    "LUFT",
    "LUMP",
    "LIFT",
    "LIKE",
    "LINK",
    "LIVE",
    "LOFT",
    "LOGO",
    "LOHE",
    "LOHN",
    "LOOK",
    "LOOP",
    "LOOT",
    "LORD",
    "LORE",
    "LOSE",
    "LOST",
    "LÖWE",
    "LUKE",
    "LUPE",
    "LÜGE",
    "MAAT",
    "MADE",
    "MAHL",
    "MAIL",
    "MAIS",
    "MALZ",
    "MAMA",
    "MAMI",
    "MANN",
    "MARK",
    "MARS",
    "MAST",
    "MATE",
    "MAUS",
    "MAUT",
    "MAYO",
    "MEER",
    "MEHL",
    "MEHR",
    "MEME",
    "MEMO",
    "META",
    "METT",
    "MIAU",
    "MICH",
    "MILD",
    "MIME",
    "MINE",
    "MINI",
    "MISO",
    "MIST",
    "MOFA",
    "MOHN",
    "MOND",
    "MOOR",
    "MOOS",
    "MOPS",
    "MORD",
    "MOST",
    "MUFF",
    "MULI",
    "MULL",
    "MUMM",
    "MUND",
    "MUSE",
    "MUSS",
    "MUTE",
    "MÜDE",
    "MÜLL",
    "NACH",
    "NAHE",
    "NAIV",
    "NAME",
    "NANO",
    "NANU",
    "NAPF",
    "NARR",
    "NASE",
    "NASS",
    "NATO",
    "NAVI",
    "NÄHE",
    "NEID",
    "NEIN",
    "NERD",
    "NERV",
    "NEST",
    "NETT",
    "NETZ",
    "NEUN",
    "NEWS",
    "NICE",
    "NORD",
    "NORM",
    "NOTE",
    "NUSS",
    "OASE",
    "OBEN",
    "OBER",
    "OBST",
    "OFEN",
    "OGER",
    "OHNE",
    "OKAY",
    "OMEN",
    "ONYX",
    "OPAL",
    "OPER",
    "ORCA",
    "OUZO",
    "OVAL",
    "OVAR",
    "OZON",
    "ÖDEM",
    "PAAR",
    "PAKT",
    "PAPA",
    "PARK",
    "PASS",
    "PATE",
    "PEAK",
    "PEIN",
    "PEST",
    "PICO",
    "PIKE",
    "PILS",
    "PILZ",
    "PINT",
    "PIPI",
    "PISA",
    "POLO",
    "POOL",
    "PORE",
    "POST",
    "PRIM",
    "PULS",
    "PULT",
    "PUMA",
    "PUNK",
    "PUTE",
    "PUTZ",
    "QUAD",
    "QUAL",
    "QUIZ",
    "RABE",
    "RAPS",
    "RAST",
    "RAUM",
    "RANG",
    "RAND",
    "RAUS",
    "RATE",
    "RAUB",
    "RAVE",
    "REAL",
    "REBE",
    "RECK",
    "REDE",
    "REIF",
    "REIM",
    "REIN",
    "REIS",
    "REIZ",
    "REST",
    "REUE",
    "RIFF",
    "RIND",
    "RING",
    "RISS",
    "RITT",
    "ROBE",
    "ROCK",
    "ROHR",
    "ROSE",
    "ROST",
    "ROTZ",
    "RUCK",
    "RUHE",
    "RUHM",
    "RUHR",
    "RUIN",
    "RUND",
    "RUNE",
    "RUTE",
    "RÜBE",
    "RÜDE",
    "RÜGE",
    "SAAL",
    "SAAT",
    "SACK",
    "SAFE",
    "SAFT",
    "SAGA",
    "SAGE",
    "SAKE",
    "SALZ",
    "SAMT",
    "SAND",
    "SANG",
    "SARG",
    "SATT",
    "SATZ",
    "SCAN",
    "SEIL",
    "SEIN",
    "SEIT",
    "SEKT",
    "SHOP",
    "SHOW",
    "SIEB",
    "SIEG",
    "SILO",
    "SINK",
    "SINN",
    "SITZ",
    "SKAT",
    "SLUM",
    "SMOG",
    "SNOB",
    "SOFA",
    "SOHN",
    "SOJA",
    "SOLE",
    "SOLL",
    "SOLO",
    "SOMA",
    "SONG",
    "SPAN",
    "SPAT",
    "SPUR",
    "SPUK",
    "STAB",
    "STAR",
    "STAU",
    "STIL",
    "STÖR",
    "STUR",
    "SUGO",
    "SYLT",
    "SWAG",
    "TAKT",
    "TANK",
    "TANZ",
    "TAPE",
    "TARO",
    "TAUB",
    "TAXI",
    "TEAM",
    "TEER",
    "TEIG",
    "TEIL",
    "TERM",
    "TEST",
    "THAI",
    "TIDE",
    "TIEF",
    "TIER",
    "TIPI",
    "TIPP",
    "TOGA",
    "TOFU",
    "TOLL",
    "TOOL",
    "TOPF",
    "TORA",
    "TORF",
    "TOUR",
    "TRAB",
    "TRAM",
    "TRIO",
    "TRIP",
    "TROG",
    "TRÜB",
    "TUBA",
    "TUBE",
    "TUCH",
    "TUFF",
    "TURM",
    "TÜLL",
    "TÜTE",
    "TYPE",
    "UFER",
    "ULME",
    "URAL",
    "URAN",
    "URNE",
    "USER",
    "USUS",
    "VASE",
    "VITA",
    "VETO",
    "VIEH",
    "VIER",
    "VIEL",
    "VISA",
    "VIZE",
    "VLOG",
    "VOLL",
    "VOLT",
    "VORN",
    "WABE",
    "WACH",
    "WADE",
    "WAHL",
    "WAHN",
    "WALD",
    "WALL",
    "WAMS",
    "WAND",
    "WARE",
    "WARM",
    "WATT",
    "WEHR",
    "WEIB",
    "WEIL",
    "WEIN",
    "WEIT",
    "WELT",
    "WERK",
    "WERT",
    "WEST",
    "WIFI",
    "WILD",
    "WIND",
    "WIRT",
    "WITZ",
    "WOGE",
    "WOHL",
    "WOLF",
    "WORT",
    "WRAP",
    "WUMS",
    "WURF",
    "WURM",
    "WUST",
    "WUTZ"
];