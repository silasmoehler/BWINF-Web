# Documentation: Task 3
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
The goal is to build an application capable of analyzing game shows featuring one participant (or team), rounds, points, and the possibility of winning. The following is provided as input:
* Number of game rounds played
* Number of points required to win
* Number of collectible points for each respective round

Based on this, the application outputs the following data:
* Are game progressions possible in which a round is superfluous? (Boolean)
* Game progression and irrelevant round for a game progression containing a round superfluous to the outcome (if any exist)
* Are there rounds that are superfluous to the outcome and present in all possible game progressions? (Boolean)
* List of all rounds that are superfluous in every possible game progression (if any exist)

In each round, one can either earn the full point value or not earn it at all. There are no partial points. If the game can no longer be won or has already been won, the game is over.
### Approach
To avoid exponential runtime, the algorithm uses **Dynamic Programming** over the possible scores $0 \le s < W$ (where $s$ is the current score and $W$ is the winning score) in three steps:
1. Calculate remaining points (suffix sums)
First, for each round, it is determined what maximum number of points can still be achieved starting from that round. If $W \le 0$ or even all points combined are not enough to reach $W$, the algorithm aborts immediately.

2. Forward DP (Reachable open states)
Starting from 0 points before round 1, the algorithm determines which scores $s < W$ are reachable before each round $i$ as long as the game is still open (i.e., $s + \text{remainingPoints} \ge W$). For each state, it additionally stores which decision (win or loss) led to it so that an example game progression can be output later.

3. Backward DP (Relevance check)
Next, the rounds are traversed backward from the last to the first. An array records which point sums can be combined from the subsequent rounds. A prefix sum is built over this array to perform range queries in constant time.

For each reachable open state $(i, s)$, $\text{needed} = W - s$ points are still required. Round $i$ is relevant if and only if there is a reachable remaining sum from later rounds within the critical interval $[\max(0, \text{needed} - p_i), \text{needed} - 1]$.

If no reachable remaining sum lies within this interval, the round is irrelevant in this state. Upon the first such finding, the game progression up to that point is reconstructed backward and saved as an example. If a round is irrelevant in all open states, it is recorded as "always irrelevant." Before moving to the previous round, $p_i$ is added to the reachable remaining sums following the principle of classic optimization problems. Finally, the list of irrelevant rounds is sorted in ascending order.

### Complexity
The computational and memory complexity depends directly on the number of rounds and the winning score. It arises because the algorithm iterates over and stores all possible scores up to the target once for each round. Since the prefix sums enable an immediate check without additional loops, the complexity scales evenly with these two values.
## Implementation
Task 3 was implemented as a web application using pure HTML, CSS, and JavaScript without any additional libraries or frameworks. Input is provided via the graphical user interface in the browser. A `.txt` file can be uploaded, or the graphical editor can be used for input. When uploading, the value up to the first line break is stored as a [JS Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) (integer) representing the number of rounds. The value up to the second line break is stored as a [JS Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array). The individual array elements are separated by spaces and again stored as Numbers (integers) representing the collectible points for the respective rounds. The value after the second line break is stored as a Number (integer) representing the points required to win. The stored elements are then inserted into the editor. The editor can be operated via the plus and minus buttons or by clicking on the respective number and using the keyboard. Once the analysis is complete, the output is displayed in pill form above the newly visualized input. The upper pill indicates whether a boring game progression is possible. The lower pill indicates whether there is an always irrelevant round. If the respective condition is not met, the pill is green. If the respective condition is met, the pill is red and clickable. Clicking the red game progression pill displays an interface showing an example game progression with proof. Using the buttons at the top, the intermediate scores between the individual rounds and the final result of the game progression can be viewed both with and without the superfluous round. This proves that the marked round has no influence on the final outcome. Clicking the red round pill outputs a list of all always irrelevant rounds.
## Tools
The following tools were used for development:
* VS Code
* Live Server Plug-In
* Markdown PDF Plug-In
* Figma

VS Code enables rapid production of code in JavaScript, HTML, CSS, and Markdown. It also provides easy access to Git and GitHub, as well as the integration of extensions (e.g., the Live Server Plug-In).

The Live Server Plug-In (`ritwickdey.liveserver`) accelerates the development process of websites and web apps. Code is updated live in the browser upon changes and served by the plug-in as localhost.

Using the Markdown PDF Plug-In (`yzane.Markdown-pdf`), Markdown files can be converted locally into PDF files with a single click in VS Code.

Figma simplifies the design process for interfaces and ideas. For Task 3, for example, different versions of the interface were tested with various fonts and icon libraries.

