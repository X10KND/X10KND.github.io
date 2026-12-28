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
- Falling speed and drop frequency adapt to score. When any drop touches the waterline, one life is lost, all drops clear, and rain pauses briefly before restarting.
- Use the on-screen keypad or keyboard digits, Enter, and Backspace.
- Three lives per run.

### Chalkboard Challenge

- Choose whether the left value is greater, the right value is greater, or the values are equal.
- Starts with small numbers and gradually introduces addition, subtraction, multiplication, exact division, and two-step expressions.
- Starts with 60 seconds; every correct answer adds 5 seconds. Three lives.
- Keyboard shortcuts: left arrow, down arrow for equal, right arrow.

### Lost in Migration

- Follow the golden lead bird in a busy flock.
- Swipe on the flock, tap a direction button, or use a keyboard arrow key.
- Starts with 60 seconds; every correct direction adds 5 seconds. Three lives.

### Memory Matrix

- Starts at 3×3 with several highlighted cells shown for a limited time, then hidden.
- There is no answer timer. Find every highlighted cell from memory.
- A wrong tap ends that board and costs one life. Three mistakes end the run.
- Successful rounds increase the grid size every two boards and reduce the pattern display time.

## Easy extension points

- To add a new game, create a standalone HTML file under `games/` and add its metadata to the `GAMES` array in `index.html`.
- Keep CSS and JavaScript inside that game file if you want the game to stay easy to copy and modify.
- Each game has an `onRunFinished(summary)` no-op hook for a future score service, profiles, or daily challenges. No score history or daily challenge system is connected today.
- Add new static resources to `APP_SHELL` in `sw.js` so they are available offline after installation/first load. Bump `CACHE_NAME` in `sw.js` when shipping a new version so installed copies refresh their cache.

No third-party runtime libraries or external network calls are required.
