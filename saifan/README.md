# Math Sprout — kids' learning games

A static, modular, kid-friendly learning site with four games. Each game is a single HTML file with its own CSS and JavaScript, so it is easy to edit without a build step or framework.

## Run locally

1. Unzip the project folder.
2. In a terminal, change into the `math-sprout` folder.
3. Start a local web server with `python -m http.server 8000`.
4. Open `http://localhost:8000` in a modern browser.

Opening `index.html` directly also works for basic gameplay, but the PWA install/offline features require **HTTPS or localhost**. To install on a phone, host the folder on an HTTPS static host, then choose **Install app** (Android/Chrome) or **Share → Add to Home Screen** (iPhone/iPad Safari). The manifest requests portrait orientation for the installed app. Browser support for forcing orientation varies, so the games also use portrait-first responsive layouts.

## Project layout

- `index.html` — homepage and modular `GAMES` catalog.
- `games/raindrops.html` — adaptive multiplication, division, addition, and subtraction rain.
- `games/chalkboard-challenge.html` — compare values, three lives, 60-second timer, +5 seconds for each correct answer.
- `games/lost-in-migration.html` — track a highlighted lead bird by swipe or arrow key; three lives, 60-second timer, +5 seconds per correct answer.
- `games/memory-matrix.html` — remember lit cells in an NxN grid; starts at 3×3, grows with success, and shortens memorization time.
- `manifest.webmanifest` — install metadata, icon references, and portrait orientation.
- `sw.js` — app-shell cache for offline play after the first successful load.
- `pwa.js` — shared install-button and service-worker registration logic.
- `assets/audio/` — original synthesized sound effects.
- `assets/icons/` — PWA launcher icons.
- `assets/images/` — game card hero images and transparent card crops from the supplied references.

## Game details

### Raindrops

- Choose multiplication/division tables, multiplication only, division only, or mixed mode.
- Multiplication and exact division use tables from 0–10. The available table range increases with score.
- Addition and subtraction gradually grow to larger numbers as the difficulty level increases.
- Only blue drops are normal targets. Falling speed and frequency adapt to score. When a blue drop touches the waterline, one life is lost, all targets clear, and rain pauses briefly.
- Rare circular sun bonuses can appear as rain pressure builds. Solving the sun dries up the whole field for a short breather and gives bonus points.
- Use the on-screen keypad or keyboard digits, Enter, and Backspace.
- Three lives per run.

### Chalkboard Challenge

- Tap the top or bottom value directly, or tap = when the values are equal. Wrong choices briefly highlight the correct answer.
- Starts with small numbers and gradually introduces addition, subtraction, multiplication, exact division, and two-step expressions.
- Starts with 60 seconds; every correct answer adds 5 seconds. Three lives.
- Keyboard shortcuts: left arrow, down arrow for equal, right arrow.

### Lost in Migration

- Follow the independent central bird in a five-bird horizontal/vertical line or a V formation rotated in 90-degree steps; the four surrounding birds all point in the same decoy direction.
- Swipe on the flock or press a keyboard arrow key.
- Starts with 60 seconds; every correct direction adds 5 seconds. Three lives.

### Memory Matrix

- Starts at 3×3 with a 2.5-second pattern display; there is no answer timer.
- A wrong tap ends that board, costs one life, shrinks the grid by one (minimum 3×3), and increases the next show time.
- Four consecutive successful boards grow the grid; every three successful boards gradually shorten the show time. A mistake shrinks the grid one step and adds 450ms to the next display time.

## Easy extension points

- To add a new game, create a standalone HTML file under `games/` and add its metadata to the `GAMES` array in `index.html`.
- Keep CSS and JavaScript inside that game file if you want the game to stay easy to copy and modify.
- Each game has an `onRunFinished(summary)` no-op hook for a future score service, profiles, or daily challenges. No score history or daily challenge system is connected today.
- Add new static resources to `APP_SHELL` in `sw.js` so they are available offline after installation/first load. Bump `CACHE_NAME` in `sw.js` when shipping a new version so installed copies refresh their cache. This update bumps the cache to v3; the service worker activates promptly and refreshes an already-controlled page when it takes control. After deploying, open the installed app while online; if an old screen remains visible, close and reopen it once. Offline play uses the last cached version.

No third-party runtime libraries or external network calls are required.

## Latest gameplay tuning

- **Raindrops** now has one fixed mixed mode. The early levels focus on addition and non-negative subtraction; multiplication arrives later, followed by division, while arithmetic values grow gradually. Sound effects are always enabled and there are no in-game sound-off controls.
- **Lost in Migration** uses a more recognizable side-profile bird silhouette with a visible beak and wing. Swipe gestures are captured inside the flock board, and overscroll is disabled to prevent downward swipes from triggering page refresh/navigation.
- **Memory Matrix** hides the corner brain icon and square-count label, removes the found-square tick, and no longer announces grid-size changes in the status line.
- **Chalkboard Challenge** has a larger, lower equal button and fixed-size answer cards so correct/wrong highlighting does not change the board's apparent dimensions.
- The service-worker cache version is bumped to `math-sprout-shell-v4` so installed copies can fetch this update.
