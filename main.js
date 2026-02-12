const circle = document.getElementById("circle");
const letterSpan = document.getElementById("letter");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let currentLetter = getRandomLetter(null);
letterSpan.textContent = currentLetter;

let score = 0;
let timeLeft = 30;
let gameOver = false;

// Timer countdown
const timer = setInterval(() => {
  if (timeLeft > 0) {
    timeLeft--;
    timerDisplay.textContent = timeLeft;
  } else {
    clearInterval(timer);
    gameOver = true;
    alert("⏳ Time's up! Final Score: " + score);
  }
}, 1000);

function flashColor(className) {
  circle.classList.remove("correct", "incorrect");
  circle.classList.add(className);

  setTimeout(() => {
    circle.classList.remove(className);
  }, 500);
}

function getRandomLetter(previous) {
  let newLetter;
  do {
    newLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
  } while (newLetter === previous);
  return newLetter;
}

function handleKeyPress(key) {
  if (gameOver) return;

  key = key.toLowerCase();

  if (!key.match(/^[a-z]$/)) {
    flashColor("incorrect");
    score--;
    scoreDisplay.textContent = score;
    return;
  }

  if (key === currentLetter.toLowerCase()) {
    flashColor("correct");
    score++;
    scoreDisplay.textContent = score;

    const newLetter = getRandomLetter(currentLetter);
    currentLetter = newLetter;
    letterSpan.textContent = currentLetter;
  } else {
    flashColor("incorrect");
    score--;
    scoreDisplay.textContent = score;
  }
}

document.addEventListener("keydown", (e) => {
  handleKeyPress(e.key);
});
