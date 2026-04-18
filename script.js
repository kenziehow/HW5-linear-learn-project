// NAVIGATION
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    const target = link.dataset.page;

    navLinks.forEach(l => l.classList.remove("is-active"));
    link.classList.add("is-active");

    pages.forEach(page => {
      page.classList.remove("is-active");
      if (page.id === "page-" + target) {
        page.classList.add("is-active");
      }
    });
  });
});


// PRACTICE
const problemContainer = document.getElementById("problemContainer");
const scoreValue = document.getElementById("scoreValue");
const streakValue = document.getElementById("streakValue");

let score = 0;
let total = 0;
let streak = 0;

const problems = [
  { question: "Solve: 3x = 12", answer: "4", hint: "Divide by 3" },
  { question: "Solve: 2x + 4 = 10", answer: "3", hint: "Subtract 4 first" },
  { question: "Solve: x - 5 = 9", answer: "14", hint: "Add 5" },
  { question: "y = 2x + 3, x = 4", answer: "11", hint: "Plug in 4" },
  { question: "0 = 2x - 6", answer: "3", hint: "Solve for x" }
];

function loadProblems() {
  problemContainer.innerHTML = "";

  problems.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "problem";

    div.innerHTML = `
      <div class="problem-head">
        <h3 class="problem-title">Problem ${i + 1}</h3>
      </div>

      <p class="math">${p.question}</p>

      <div class="answer-row">
        <input type="text" id="answer-${i}" placeholder="Enter answer">
        
        <div class="btn-row">
          <button class="mini-btn primary" onclick="checkAnswer(${i})">Check</button>
          <button class="mini-btn warn" onclick="showHint(${i})">Hint</button>
        </div>
      </div>

      <div id="feedback-${i}" class="feedback"></div>
    `;

    problemContainer.appendChild(div);
  });
}
function checkAnswer(i) {
  const input = document.getElementById(`answer-${i}`);
  const feedback = document.getElementById(`feedback-${i}`);

  const userAnswer = input.value.trim();
  const correctAnswer = problems[i].answer;

  total++;

  if (userAnswer === correctAnswer) {
    feedback.textContent = "✅ Correct!";
    feedback.style.color = "lightgreen";
    score++;
    streak++;
  } else {
    feedback.textContent = "❌ Try again";
    feedback.style.color = "salmon";
    streak = 0;
  }

  scoreValue.textContent = score + " / " + total;
  streakValue.textContent = streak;
}

function showHint(i) {
  const feedback = document.getElementById(`feedback-${i}`);
  feedback.textContent = "Hint: " + problems[i].hint;
  feedback.style.color = "gold";
}

// LOAD
loadProblems();