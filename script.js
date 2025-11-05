let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const timerDisplay = document.getElementById("timer");
const startStopBtn = document.getElementById("startStopBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsContainer = document.getElementById("laps");

// Format time as mm:ss:ms
function formatTime(ms) {
  const milliseconds = Math.floor(ms % 1000)
    .toString()
    .padStart(3, "0");
  const seconds = Math.floor((ms / 1000) % 60)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((ms / (1000 * 60)) % 60)
    .toString()
    .padStart(2, "0");
  const hours = Math.floor(ms / (1000 * 60 * 60))
    .toString()
    .padStart(2, "0");

  return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

// Update the timer display
function updateTimer() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;
  timerDisplay.textContent = formatTime(elapsedTime);
}

// Start/Pause button functionality
startStopBtn.addEventListener("click", () => {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTimer, 10);
    running = true;
    startStopBtn.textContent = "Pause";
    startStopBtn.classList.remove("start");
    startStopBtn.classList.add("pause");
    lapBtn.disabled = false;
    resetBtn.disabled = false;
  } else {
    clearInterval(timerInterval);
    running = false;
    startStopBtn.textContent = "Start";
    startStopBtn.classList.remove("pause");
    startStopBtn.classList.add("start");
  }
});

// Reset functionality
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  running = false;
  elapsedTime = 0;
  timerDisplay.textContent = "00:00:00.000";
  startStopBtn.textContent = "Start";
  startStopBtn.classList.remove("pause");
  startStopBtn.classList.add("start");
  lapsContainer.innerHTML = "";
  lapBtn.disabled = true;
  resetBtn.disabled = true;
});

// Lap functionality
lapBtn.addEventListener("click", () => {
  if (running) {
    const lapItem = document.createElement("li");
    lapItem.textContent = `Lap ${lapsContainer.children.length + 1}: ${formatTime(elapsedTime)}`;
    lapsContainer.prepend(lapItem);
  }
});
