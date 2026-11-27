# Documentation: Task 1
Team Name: "Silas"

Team ID: `00561`

Participation ID: `84369`

Authored by: "Silas Möhler"
## Table of Contents
1. Solution Idea
2. Implementation
3. Tools
4. Examples
5. Source Code
## Solution Idea
### Interpretation of the Task
The goal is to build a user interface that accepts a grid (2 + 4 + 4 + 2) with one or no characters per cell as input, and subsequently outputs a new grid where every cell is filled with a character. Four-letter horizontal words (from left to right) and four-letter vertical words (from top to bottom) from a selected word list must be identifiable within the grid. The characters provided by the input are supplemented by the output (at the exact same grid positions) and must then appear either horizontally or vertically in a word. Duplicate input characters must also be firmly included in a word. Identical characters may also be positioned as duplicate characters on a shared grid position. On request, the user interface should be able to gradually output all possible solutions.
### Approach
The list of allowed words is stored as a [JS Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) and made replaceable via the user interface (as well as stored in a [JS Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) for fast existence checks). The input grid is also stored in a JS Array (`fieldInput`).

In the first step (pre-filtering), for each of the four word tracks (`w1` to `w4`), all words from the word list that are compatible with the outer border cells are filtered out (`matchesOuter`). If an outer border cell is already occupied by a letter in the input, it is checked whether the respective candidate word remains a valid word in the word list when its first or last letter is replaced by the given letter. *In some cases, it would therefore be possible for multiple words to exist in a single word track.*

In the second step, a four-level backtracking search over the pre-filtered candidates checks the four inner intersection cells (`checkIntersection`): If an inner cell is empty in the input, the horizontal and vertical words must have the same letter there. If a letter is already given, at least one of the two intersecting words must use this given letter, while the letter of the other word is entered into the solution grid as the added character via `getAddedChar`.
## Implementation
Task 1 was implemented as a web application using pure HTML, CSS, and JavaScript without any additional libraries or frameworks. Input is provided via the graphical user interface in the browser. A `.txt` file can be uploaded, or the graphical editor can be used for input. When uploading, the first 12 characters of the `.txt` file are inserted into the editor, ignoring `#` characters and line breaks, and converting `.` characters into empty fields. The example `.txt` files from BWINF are compatible. The provided BWINF word list is hardcoded into the script as an array and can be replaced via a `.txt` file. A line break is treated as the separator for the individual words. Words that are not exactly four characters long are ignored by the search algorithm. Output is also displayed via the browser's graphical user interface. The following is output:
* Name of the word list used
* Input grid
* Number of solutions found
* First three solutions found (or all solutions if fewer than four were found)
* Option to load more solutions

Duplicate letters at the same grid position are not listed again in the solution grid (like the blue characters in the given example) and must be read from the re-displayed input content. During the search process, the interface may briefly "freeze" before the output appears.
## Tools
The following tools were used for development:
* VS Code
* Live Server Plug-In
* Markdown PDF Plug-In
* Figma

VS Code enables rapid production of code in JavaScript, HTML, CSS, and Markdown. It also provides easy access to Git and GitHub, as well as the integration of extensions (e.g., the Live Server Plug-In).

The Live Server Plug-In (`ritwickdey.liveserver`) accelerates the development process of websites and web apps. Code is updated live in the browser upon changes and served by the plug-in as localhost.

Using the Markdown PDF Plug-In (`yzane.Markdown-pdf`), Markdown files can be converted locally into PDF files with a single click in VS Code.

Figma simplifies the design process for interfaces and ideas. For Task 1, for example, different versions of the interface were tested with various fonts and icon libraries.

The following third-party components are used for deployment:
* HTML, CSS
* JavaScript
* Inter (Font, OFL License)
* Each without extensions or frameworks

Note: The application's favicons are served via my private media server for better compatibility. They are also accessible locally under `../assets/icons`. `Inter` (font) is embedded locally (`../assets/Inter`). If the font does not load, it can also be installed locally via the TTF file or Google Fonts.
## Examples
The application attempts to sort the solutions from easiest to hardest to compute. The provided examples led to the following first solutions:
* **kreuz0a.txt** -> `#AB# ABYL CEST #RE#`
* **kreuz0b.txt** -> `#AB# ABFE JEVA #RY#`
* **kreuz01.txt** -> `#AB# ABDS BOJE #RE#`
* **kreuz02.txt** -> No solution found
* **kreuz03.txt** -> `#AP# ALOE ISST #OT#`
* **kreuz04.txt** -> `#AA# ABEX SEAN #RR#`
* **kreuz05.txt** -> `#MV# BALG GROB #SG#`
* **kreuz06.txt** -> No solution found
## Source Code
The entire source code is over 1,200 lines long and is therefore not listed in full.

Here is the actual search algorithm:
```javascript
function generateSolutions() {
    setSolutions = []; // Already declared previously for global access

    // Filter wordDB based on criteria
    const validWords = wordDB
        .map(w => w.trim().toUpperCase())
        .filter(w => w.length === 4);

    const wordSet = new Set(validWords);

    // Checks the outer cells (border cells)
    function matchesOuter(word, idx0, idx3) {
        const in0 = fieldInput[idx0];
        const in3 = fieldInput[idx3];
        if (in0 && !wordSet.has(in0 + word.slice(1))) return false;
        if (in3 && !wordSet.has(word.slice(0, 3) + in3)) return false;
        return true;
    }

    // Pre-filters possible candidates
    const w1Candidates = validWords.filter(w => matchesOuter(w, 0, 10)); // Vertical left
    const w2Candidates = validWords.filter(w => matchesOuter(w, 1, 11)); // Vertical right
    const w3Candidates = validWords.filter(w => matchesOuter(w, 2, 5));  // Horizontal top
    const w4Candidates = validWords.filter(w => matchesOuter(w, 6, 9));  // Horizontal bottom

    // Checks the inner cells
    function checkIntersection(charVert, charHoriz, inputIndex) {
        const given = fieldInput[inputIndex];
        if (!given) {
            return charVert === charHoriz;
        }
        return charVert === given || charHoriz === given;
    }

    // Returns the added character (or the shared one if the characters at the grid position are identical in input and output)
    function getAddedChar(cV, cH, inputIndex) {
        const given = fieldInput[inputIndex];
        if (!given || cV === cH) return cV;
        return cV === given ? cH : cV;
    }

    // 2. Backtracking search over four words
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

### Structure
The code can be opened as a web application via the [`./src/index.html`](./src/index.html) file in this directory. The separate JavaScript code for the application logic and the algorithm can be found at [`./src/script.js`](./src/script.js).

The entire application is also accessible online at [**bwinf.silasmoehler.me/2026-27-r1/aufgabe-1**](https://bwinf.silasmoehler.me/2026-27-r1/aufgabe-1). *(Publication will take place after the submission deadline)*