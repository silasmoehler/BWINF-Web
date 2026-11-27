// Translations
const translations = {
    german: {
        title: 'BWINF Silas Möhler',
        footer_p: 'Entwickelt mit ❤️ von Silas Möhler',
        err_h1: 'Seite nicht gefunden',
        err_p: 'Die angefragte Seite wurde nicht gefunden. Möglicherweise wurde sie verschoben oder gelöscht.',
        err_a: 'Hauptseite',
        h1: 'BWINF Übersicht',
        p: 'Ressourcen zur Teilnahme von Silas Möhler an BWINF-Wettbewerben.',
        a: 'Offizielle BWINF Webseite',
        h2: 'BWINF 2026/27 R1',
        p_2: 'Web-App zur Teilnahme von Silas Möhler an der ersten Runde des 45. bundesweiten Informatikwettbewerb (BWINF).',
        h3: 'Schnellauswahl',
        a_1: 'Aufgabe 1',
        a_3: 'Aufgabe 3',
        a_4: 'Aufgabe 4',
        a_5: 'App öffnen',
    },
    english: {
        title: 'BWINF Silas Möhler',
        footer_p: 'Developed with ❤️ by Silas Möhler',
        err_h1: 'Page not found',
        err_p: 'The requested page could not be found. It may have been moved or deleted.',
        err_a: 'Main page',
        h1: 'BWINF Overview',
        p: "Resources for Silas Möhler's participation in BWINF competitions.",
        a: 'Official BWINF Website',
        h2: 'BWINF 2026/27 R1',
        p_2: "Web app for Silas Möhler's participation in the first round of the 45th nationwide computer science competition (BWINF).",
        h3: 'Quick Links',
        a_1: 'Task 1',
        a_3: 'Task 3',
        a_4: 'Task 4',
        a_5: 'Open app',
    },
};

if (!localStorage.getItem('lang')) {
    if (navigator.languages.includes('de') || navigator.language === ('de') || navigator.languages.includes('de-DE') || navigator.language === ('de-DE')) {
        localStorage.setItem('lang', 'german');
    } else {
        localStorage.setItem('lang', 'english');
    };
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

updateLanguage();

window.addEventListener('storage', () => {
    updateLanguage();
});