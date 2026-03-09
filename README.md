# JavaScript Coding and Timer Challenge

A complete solution for all four tasks with a unique **"NEON VOID"** aesthetic for the countdown timer.

---

## Task Summaries

### ✅ Task 1 — `second-largest.js`
**Goal:** Find the second largest number in an array without sorting.

**Approach:** Single-pass O(n) algorithm using two variables (`largest` and `secondLargest`). Iterates once through the array, updating both trackers as needed — no `.sort()` used.

---

### ✅ Task 2 — `unique-elements.js`
**Goal:** Return elements that appear in only one of two given arrays (symmetric difference).

**Approach:** Merges both arrays, then filters to keep only items present in exactly one of the two arrays. A `Set` removes any duplicates in the final result.

---

### ✅ Task 3 — `student-average.js`
**Goal:** Analyze student scores — compute each student's average and identify the top performer.

**Approach:** `calculateAverage()` uses `reduce()` for summing scores. `analyzeStudents()` loops through all students, computes averages, tracks the highest, and logs the top student in the required format.

---

### ✅ Task 4 — Countdown Timer (`index.html`, `style.css`, `script.js`)
**Goal:** A fully functional 1-hour countdown timer with start, pause, and reset controls.

**Design:** "NEON VOID" — dark cyberpunk aesthetic with an animated grid background, scanline overlay, neon glow effects, and the **Orbitron** monospace font.

**Features implemented:**
- ⏱ MM:SS countdown display
- ▶ Start / ⏸ Pause / ↺ Reset buttons
- Animated colon (blinks while running, static while paused)
- Progress bar that depletes over the full hour
- Color transitions: cyan → yellow (< 5 min) → pink + blink (< 1 min)
- Blocks negative countdown
- Full-screen overlay message when timer reaches zero
- Disabled button states for correct UX

---

## Setup Instructions

No build tools, libraries, or installs required.

### Tasks 1–3 (Node.js)
```bash
node second-largest.js
node unique-elements.js
node student-average.js
```
Requires Node.js v14+.

### Task 4 (Browser)
Open `index.html` directly in any modern browser — no server needed.

---

## Step-by-Step Guide

1. **Clone / download** all project files into one folder.
2. **Tasks 1–3:** Open a terminal in that folder and run each `.js` file with `node <filename>`.
3. **Task 4:** Double-click `index.html` or open it via your browser's `File → Open` menu.
4. Use **Start** to begin the countdown, **Pause** to freeze it, and **Reset** to return to 60:00.
5. The timer will change colour as it approaches zero and display an alert overlay when complete.
