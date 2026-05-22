const quizData = [
  {
    question: "How much is 5 + 5?",
    options: ["8", "10", "55", "32"],
    answer: 1
  },
  {
    question: "How much is 5 x 2?",
    options: ["10", "20", "4", "32"],
    answer: 0
  },
  {
    question: "How much is 3 x 5?",
    options: ["6", "15", "25", "12"],
    answer: 1
  },
  {
    question: "How much is 25 - 15?",
    options: ["10", "23", "15", "18"],
    answer: 0
  },
  {
    question: "How much is 35 - 20?",
    options: ["15", "20", "25", "30"],
    answer: 0
  }
];

const startContainer = document.querySelector("#start-container");
const quizContainer = document.querySelector("#quiz-container");
const scoreContainer = document.querySelector("#score-container");
const questionContainer = document.querySelector("#question-container");
const optionsContainer = document.querySelector("#options-container");
const questionCount = document.querySelector("#question-count");
const liveScore = document.querySelector("#live-score");
const progressBar = document.querySelector("#progress-bar");
const feedback = document.querySelector("#feedback");
const scoreText = document.querySelector("#score");
const scoreMessage = document.querySelector("#score-message");
const startButton = document.querySelector("#start-button");
const nextButton = document.querySelector("#next-button");
const restartButton = document.querySelector("#restart-button");

let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answerSelected = false;
  startContainer.classList.add("hidden");
  scoreContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];

  answerSelected = false;
  questionContainer.textContent = currentQuestion.question;
  questionCount.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
  liveScore.textContent = `Score: ${score}`;
  feedback.textContent = "";
  feedback.className = "feedback";
  nextButton.classList.add("hidden");
  optionsContainer.innerHTML = "";
  progressBar.style.width = `${(currentQuestionIndex / quizData.length) * 100}%`;

  currentQuestion.options.forEach((option, index) => {
    const optionButton = document.createElement("button");
    optionButton.classList.add("option-button");
    optionButton.textContent = option;
    optionButton.addEventListener("click", () => selectOption(index));
    optionsContainer.appendChild(optionButton);
  });
}

function selectOption(selectedIndex) {
  if (answerSelected) {
    return;
  }

  const currentQuestion = quizData[currentQuestionIndex];
  const optionButtons = document.querySelectorAll(".option-button");
  const correctIndex = currentQuestion.answer;

  answerSelected = true;

  optionButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === correctIndex) {
      button.classList.add("correct");
    }
  });

  if (selectedIndex === correctIndex) {
    score += 1;
    feedback.textContent = "Correct! Nice work.";
    feedback.classList.add("correct");
  } else {
    optionButtons[selectedIndex].classList.add("incorrect");
    feedback.textContent = `Not quite. The correct answer is ${currentQuestion.options[correctIndex]}.`;
    feedback.classList.add("incorrect");
  }

  liveScore.textContent = `Score: ${score}`;
  nextButton.classList.remove("hidden");
}

function showScore() {
  quizContainer.classList.add("hidden");
  scoreContainer.classList.remove("hidden");
  progressBar.style.width = "100%";
  scoreText.textContent = `${score} / ${quizData.length}`;

  if (score === quizData.length) {
    scoreMessage.textContent = "Perfect score. You are ready to DOMinate.";
  } else if (score >= Math.ceil(quizData.length / 2)) {
    scoreMessage.textContent = "Good job. Review the missed questions and try for a perfect score.";
  } else {
    scoreMessage.textContent = "Keep practicing. The fundamentals get clearer with repetition.";
  }
}

function goToNextQuestion() {
  currentQuestionIndex += 1;

  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showScore();
  }
}

startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", goToNextQuestion);
restartButton.addEventListener("click", startQuiz);
