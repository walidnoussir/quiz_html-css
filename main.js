const quizData = [
  {
    question: "What is the best programming language in the world",
    options: ["PHP", "Javascript", "C#"],
    answer: "Javascript",
  },
  {
    question: "What is a variable ?",
    options: ["A programming error", "A container to store data", "A loop"],
    answer: "A container to store data",
  },
  {
    question: "Which symbol is used to assign a value to a variable ?",
    options: ["=", ">=", "!="],
    answer: "=",
  },
];

const showQuizBtn = document.querySelector(".show-quiz");
const quiz = document.querySelector(".quiz");
const timer = document.querySelector(".timer");
const questionEl = document.querySelector(".question");
const optionsEl = document.querySelector(".options");
const nextBtn = document.querySelector(".next-btn");
const scoreDisplay = document.querySelector(".score-display");
const questionCounter = document.querySelector(".question-counter");
const quizContent = document.querySelector(".quiz-content");
const resultDiv = document.querySelector(".result");
const finalScoreEl = document.querySelector(".final-score");
const resultMessage = document.querySelector(".result-message");
const restartBtn = document.querySelector(".restart-btn");
const resultsBtn = document.querySelector(".results-btn");
const timeOver = document.querySelector(".time-over-modal");
const continueBtn = document.querySelector(".continue-btn");

let currIndex = 0;
let selectedOption = null;
let score = 0;
let time = 15;

let intervalId;

showQuizBtn.addEventListener("click", () => {
  quiz.classList.add("active");
  showQuizBtn.classList.add("hide");
  showQuestions();
  startTimer();
});

function startTimer() {
  clearInterval(intervalId);
  let count = 15;
  timer.textContent = count;

  intervalId = setInterval(() => {
    count--;
    timer.textContent = count;

    if (count === 0) {
      clearInterval(intervalId);
      console.log("Time's up!");
      timeOver.classList.add("active");
    }
  }, 1000);
}

function showQuestions() {
  const currentQuestion = quizData[currIndex];
  questionCounter.textContent = `Question ${currIndex + 1} of ${
    quizData.length
  }`;

  questionEl.textContent = currentQuestion.question;

  optionsEl.innerHTML = "";
  nextBtn.classList.remove("active");
  selectedOption = null;

  if (currIndex === quizData.length - 1) {
    nextBtn.textContent = "Show Results";
  } else {
    nextBtn.textContent = "Next Question";
  }

  currentQuestion.options.forEach((option) => {
    const optionEl = document.createElement("div");
    optionEl.classList.add("option");
    optionEl.textContent = option;

    optionEl.addEventListener("click", () => selectOption(option, optionEl));

    optionsEl.appendChild(optionEl);
  });
}

function selectOption(option, optionEl) {
  const currentQuestion = quizData[currIndex];

  scoreDisplay.classList.add("active");
  if (selectedOption) return;

  selectedOption = option;
  if (selectedOption == currentQuestion.answer) {
    optionEl.classList.add("correct");
    score++;
    scoreDisplay.textContent = `score : ${score}`;
  } else {
    optionEl.classList.add("incorrect");
  }

  document
    .querySelectorAll(".option")
    .forEach((opt) => opt.classList.add("disabled"));

  nextBtn.classList.add("active");
}

function showResult() {
  resultDiv.classList.add("active");
  quizContent.classList.add("hide");
  finalScoreEl.textContent = `Your Score is : ${score}`;
  restartBtn.classList.add("active");
}

nextBtn.addEventListener("click", () => {
  currIndex++;
  if (currIndex >= quizData.length) {
    showResult();
  } else {
    showQuestions();
    // startTimer();
  }
});

function restart() {
  currIndex = 0;
  selectedOption = null;
  score = 0;
  resultDiv.classList.remove("active");
  quizContent.classList.remove("hide");
  restartBtn.classList.remove("active");
  scoreDisplay.classList.remove("active");
  nextBtn.textContent = "Next Question";
}

restartBtn.addEventListener("click", () => {
  restart();
  startTimer();
  showQuestions();
});

continueBtn.addEventListener("click", () => {
  timeOver.classList.remove("active");
  restart();
  startTimer();
  showQuestions();
});
