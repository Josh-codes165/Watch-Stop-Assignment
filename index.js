// DOM Elements
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("laps");
const themeSwitch = document.getElementById("themeSwitch");

let startTime = null;
let elapsedTime = 0;
let interval = null;
let lapCount = 0;

// Format time to HH:MM:SS.MS
function formatTime(time) {
  const ms = time % 1000;
  const totalSeconds = Math.floor(time / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor((totalSeconds / 60)) % 60;
  const hours = Math.floor(totalSeconds / 3600);

  return (
    `${hours.toString().padStart(2, '0')}:` +
    `${minutes.toString().padStart(2, '0')}:` +
    `${seconds.toString().padStart(2, '0')}.` +
    `${ms.toString().padStart(3, '0')}`
  );
}

// Start the stopwatch
startBtn.addEventListener("click", () => {
  if (interval) return; // Prevent multiple intervals

  startTime = Date.now() - elapsedTime;
  interval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
  }, 10);
});

// Stop the stopwatch
stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});

// Reset the stopwatch
resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  elapsedTime = 0;
  display.textContent = "00:00:00.000";
  lapsList.innerHTML = "";
  lapCount = 0;
});

// Record a lap time
lapBtn.addEventListener("click", () => {
  if (!interval) return; // Only allow lap if running
  const lapTime = formatTime(elapsedTime);
  lapCount++;
  const li = document.createElement("li");
  li.textContent = `Lap ${lapCount}: ${lapTime}`;
  lapsList.prepend(li);
});

// Theme toggle
themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark", themeSwitch.checked);
});            
