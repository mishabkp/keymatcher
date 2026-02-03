const circle = document.getElementById("circle");
const letterspan = document.getElementById("letter");

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let currentLetter = getRandomLetter(null);
letterspan.textContent = currentLetter;

function getRandomLetter(previous) {
  let newLetter;
  do {
    newLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
  } while (newLetter === previous);
  return newLetter;
}

function flashColor(className) {
  circle.classList.remove("correct", "incorrect");
  circle.classList.add(className);

  setTimeout(() => {
    circle.classList.remove(className);
  }, 300);
}

function handleKeyPress(key) {
  if (!key || !key.match(/^[a-z]$/)) {
    flashColor("incorrect");
    return;
  }

  if (key === currentLetter.toLowerCase()) {
    flashColor("correct");
    currentLetter = getRandomLetter(currentLetter);
    letterspan.textContent = currentLetter;
  } else {
    flashColor("incorrect");
  }
}

document.addEventListener("keydown", (e) => {
  handleKeyPress(e.key.toLowerCase());
});
