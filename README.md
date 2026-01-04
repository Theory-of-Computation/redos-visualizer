# ReDoS Visualizer (Vite + React + Tailwind)

A modern, modular React app that visualizes **Regular Expression Denial of Service (ReDoS)** concepts with:
- A hall-of-fame of real-world ReDoS incidents
- A regex “safety” checker (simple AST-based heuristics)
- An interactive backtracking simulator (“Panic Lab”)

> This project is an educational visualization, not a full security scanner.

---

## Tech Stack

- Vite
- React 18
- Tailwind CSS

---

## Getting Started

### Install

```bash
npm install
```

### Run (Dev)

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`).

### Build (Production)

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Project Structure

```text
src/
├── utils/
│   └── regexEngine.js
├── components/
│   ├── Icons.jsx
│   ├── ExplainerSection.jsx
│   ├── HallOfFame.jsx
│   └── MachineSimulator.jsx
├── App.jsx
├── index.css
└── tailwind.config.js
```

### Where things live

- **Regex analysis + helpers:** `src/utils/regexEngine.js`
- **All SVG icons:** `src/components/Icons.jsx`
- **Main assembly + typewriter title:** `src/App.jsx`
- **Global styles + Tailwind directives:** `src/index.css`

---

## Notes

### RTL / LTR

- The app is RTL overall (`index.html` sets `dir="rtl"`).
- Code-like content is forced to LTR using `dir="ltr"` on regex blocks and counters.
- Simulator controls are wrapped in `dir="ltr"` so Prev/Next feel correct.

### Typewriter Title

The main title “ReDoS Visualizer” is typed in two phases:
1) “ReDoS”
2) “Visualizer”

A blinking cursor is provided by `.cursor-blink` in `src/index.css`.

### Regex Engine Disclaimer

The `checkVulnerability()` function uses **heuristics** (AST walk + a couple of regex patterns) to flag likely catastrophic backtracking.
It will produce false positives/negatives and is intended for learning/visualization.

---

## Cleaning Up Legacy Files

If you previously had a single-file prototype (e.g. `finale.html`), it is not needed for the Vite build.
You can delete it once you’re happy with the Vite version.

---

## Git

A `.gitignore` is included to ignore `node_modules`, `dist`, and `.env*` files.

---

## License

Add a license if you plan to publish this.
