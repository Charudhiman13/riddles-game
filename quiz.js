const screens = {
  menu: document.getElementById("mainMenu"),
  game: document.getElementById("gameScreen"),
  over: document.getElementById("gameOverScreen"),
  bye: document.getElementById("goodbyeScreen"),
};

const els = {
  playBtn: document.getElementById("playBtn"),
  exitBtn: document.getElementById("exitBtn"),
  skipBtn: document.getElementById("skipBtn"),
  playAgainBtn: document.getElementById("playAgainBtn"),
  goodbyeBtn: document.getElementById("goodbyeBtn"),
  question: document.getElementById("question"),
  progress: document.getElementById("progress"),
  scoreHud: document.getElementById("scoreHud"),
  scoreDisplay: document.getElementById("scoreDisplay"),
  gameOverTitle: document.getElementById("gameOverTitle"),
  optionsContainer: document.getElementById("optionsContainer"),
};

const riddles = [
   {
    q: "What goes up but never comes down?",
    options: ["Age", "Smoke", "Balloon", "Price"],
    a: "Age"
  },
  {
    q: "What has legs but doesn’t walk?",
    options: ["Table", "Cloud", "Pants", "Robot"],
    a: "Table"
  },
  {
    q: "What invention lets you look right through a wall?",
    options: ["Window", "Camera", "X-ray", "Periscope"],
    a: "Window"
  },
  {
    q: "What belongs to you, but other people use it more than you do?",
    options: ["Your name", "Your phone", "Your time", "Your pen"],
    a: "Your name"
  },
  {
    q: "I go all around the world but always stay in the corner. What am I?",
    options: ["Stamp", "Compass", "Satellite", "Key"],
    a: "Stamp"
  },
  
];

let idx = 0;
let score = 0;

function show(screen) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

function startGame() {
  idx = 0;
  score = 0;
  show(screens.game);
  loadQuestion();
}

function loadQuestion() {
  if (idx >= riddles.length) return endGame();
  
  let current = riddles[idx];
  els.question.textContent = current.q;
  els.progress.textContent = `${idx + 1} / ${riddles.length}`;
  els.scoreHud.textContent = `Score: ${score}`;

  els.optionsContainer.innerHTML = "";
  current.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(btn, opt);
    els.optionsContainer.appendChild(btn);
  });
}

function checkAnswer(button, selected) {
  const correctAnswer = riddles[idx].a;
  const allButtons = els.optionsContainer.querySelectorAll(".option-btn");
  
  allButtons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) btn.classList.add("correct");
    if (btn.textContent === selected && selected !== correctAnswer) btn.classList.add("wrong");
  });

  if (selected === correctAnswer) score++;

  setTimeout(() => {
    idx++;
    loadQuestion();
  }, 1000);
}

function skipQuestion() {
  idx++;
  loadQuestion();
}

function endGame() {
  show(screens.over);
  els.scoreDisplay.textContent = `Your Score: ${score} / ${riddles.length}`;
  els.gameOverTitle.textContent = score === riddles.length ? "Flawless! 🎉" : "Game Over";
}

function exitFlow() {
  show(screens.bye);
}

els.playBtn.addEventListener("click", startGame);
els.exitBtn.addEventListener("click", exitFlow);
els.goodbyeBtn.addEventListener("click", exitFlow);
els.playAgainBtn.addEventListener("click", () => show(screens.menu));
els.skipBtn.addEventListener("click", skipQuestion);
