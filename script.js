const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const scoreEl = document.getElementById("score");

let score = 0;
let totalQuestions = 10;
let questionCount = 0;
let currentQuestion = {};

function generateQuestion() {
  if (questionCount >= totalQuestions) {
    endQuiz();
    return;
  }

  questionCount++;

  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  const operators = ["+", "-", "*"];
  const operator = operators[Math.floor(Math.random() * operators.length)];

  let correctAnswer;
  switch (operator) {
    case "+": correctAnswer = num1 + num2; break;
    case "-": correctAnswer = num1 - num2; break;
    case "*": correctAnswer = num1 * num2; break;
  }

  const question = `${num1} ${operator} ${num2} = ?`;
  const options = [correctAnswer];

  while (options.length < 4) {
    const wrong = Math.floor(Math.random() * 100);
    if (!options.includes(wrong)) options.push(wrong);
  }

  options.sort(() => Math.random() - 0.5);

  currentQuestion = { question, correctAnswer, options };
  displayQuestion();
}

function displayQuestion() {
  questionEl.textContent = currentQuestion.question;
  optionsEl.innerHTML = "";
  currentQuestion.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.addEventListener("click", () => checkAnswer(opt, btn));
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected, btn) {
  Array.from(optionsEl.children).forEach(b => b.disabled = true);

  if (Number(selected) === Number(currentQuestion.correctAnswer)) {
    score++;
    btn.style.background = "rgba(0,255,127,0.5)";
  } else {
    btn.style.background = "rgba(255,0,0,0.4)";
  }

  scoreEl.textContent = `Score: ${score}`;
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  nextBtn.classList.add("hidden");
  generateQuestion();
});

restartBtn.addEventListener("click", () => {
  score = 0;
  questionCount = 0;
  scoreEl.textContent = "Score: 0";
  restartBtn.classList.add("hidden");
  generateQuestion();
});

function endQuiz() {
  questionEl.textContent = `🎉 Quiz Complete!`;
  optionsEl.innerHTML = `<p>You got <strong>${score}</strong> out of <strong>${totalQuestions}</strong> correct.</p>`;
  nextBtn.classList.add("hidden");
  restartBtn.classList.remove("hidden");
}

generateQuestion();
