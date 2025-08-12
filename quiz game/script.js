const quizData = [
  {
    question: "What is the capital of the Philippines?",
    answers: ["Manila", "Cebu", "Davao", "Baguio"],
    correct: 0
  },
  {
    question: "What is the capital of France?",
    answers: ["Paris", "Lyon", "Marseille", "Nice"],
    correct: 0
  },
  {
    question: "What is the capital of Japan?",
    answers: ["Kyoto", "Tokyo", "Osaka", "Hiroshima"],
    correct: 1
  },
  {
    question: "What is the capital of Canada?",
    answers: ["Toronto", "Ottawa", "Vancouver", "Montreal"],
    correct: 1
  },
  {
    question: "What is the capital of Australia?",
    answers: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
    correct: 2
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');
const feedbackEl = document.getElementById('feedback');

function loadQuestion() {
  feedbackEl.textContent = ''; // clear previous feedback
  answersEl.innerHTML = '';
  const currentQuiz = quizData[currentQuestion];
  questionEl.textContent = currentQuiz.question;

  currentQuiz.answers.forEach((answer, index) => {
    const btn = document.createElement('button');
    btn.textContent = answer;
    btn.disabled = false;
    btn.style.backgroundColor = '#007BFF'; // reset color
    btn.style.color = 'white';
    btn.addEventListener('click', () => selectAnswer(index));
    answersEl.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const correct = quizData[currentQuestion].correct;

  // Disable buttons & highlight correct/incorrect
  const buttons = answersEl.querySelectorAll('button');
  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === correct) {
      btn.style.backgroundColor = '#28a745'; // green
      btn.style.color = 'white';
    } else {
      btn.style.backgroundColor = '#dc3545'; // red
      btn.style.color = 'white';
    }
  });

  if (selected === correct) {
    score++;
    feedbackEl.textContent = 'Correct! 🎉';
    feedbackEl.style.color = '#28a745';
  } else {
    feedbackEl.textContent = `Wrong! The correct answer is: ${quizData[currentQuestion].answers[correct]}`;
    feedbackEl.style.color = '#dc3545';
  }

  setTimeout(() => {
    feedbackEl.textContent = '';
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      loadQuestion();
    } else {
      showScore();
    }
  }, 1500);
}

function showScore() {
  questionEl.classList.add('hidden');
  answersEl.classList.add('hidden');
  scoreEl.classList.remove('hidden');
  restartBtn.classList.remove('hidden');
  scoreEl.textContent = `You scored ${score} out of ${quizData.length}!`;
}

restartBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  questionEl.classList.remove('hidden');
  answersEl.classList.remove('hidden');
  scoreEl.classList.add('hidden');
  restartBtn.classList.add('hidden');
  loadQuestion();
});

// Start quiz
loadQuestion();
