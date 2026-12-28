# Math Sprout — starter website

A static, kid-friendly math game homepage and a self-contained Raindrops game.

## Run it

1. Unzip the project folder.
2. Open `index.html` in a modern browser. For the most predictable audio/browser behavior, serve the folder with a simple local server (`python -m http.server`) and open `http://localhost:8000`.
3. Choose **Play now** to launch Raindrops.

No build step, package manager, framework, or external network connection is required.

## Project layout

- `index.html` — homepage, styles, and the `GAMES` list used to render the game catalog.
- `games/raindrops.html` — the complete game in one file (HTML + CSS + JavaScript).
- `assets/audio/` — original, synthesized WAV sound effects.

## Gameplay

- **× ÷ Tables** (default): multiplication and exact division facts.
- **× Multiply**: multiplication tables.
- **÷ Divide**: exact division facts made from multiplication tables.
- **Mixed + −**: mostly multiplication/division with occasional addition/subtraction.
- Table factors grow from 0–5 to 0–7 to 0–10 as level increases. Drops also fall faster and arrive more often at higher levels.
- Use the on-screen keypad or keyboard digits, Enter, and Backspace. Three missed drops end the round.

## Easy extension points

- Add a new object in the `GAMES` array in `index.html`; keep each future game in a standalone HTML file under `games/`.
- `CONFIG` near the top of the script in `games/raindrops.html` contains the core difficulty settings.
- `onRunFinished(summary)` is the no-op hook for future saved scores, profiles, or daily challenges. It does not persist scores today.
- The comment near `getDailyChallengeConfig` marks where a future daily challenge config can be connected.

The game uses no third-party libraries or external assets.
