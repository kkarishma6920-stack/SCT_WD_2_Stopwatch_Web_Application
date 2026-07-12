let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;
let isRunning = false;

// Display Elements
const minuteDisplay = document.getElementById("minutes");
const secondDisplay = document.getElementById("seconds");
const millisecondDisplay = document.getElementById("milliseconds");

const laps = document.getElementById("laps");

// Start Button
document.getElementById("start").addEventListener("click", () => {

    if (!isRunning) {

        timer = setInterval(runStopwatch, 10);

        isRunning = true;

    }

});

// Pause Button
document.getElementById("pause").addEventListener("click", () => {

    clearInterval(timer);

    isRunning = false;

});

// Reset Button
document.getElementById("reset").addEventListener("click", () => {

    clearInterval(timer);

    isRunning = false;

    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    updateDisplay();

    laps.innerHTML = "";

});

// Lap Button
document.getElementById("lap").addEventListener("click", () => {

    if (isRunning) {

        const li = document.createElement("li");

        li.textContent =
            `${formatTime(minutes)} : ${formatTime(seconds)} : ${formatMilliseconds(milliseconds)}`;

        laps.appendChild(li);

    }

});

// Stopwatch Function
function runStopwatch() {

    milliseconds++;

    if (milliseconds === 100) {

        milliseconds = 0;

        seconds++;

    }

    if (seconds === 60) {

        seconds = 0;

        minutes++;

    }

    updateDisplay();

}

// Update Display
function updateDisplay() {

    minuteDisplay.textContent = formatTime(minutes);

    secondDisplay.textContent = formatTime(seconds);

    millisecondDisplay.textContent = formatMilliseconds(milliseconds);

}

// Format Minutes & Seconds
function formatTime(time) {

    return time < 10 ? "0" + time : time;

}

// Format Milliseconds
function formatMilliseconds(ms) {

    return ms < 10 ? "0" + ms : ms;

}