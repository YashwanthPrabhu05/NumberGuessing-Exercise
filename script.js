let secretNumber = Math.floor(Math.random() * 15) + 1;
let guesses = [];
let count = 0;

function checkGuess() {
  let guess = parseInt(document.getElementById("guessInput").value);

  if (!guess || guess < 1 || guess > 15) {
    alert("Please enter a valid number between 1 and 15!");
    return;
  }

  count++;
  guesses.push(guess);

  document.getElementById("guessedNumbers").innerText =
    "Guessed numbers are: " + guesses.join(", ");
  document.getElementById("guessCount").innerText =
    "No. of guesses: " + count;

  let feedback = document.getElementById("feedback");

  if (guess > secretNumber) {
    feedback.innerHTML = "Your guess is too high 😯";
    feedback.className = "feedback too-high";
  } else if (guess < secretNumber) {
    feedback.innerHTML = "Your guess is too low 😟";
    feedback.className = "feedback too-low";
  } else {
    feedback.innerHTML =
      "🎉 Correct! You guessed it in " + count + " tries!";
    feedback.className = "feedback correct";
  }
}
