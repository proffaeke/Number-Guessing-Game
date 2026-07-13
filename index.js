let randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;

let bestScore = localStorage.getItem("bestScore");

let maxAttempts = 10;

if (bestScore) {
  document.getElementById("bestScore").textContent = bestScore;
}

const guessInput = document.getElementById("guessInput");

const message = document.getElementById("message");

const attemptsEl = document.getElementById("attempts");

document.getElementById("guessBtn").addEventListener("click", () => {
  const guess = Number(guessInput.value);

  if (!guess || guess < 1 || guess > 100) {
    message.textContent = "Enter a number between 1-100";

    message.style.color = "#facc15";

    return;
  }

  attempts++;

  attemptsEl.textContent = attempts;

  if (attempts > maxAttempts) {
    message.textContent = `💥 Game Over! You used all ${maxAttempts} attempts. Number was ${randomNumber}`;
    message.style.color = "#ef4444";
    guessInput.disabled = true;
    document.getElementById("guessBtn").disabled = true;
    return;
  }

  if (guess === randomNumber) {
    message.textContent = `🎉 correct! Number was ${randomNumber}`;

    message.style.color = "#22c55e";

    if (!bestScore || attempts < bestScore) {
      localStorage.setItem("bestScore", attempts);

      document.getElementById("bestScore").textContent = attempts;
      bestScore = attempts;
    }

    attempts = 0;

    attemptsEl.textContent = 0;
    randomNumber = Math.floor(Math.random() * 100) + 1;
  } else if (guess > randomNumber) {
    message.textContent = "📈 Too High";
    message.style.color = "#ef4444";
  } else {
    message.textContent = "📉 Too Low";

    message.style.color = "#38bdf8";
  }

  guessInput.value = "";
});

document.getElementById("restartBtn").addEventListener("click", () => {
  randomNumber = Math.floor(Math.random() * 100) + 1;

  attempts = 0;

  attemptsEl.textContent = 0;

  localStorage.removeItem("bestScore");

  document.getElementById("bestScore").textContent = 0;

  message.textContent = "Start Guessing...";

  message.style.color = "#fff";

  guessInput.value = "";
});
