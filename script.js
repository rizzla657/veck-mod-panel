const nameOneInput = document.getElementById("nameOne");
const nameTwoInput = document.getElementById("nameTwo");
const goButton = document.getElementById("goButton");
const resultBox = document.getElementById("result");
const percentText = document.getElementById("percent");
const messageText = document.getElementById("message");

function cleanName(name) {
  return name.trim().toLowerCase();
}

function makePairKey(nameOne, nameTwo) {
  const names = [cleanName(nameOne), cleanName(nameTwo)].sort();
  return `love-score-${names[0]}-${names[1]}`;
}

function createRandomScore() {
  return Math.floor(Math.random() * 101);
}

function getMessage(score) {
  if (score >= 90) return "Soulmate energy. This is dangerously cute.";
  if (score >= 75) return "Strong match. The vibes are definitely there.";
  if (score >= 50) return "There is potential. Could be sweet, could be chaotic.";
  if (score >= 25) return "Maybe friends first. The calculator is unsure.";
  return "Low match... but hey, love is weird.";
}

function calculateLove() {
  const nameOne = nameOneInput.value.trim();
  const nameTwo = nameTwoInput.value.trim();

  if (nameOne === "" || nameTwo === "") {
    percentText.textContent = "??%";
    messageText.textContent = "Please enter both names first.";
    resultBox.classList.remove("hidden");
    return;
  }

  const pairKey = makePairKey(nameOne, nameTwo);
  let savedScore = localStorage.getItem(pairKey);

  if (savedScore === null) {
    savedScore = createRandomScore();
    localStorage.setItem(pairKey, savedScore);
  }

  percentText.textContent = `${savedScore}%`;
  messageText.textContent = `${nameOne} and ${nameTwo}: ${getMessage(Number(savedScore))}`;
  resultBox.classList.remove("hidden");
}

goButton.addEventListener("click", calculateLove);

nameOneInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    calculateLove();
  }
});

nameTwoInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    calculateLove();
  }
});

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    themeButton.textContent = "Dark Mode";
  } else {
    themeButton.textContent = "Light Mode";
  }
});