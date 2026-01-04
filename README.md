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

## Key Features

### 1.  Interactive Backtracking Simulator ("Panic Lab")
Watch the Regular Expression engine fail in real-time!
- Visualizes the **NFA (Non-Deterministic Finite Automaton)** pathfinding.
- Displays the **State Counter** to demonstrate exponential complexity ($O(2^n)$).
- Shows the grouping attempts and backtracking steps live.

### 2.  Hall of Fame
A collection of infamous ReDoS incidents in history:
- **Cloudflare (2019):** Global outage caused by `.*(?:.*=.*)`.
- **Stack Overflow (2016):** Service downtime due to whitespace backtracking.
- Includes the **Killer Input** and a technical breakdown for each case.

### 3.  Vulnerability Scanner
A heuristic-based static analyzer that checks your regex for:
- Nested Quantifiers e.g., `(a+)+`
- Overlapping Disjunctions e.g., `(a|a)+`
- Unsafe Dot-Star usages.

---

##  Scientific Documentation

This project includes a comprehensive academic paper analyzing the mathematical complexity of ReDoS attacks.

- **Title:** Time Complexity Analysis and Finite Automata Behavior in ReDoS Attacks
- **Format:** LaTeX / PDF
- **Location:** `docs/article.pdf` (or root directory)

The paper covers:
- Theoretical differences between DFA and NFA.
- Mathematical proof of $O(2^n)$ complexity in backtracking engines.
- Graph diagrams of state explosions.

---

## How It Works (The Theory)

Standard regex engines (like those in JavaScript, Python, and Java) use a **Depth-First Search (DFS)** algorithm. When they encounter ambiguity (like `(a+)+`), they try every possible permutation of the input.

For a string of length $n$, the number of paths can grow to $2^n$.
- **Input:** 20 characters $\approx$ 1 million steps (milliseconds).
- **Input:** 50 characters $\approx$ $10^{15}$ steps (**Thousands of years!**).

This project visualizes that exact moment when the server freezes.



## Credits & Acknowledgments

Developed for the **Theory of Formal Languages and Automata** course.

- **Student:** Mahsa Haghnevis
- **Professor:** Dr. Tabasi
- **University:** Ferdowsi University of Mashhad (FUM) - Fall 2025

