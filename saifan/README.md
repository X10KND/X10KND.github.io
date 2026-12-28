# Math Sprout — kids’ learning games

A static, kid-friendly website with four small games. Each game is a standalone HTML file with its own CSS and JavaScript; there is no build step or third-party runtime library.

## Run locally

1. Unzip the project folder.
2. Open a terminal in the `math-sprout` folder.
3. Start a local web server with `python -m http.server 8000`.
4. Open `http://localhost:8000` in a modern browser.

Opening `index.html` directly also works for basic local play. Service-worker caching and PWA installation require HTTPS or localhost. To install on a phone, host the folder on an HTTPS static host, then choose **Install app** in a supported browser or use the browser’s **Add to Home Screen** option.

## Project layout

- `index.html` — homepage, rendered game previews, and the `GAMES` catalog.
- `games/raindrops.html` — adaptive addition, subtraction, multiplication, and exact division rain.
- `games/chalkboard-challenge.html` — compare values, with three lives and a 60-second timer.
- `games/lost-in-migration.html` — follow the lead bird in a five-bird line or V formation.
- `games/memory-matrix.html` — remember lit cells in a growing grid.
- `manifest.webmanifest` — install metadata and app icons.
- `sw.js` — app-shell cache for offline play.
- `pwa.js` — install setup and the anonymous local ID.
- `assets/audio/` — sound effects.
- `assets/icons/` — PWA launcher icons.

## Gameplay notes

### Raindrops

Division questions can appear from the first round and are displayed with `/`. Addition and subtraction values grow slowly and stay within a modest range. Multiplication joins after the opening level, with multiplication and division table sizes increasing gradually. Only blue drops are normal targets; a missed drop costs one life and clears the field. A rare sun bonus clears the field and gives a brief breather. Use the on-screen keypad or keyboard digits, Enter, and Backspace.

### Chalkboard Challenge

Choose the greater value, or choose equal when both expressions match. Wrong choices briefly reveal the correct answer. The round starts at 60 seconds; each correct answer adds five seconds.

### Lost in Migration

Follow the independently directed centre bird in a compact five-bird line or V formation. Swipe inside the flock or use the keyboard arrow keys. Each correct direction adds five seconds.

### Memory Matrix

Remember the highlighted cells in a 3×3 grid. Successful boards eventually grow the grid and shorten the display time. A mistake costs one life, reduces the grid size, and lengthens the next display. There is no answer timer.

## Offline use

On the first visit while online (over HTTPS or localhost), the service worker caches the homepage, all four games, the shared script, app icons, and sound effects. Once the cache has completed, the games can be opened and played offline. A first visit made while already offline cannot download the cache. Opening local files with `file://` allows basic play but does not enable service-worker caching. The cache name is versioned in `sw.js`; this release uses `math-sprout-shell-v6`.

## Anonymous local ID

On entry, the shared script creates or reuses an eight-character alphanumeric value in `localStorage` under `mathSproutAnonymousId` and exposes it as `window.mathSproutAnonymousId`. The value is stored on the device only. The current static site does not send the identifier or play activity to a server.

## Extending the project

To add a game, create a standalone HTML file under `games/` and add its metadata to the `GAMES` array in `index.html`. Add any required local assets to the `APP_SHELL` array in `sw.js` so they are included in the offline cache.