The following third-party components are used for deployment:
* HTML, CSS
* JavaScript
* Inter (Font, OFL License)
* Google Material Symbols (used graphics embedded in the HTML code as SVG tags, License: Apache 2.0)
* Each without extensions or frameworks

Note: The application's favicons are served via my private media server for better compatibility. They are also accessible locally under `../assets/icons`. `Inter` (font) is embedded locally (`../assets/Inter`). If the font does not load, it can also be installed locally via the TTF file or Google Fonts.
## Examples
The provided examples lead to the following outputs:
* **punkte00.txt** -> Boring game progression: Yes [Round won; irrelevant round; round won]; Always irrelevant round: No;
* **punkte01.txt** -> Boring game progression: Yes [Round lost; round lost; round lost; round won; irrelevant round; round won]; Always irrelevant round: No;
* **punkte02.txt** -> Boring game progression: Yes [Round lost; round won; irrelevant round; round won]; Always irrelevant round: Yes [Round 3];
* **punkte03.txt** -> Boring game progression: No; Always irrelevant round: No;
* **punkte04.txt** -> Boring game progression: No; Always irrelevant round: No;
* **punkte05.txt** -> Boring game progression: Yes [Round won; round won; round won; round won; round lost; round lost; round lost; round lost; round lost; round lost; round lost; round won; round won; irrelevant round; round won;]; Always irrelevant round: No;
* **punkte06.txt** -> Boring game progression: No; Always irrelevant round: No;

## Source Code
The entire source code is (in this task as well) over 1,200 lines long and is therefore not listed in full.

Here is the actual analysis algorithm:

```javascript
function generateSolutions() {
    outputPlay = [];
    outputRound = [];

    // Initialization
    const n = inputRoundPoints.length;
    const W = inputWinPoints;

    // Suffix sums for the maximum remaining points
    const maxRemaining = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        maxRemaining[i] = maxRemaining[i + 1] + inputRoundPoints[i];
    };

    // Early exit if the game is already decided before round 1
    if (W <= 0 || maxRemaining[0] < W) {
        return;
    };

    // Forward DP: reachable open game scenarios and path tracking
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

            // Transition: round lost
            if (!reachable[i + 1][s]) {
                reachable[i + 1][s] = true;
                parent[i + 1][s] = { prevScore: s, won: false };
            };

            // Transition: round won (if the game remains open)
            if (s + p < W && !reachable[i + 1][s + p]) {
                reachable[i + 1][s + p] = true;
                parent[i + 1][s + p] = { prevScore: s, won: true };
            };
        };
    };

    // Backward DP: achievable point totals from subsequent rounds
    const canMake = new Array(W).fill(false);
    canMake[0] = true;

    for (let i = n - 1; i >= 0; i--) {
        const p = inputRoundPoints[i];

        // Prefix sums for range queries
        const pref = new Array(W + 1).fill(0);
        for (let x = 0; x < W; x++) {
            pref[x + 1] = pref[x] + (canMake[x] ? 1 : 0);
        };

        let hasOpenState = false;
        let alwaysIrrelevant = true;

        // Evaluates the relevance of round i across all reachable open scenarios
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
                // Reconstructs example game if none has been recorded yet
                if (outputPlay.length === 0) {
                    const playHistory = [];
                    let currScore = s;
                    for (let r = i; r > 0; r--) {
                        const step = parent[r][currScore];
                        playHistory.push(step.won);
                        currScore = step.prevScore;
                    };
                    playHistory.reverse();

                    // Fill remaining rounds with "true"
                    while (playHistory.length < n) {
                        playHistory.push(true);
                    };

                    outputPlay = [i, playHistory];
                };
            } else {
                alwaysIrrelevant = false;
            };
        };

        // Record round number (1-indexed) if it is irrelevant in all open states
        if (hasOpenState && alwaysIrrelevant) {
            outputRound.push(i + 1);
        };

        // Update reachable sums with the points of the current round
        for (let x = W - 1 - p; x >= 0; x--) {
            if (canMake[x]) {
                canMake[x + p] = true;
            };
        };
    };

    // Sort output rounds in ascending order
    outputRound.reverse();
};
```

### Structure
The code can be opened as a web application via the [`./src/index.html`](./src/index.html) file in this directory. The separate JavaScript code for the application logic and the algorithm can be found at [`./src/script.js`](./src/script.js).

The entire application is also accessible online at [**bwinf.silasmoehler.me/2026-27-r1/aufgabe-3**](https://bwinf.silasmoehler.me/2026-27-r1/aufgabe-3). *(Publication will take place after the submission deadline)*