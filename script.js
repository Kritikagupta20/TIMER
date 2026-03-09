// =============================================
//  TASK 4: Countdown Timer — script.js
// =============================================

const TOTAL_SECONDS = 3600; // 1 hour

let timeLeft = TOTAL_SECONDS;
let interval = null;
let isRunning = false;

// ── DOM references ────────────────────────────
const minEl     = document.getElementById("minutes");
const secEl     = document.getElementById("seconds");
const colonEl   = document.getElementById("colon");
const progressEl = document.getElementById("progress");
const btnStart  = document.getElementById("btn-start");
const btnPause  = document.getElementById("btn-pause");
const btnReset  = document.getElementById("btn-reset");
const zeroMsg   = document.getElementById("zero-message");
const statusTxt = document.getElementById("status-text");

// ── Format helpers ────────────────────────────
function pad(n) {
  return String(n).padStart(2, "0");
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return { m: pad(m), s: pad(s) };
}

// ── Update display ────────────────────────────
function updateDisplay() {
  const { m, s } = formatTime(timeLeft);
  minEl.textContent = m;
  secEl.textContent = s;

  // Color transitions: warning < 5min, critical < 1min
  const allDigits = [minEl, secEl];
  allDigits.forEach(el => {
    el.classList.remove("warning", "critical");
    if (timeLeft <= 60)       el.classList.add("critical");
    else if (timeLeft <= 300) el.classList.add("warning");
  });

  // Progress bar
  const pct = (timeLeft / TOTAL_SECONDS) * 100;
  progressEl.style.width = pct + "%";
}

// ── Tick ──────────────────────────────────────
function tick() {
  if (timeLeft <= 0) {
    clearInterval(interval);
    isRunning = false;
    timeLeft = 0;
    updateDisplay();
    showZeroMessage();
    updateButtons();
    statusTxt.innerHTML = `STATUS: <span>TERMINATED</span>`;
    return;
  }
  timeLeft--;
  updateDisplay();
}

// ── Controls ──────────────────────────────────
function startTimer() {
  if (isRunning || timeLeft <= 0) return;
  isRunning = true;
  interval = setInterval(tick, 1000);
  colonEl.classList.remove("paused");
  updateButtons();
  statusTxt.innerHTML = `STATUS: <span>RUNNING</span>`;
}

function pauseTimer() {
  if (!isRunning) return;
  clearInterval(interval);
  isRunning = false;
  colonEl.classList.add("paused");
  updateButtons();
  statusTxt.innerHTML = `STATUS: <span>PAUSED</span>`;
}

function resetTimer() {
  clearInterval(interval);
  isRunning = false;
  timeLeft = TOTAL_SECONDS;
  colonEl.classList.remove("paused");
  zeroMsg.classList.remove("visible");
  updateDisplay();
  updateButtons();
  statusTxt.innerHTML = `STATUS: <span>READY</span>`;
}

function updateButtons() {
  btnStart.disabled = isRunning || timeLeft <= 0;
  btnPause.disabled = !isRunning;
}

function showZeroMessage() {
  zeroMsg.classList.add("visible");
}

// ── Event listeners ───────────────────────────
btnStart.addEventListener("click", startTimer);
btnPause.addEventListener("click", pauseTimer);
btnReset.addEventListener("click", resetTimer);
document.getElementById("btn-dismiss").addEventListener("click", () => {
  zeroMsg.classList.remove("visible");
  resetTimer();
});

// ── Init ──────────────────────────────────────
updateDisplay();
updateButtons();
