const circles = document.querySelectorAll(".circle");
const progressBar = document.querySelector(".indicator");
const buttons = document.querySelectorAll("button");
const questionBox = document.getElementById("question-box");
const optionsBox = document.getElementById("options-box");

const quiz = [
  {
    question: "مرحله ۱: شروع بازی – آماده‌ای؟",
    options: ["بله", "نه", "شاید", "بعدا"],
    answer: 0,
  },
  {
    question: "مرحله ۲: پایتخت ایران کجاست؟",
    options: ["تهران", "اصفهان", "شیراز", "مشهد"],
    answer: 0,
  },
  {
    question: "مرحله ۳: حاصل 5 + 7 چند می‌شود؟",
    options: ["10", "12", "15", "14"],
    answer: 1,
  },
  { question: "مرحله ۴: پایان! مرسی که بازی کردی.", options: [], answer: null },
];

let currentStep = parseInt(localStorage.getItem("currentStep")) || 1;
let score = 0;

let history = JSON.parse(localStorage.getItem("quizHistory")) || [];

function updateUI() {
  circles.forEach((circle, index) =>
    circle.classList.toggle("active", index < currentStep)
  );
  progressBar.style.width = `${
    ((currentStep - 1) / (circles.length - 1)) * 100
  }%`;

  const currentQuiz = quiz[currentStep - 1];
  questionBox.textContent = currentQuiz.question;
  optionsBox.innerHTML = "";

  currentQuiz.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      Array.from(optionsBox.children).forEach((b) => (b.disabled = true));

      if (idx === currentQuiz.answer) {
        btn.classList.add("correct");
        score++;
        history.push({
          step: currentStep,
          selected: idx,
          correct: true,
          time: new Date().toLocaleTimeString(),
        });
      } else {
        btn.classList.add("wrong");
        Array.from(optionsBox.children)[currentQuiz.answer].classList.add(
          "correct"
        );
        history.push({
          step: currentStep,
          selected: idx,
          correct: false,
          time: new Date().toLocaleTimeString(),
        });
      }

      localStorage.setItem("quizHistory", JSON.stringify(history));
    });
    optionsBox.appendChild(btn);
  });

  buttons[0].disabled = currentStep === 1;
  buttons[1].disabled = currentStep === quiz.length;

  if (currentStep === quiz.length && currentQuiz.options.length === 0) {
    questionBox.textContent = `پایان بازی! امتیاز شما: ${score} از ${
      quiz.length - 1
    }`;
    optionsBox.innerHTML = "";
  }

  localStorage.setItem("currentStep", currentStep);
}

function updateSteps(e) {
  currentStep = e.target.id === "next" ? ++currentStep : --currentStep;
  if (currentStep < 1) currentStep = 1;
  if (currentStep > quiz.length) currentStep = quiz.length;
  updateUI();
}

circles.forEach((circle, index) =>
  circle.addEventListener("click", () => {
    currentStep = index + 1;
    updateUI();
  })
);

buttons.forEach((b) => b.addEventListener("click", updateSteps));

updateUI();
