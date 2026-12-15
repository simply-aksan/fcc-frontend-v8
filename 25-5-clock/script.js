let breakLength = 5;
let sessionLength = 25;
let timeLeft = 25 * 60;
let mode = "Session";
let isRunning = false;
let intervalId = null;

const breakLenEl = document.getElementById("break-length");
const sessionLenEl = document.getElementById("session-length");
const timerLabelEl = document.getElementById("timer-label");
const timeLeftEl = document.getElementById("time-left");
const beepEl = document.getElementById("beep");

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function render() {
  breakLenEl.textContent = String(breakLength);
  sessionLenEl.textContent = String(sessionLength);
  timerLabelEl.textContent = mode;
  timeLeftEl.textContent = formatTime(timeLeft);
}

function adjustBreak(delta) {
  if (isRunning) return;
  const next = breakLength + delta;
  if (next < 1 || next > 60) return;
  breakLength = next;
  if (mode === "Break") timeLeft = breakLength * 60;
  render();
}

function adjustSession(delta) {
  if (isRunning) return;
  const next = sessionLength + delta;
  if (next < 1 || next > 60) return;
  sessionLength = next;
  if (mode === "Session") timeLeft = sessionLength * 60;
  render();
}

function tick() {
  if (timeLeft === 0) {
    mode = mode === "Session" ? "Break" : "Session";
    timeLeft = (mode === "Session" ? sessionLength : breakLength) * 60;
    render();
    return;
  }
  timeLeft -= 1;
  render();
  if (timeLeft === 0) {
    beepEl.currentTime = 0;
    const p = beepEl.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }
}

document.getElementById("break-decrement").addEventListener("click", () => adjustBreak(-1));
document.getElementById("break-increment").addEventListener("click", () => adjustBreak(1));
document.getElementById("session-decrement").addEventListener("click", () => adjustSession(-1));
document.getElementById("session-increment").addEventListener("click", () => adjustSession(1));

document.getElementById("start_stop").addEventListener("click", () => {
  if (isRunning) {
    clearInterval(intervalId);
    intervalId = null;
    isRunning = false;
  } else {
    isRunning = true;
    intervalId = setInterval(tick, 1000);
  }
});

document.getElementById("reset").addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  isRunning = false;
  breakLength = 5;
  sessionLength = 25;
  mode = "Session";
  timeLeft = 25 * 60;
  beepEl.pause();
  beepEl.currentTime = 0;
  render();
});

render();