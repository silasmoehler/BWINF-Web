# Documentation: Task 4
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
The task is to make the game `Pétanque` playable digitally. In this multiplayer game, the objective is to throw balls as close as possible to a target ball. The square playing field must consist of 13 x 13 cells. The number of rounds played must be customizable. Each player has one turn per round. During their turn, the player must be able to position a ball on a border cell (= a cell with at least one coordinate equal to 1 or 13) and specify a target direction. The ball then moves randomly 0 to 5 cells in that direction. Additionally, it can move 0 to 1 cell orthogonally. If there is already a ball on the landing cell, that ball also moves in the target direction. If there is another ball on that cell, it also moves in the same direction, and so on. If the target ball falls off the field, the game ends in a draw. Otherwise, the game ends as soon as all turns have been completed.
### Approach
The playing field is stored as a "square" JS Array (matrix). The players' direction selection is restricted to appropriate directions relative to the target ball's position. If a chain collision occurs, a virtual chain is formed and processed from back to front. This ensures that no ball is overwritten and thereby lost. If a ball is repositioned outside the playing field, it is deleted. If this happens to be the target ball, the game ends prematurely and is evaluated as a draw. Once the game is over, all (up to 8) cells surrounding the target ball are checked for balls, and each is credited as a point to the owning player.
## Implementation
Upon starting, the application initially displays a configuration menu. The number of players (2 - 6) and the number of rounds (1 - 20) can be configured. During the game, each player can take one turn per round. Whose turn it currently is and which round is being played are displayed below the playing field. During a turn, the player can select (click) a border position and then choose a direction in which they want to throw. After selecting these two options, the turn is confirmed and executed by clicking "Next" ("Weiter"). Now it is the next player's turn. Below the field, feedback on the last turn is displayed, and the landing cell is highlighted on the board with a red border. If the target ball leaves the playing field or all rounds have been played, the game ends. One point is awarded per ball directly adjacent (including diagonally) to the target ball.

## Tools
The following tools were used for development:
* VS Code
* Live Server Plug-In
* Markdown PDF Plug-In
* Figma

VS Code enables rapid production of code in JavaScript, HTML, CSS, and Markdown. It also provides easy access to Git and GitHub, as well as the integration of extensions (e.g., the Live Server Plug-In).

The Live Server Plug-In (`ritwickdey.liveserver`) accelerates the development process of websites and web apps. Code is updated live in the browser upon changes and served by the plug-in as localhost.

Using the Markdown PDF Plug-In (`yzane.Markdown-pdf`), Markdown files can be converted locally into PDF files with a single click in VS Code.

Figma simplifies the design process for interfaces and ideas. For Task 4, for example, different versions of the interface were tested with various fonts and icon libraries.

The following third-party components are used for deployment:
* HTML, CSS
* JavaScript
* Inter (Font, OFL License)
* Google Material Symbols (used graphics embedded in the HTML code as SVG tags, License: Apache 2.0)
* Each without extensions or frameworks

Note: The application's favicons are served via my private media server for better compatibility. They are also accessible locally under `../assets/icons`. `Inter` (font) is embedded locally (`../assets/Inter`). If the font does not load, it can also be installed locally via the TTF file or Google Fonts.
## Examples
Since no examples were provided, here are two example situations.

board = [

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][Player1Ball][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][Player1NewBall]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][Player2Ball]]

[[o][o][o][o][o][o][o][o][o][o][o][o][TargetBall]]

]

Player 1 has positioned their new ball on the cell shown above. They specify **"down"** as the target direction. The ball flies two cells downward. As a result, `Player2Ball` also moves one cell down, which in turn pushes `TargetBall` off the playing field and deletes it. The game thus ends in a draw.

board = [

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][Player2Ball][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][Player2Ball][o][o][o][o][o][o][o][o][o][o]]

[[o][Player1Ball][TargetBall][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][Player1Ball][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

[[o][o][o][o][o][o][o][o][o][o][o][o][o]]

]

Round 2/2 is over. Player 1 receives 2 points because both of their balls are directly adjacent to the target ball. Player 2 receives only one point and therefore loses.

## Source Code
The entire source code is over 750 lines long and is therefore not listed in full.

Here is the throw function for the ball:

```javascript
function executeThrow() {
    if (!selectedDir) return;
    const validDirs = getValidDirections(selectedStart.r, selectedStart.c);
    if (!validDirs.includes(selectedDir)) return;

    const { dr, dc, symbol } = DIRECTIONS[selectedDir];

    // 0 to 5 cells in target direction
    const dist = Math.floor(Math.random() * 6);

    // 0 or 1 cell orthogonal to target direction
    const orthoStep = Math.random() < 0.5 ? 0 : (Math.random() < 0.5 ? -1 : 1);
    const orthoR = dc !== 0 ? orthoStep : 0;
    const orthoC = dr !== 0 ? orthoStep : 0;

    // Landing position clamped to the boundaries of the playing field
    const landR = Math.max(0, Math.min(BOARD_SIZE - 1, selectedStart.r + dr * dist + orthoR));
    const landC = Math.max(0, Math.min(BOARD_SIZE - 1, selectedStart.c + dc * dist + orthoC));

    // Collects a contiguous chain of balls to shift in the target direction
    const chain = [];
    let cr = landR;
    let cc = landC;
    while (cr >= 0 && cr < BOARD_SIZE && cc >= 0 && cc < BOARD_SIZE && board[cr][cc] !== null) {
        chain.push({ r: cr, c: cc, item: board[cr][cc] });
        cr += dr;
        cc += dc;
    }

    // Update the board from back to front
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

    // Places the newly thrown ball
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

    // Advance turn
    currentPlayer++;
    if (currentPlayer >= inputPlayers) {
        currentPlayer = 0;
        currentRound++;
    }

    if (currentRound > inputRounds) {
        buildSceneEnd();
        return;
    }

    // Ensures that selectedStart is not on the target ball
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

### Structure
The code can be opened as a web application via the [`./src/index.html`](./src/index.html) file in this directory. The separate JavaScript code for the application logic and the algorithm can be found at [`./src/script.js`](./src/script.js).

The entire application is also accessible online at [**bwinf.silasmoehler.me/2026-27-r1/aufgabe-4**](https://bwinf.silasmoehler.me/2026-27-r1/aufgabe-4). *(Publication will take place after the submission deadline)*