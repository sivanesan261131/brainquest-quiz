/* =========================================================
   BrainQuest – Interactive Quiz System
   All quiz content lives in plain JavaScript arrays below.
   ========================================================= */

/**
 * Each topic: { id, name, description, accent, questions[] }
 * Each question: { question, options: string[], answer: index, explanation }
 */
const quizTopics = [
  {
    id: "javascript",
    name: "JavaScript Fundamentals",
    description: "Variables, types, functions and the DOM.",
    accent: "#f7df1e",
    questions: [
      {
        question: "Which keyword declares a value that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        answer: 2,
        explanation:
          "const locks the binding itself. Objects and arrays declared with const can still be mutated, but the name cannot point somewhere else."
      },
      {
        question: "What does typeof null return?",
        options: ['"null"', '"object"', '"undefined"', '"number"'],
        answer: 1,
        explanation:
          'It returns "object" — a long-standing quirk kept for backwards compatibility since the earliest JavaScript engines.'
      },
      {
        question: "Which method adds an element to the end of an array?",
        options: ["shift()", "unshift()", "push()", "slice()"],
        answer: 2,
        explanation:
          "push() appends to the end. unshift() adds to the front, shift() removes from the front and slice() copies."
      },
      {
        question: "What does addEventListener do?",
        options: [
          "It runs a function when an event occurs",
          "It adds a CSS class to an element",
          "It creates a new HTML element",
          "It reloads the page"
        ],
        answer: 0,
        explanation:
          "It attaches a handler such as a click listener so your function runs when the user interacts with the element."
      },
      {
        question: "What is the result of 2 + '2'?",
        options: ["4", '"22"', "NaN", "undefined"],
        answer: 1,
        explanation:
          "The + operator prefers string concatenation when either side is a string, so the number is coerced to \"2\" and joined."
      }
    ]
  },
  {
    id: "geography",
    name: "World Geography",
    description: "Capitals, rivers, continents and oceans.",
    accent: "#4cc9f0",
    questions: [
      {
        question: "What is the capital city of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        answer: 2,
        explanation:
          "Canberra was purpose-built as a compromise between rivals Sydney and Melbourne and became the capital in 1913."
      },
      {
        question: "Which is the longest river in the world?",
        options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
        answer: 1,
        explanation:
          "The Nile is generally measured at about 6,650 km, edging out the Amazon, though the Amazon carries far more water."
      },
      {
        question: "Which continent is the Sahara Desert located on?",
        options: ["Asia", "Africa", "Australia", "South America"],
        answer: 1,
        explanation:
          "The Sahara covers roughly 9.2 million km² of North Africa, making it the largest hot desert on Earth."
      },
      {
        question: "Mount Everest sits on the border of Nepal and which country?",
        options: ["India", "Bhutan", "China", "Pakistan"],
        answer: 2,
        explanation:
          "Everest's summit is on the border between Nepal and the Tibet Autonomous Region of China."
      },
      {
        question: "Which ocean is the largest by surface area?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        answer: 3,
        explanation:
          "The Pacific covers about 165 million km² — larger than all of Earth's land area combined."
      }
    ]
  },
  {
    id: "science",
    name: "Science & Nature",
    description: "Space, biology, chemistry and the body.",
    accent: "#8bffb0",
    questions: [
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Mercury"],
        answer: 1,
        explanation:
          "Iron oxide on the surface gives Mars its rusty colour — and its nickname."
      },
      {
        question: "What is the chemical symbol for gold?",
        options: ["Gd", "Go", "Au", "Ag"],
        answer: 2,
        explanation:
          "Au comes from the Latin word aurum. Ag, for comparison, is silver (argentum)."
      },
      {
        question: "How many bones are in the adult human body?",
        options: ["186", "206", "226", "246"],
        answer: 1,
        explanation:
          "Adults have 206 bones. Babies start with around 270, and many fuse as they grow."
      },
      {
        question: "Which gas do plants absorb during photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        answer: 2,
        explanation:
          "Plants take in carbon dioxide and water, using sunlight to make glucose and release oxygen."
      },
      {
        question: "What force keeps the planets in orbit around the Sun?",
        options: ["Magnetism", "Gravity", "Friction", "Tension"],
        answer: 1,
        explanation:
          "Gravity pulls the planets toward the Sun while their sideways motion keeps them from falling straight in."
      }
    ]
  },
  {
    id: "general",
    name: "General Knowledge",
    description: "A mixed bag of facts worth knowing.",
    accent: "#c792ff",
    questions: [
      {
        question: "How many players are on the field per team in a football (soccer) match?",
        options: ["9", "10", "11", "12"],
        answer: 2,
        explanation:
          "Eleven per side, including the goalkeeper — for a total of 22 players plus officials."
      },
      {
        question: "Which language has the most native speakers worldwide?",
        options: ["English", "Spanish", "Hindi", "Mandarin Chinese"],
        answer: 3,
        explanation:
          "Mandarin Chinese has around 940 million native speakers, more than any other language."
      },
      {
        question: "What does the abbreviation 'HTTP' stand for?",
        options: [
          "HyperText Transfer Protocol",
          "High Transfer Text Process",
          "Hyperlink Text Transport Program",
          "Host Transfer Type Protocol"
        ],
        answer: 0,
        explanation:
          "HyperText Transfer Protocol — the rules browsers and servers use to exchange web pages."
      },
      {
        question: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Leonardo da Vinci", "Michelangelo", "Pablo Picasso"],
        answer: 1,
        explanation:
          "Leonardo da Vinci began the portrait around 1503; it now hangs in the Louvre in Paris."
      },
      {
        question: "How many sides does a hexagon have?",
        options: ["5", "6", "7", "8"],
        answer: 1,
        explanation: "The prefix hexa- means six, so a hexagon has six sides and six angles."
      }
    ]
  }
];

/* ---------- Application state ---------- */
const state = {
  topic: null,
  index: 0,
  answers: [] // stores the selected option index per question
};

/* ---------- Element references ---------- */
const els = {
  screens: {
    topics: document.getElementById("screen-topics"),
    quiz: document.getElementById("screen-quiz"),
    results: document.getElementById("screen-results")
  },
  topicList: document.getElementById("topic-list"),
  quizTopic: document.getElementById("quiz-topic"),
  progressText: document.getElementById("quiz-progress-text"),
  progressTrack: document.querySelector(".progress-track"),
  progressBar: document.getElementById("progress-bar"),
  questionNumber: document.getElementById("question-number"),
  questionText: document.getElementById("question-text"),
  options: document.getElementById("options"),
  nextBtn: document.getElementById("next-btn"),
  quitBtn: document.getElementById("quit-btn"),
  retryBtn: document.getElementById("retry-btn"),
  homeBtn: document.getElementById("home-btn"),
  scoreRing: document.getElementById("score-ring"),
  scorePercent: document.getElementById("score-percent"),
  scoreValue: document.getElementById("score-value"),
  scoreMessage: document.getElementById("score-message"),
  reviewList: document.getElementById("review-list")
};

/* ---------- Helpers ---------- */
function showScreen(name) {
  Object.entries(els.screens).forEach(([key, node]) => {
    node.classList.toggle("is-active", key === name);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function totalQuestions() {
  return state.topic ? state.topic.questions.length : 0;
}

/* ---------- 1. Topic screen ---------- */
function renderTopics() {
  els.topicList.innerHTML = "";

  quizTopics.forEach((topic) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "topic-card";
    button.style.setProperty("--accent", topic.accent);
    button.innerHTML = `
      <span class="topic-icon" aria-hidden="true">${topic.name.charAt(0)}</span>
      <span class="topic-name">${topic.name}</span>
      <span class="topic-desc">${topic.description}</span>
      <span class="topic-count">${topic.questions.length} questions</span>
    `;
    button.addEventListener("click", () => startQuiz(topic));
    els.topicList.appendChild(button);
  });
}

/* ---------- 2. Quiz flow ---------- */
function startQuiz(topic) {
  state.topic = topic;
  state.index = 0;
  state.answers = new Array(topic.questions.length).fill(null);
  document.documentElement.style.setProperty("--accent", topic.accent);
  els.quizTopic.textContent = topic.name;
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const question = state.topic.questions[state.index];
  const total = totalQuestions();
  const selected = state.answers[state.index];

  els.questionNumber.textContent = `Question ${state.index + 1} of ${total}`;
  els.questionText.textContent = question.question;
  els.progressText.textContent = `${state.index + 1} / ${total}`;

  const percent = Math.round((state.index / total) * 100);
  els.progressBar.style.width = `${percent}%`;
  els.progressTrack.setAttribute("aria-valuenow", String(percent));

  // Options
  els.options.innerHTML = "";
  question.options.forEach((option, i) => {
    const label = document.createElement("button");
    label.type = "button";
    label.className = "option";
    label.setAttribute("role", "radio");
    label.setAttribute("aria-checked", String(selected === i));
    label.dataset.index = String(i);
    if (selected === i) label.classList.add("is-selected");
    label.innerHTML = `<span class="option-key">${String.fromCharCode(65 + i)}</span><span>${option}</span>`;
    label.addEventListener("click", () => selectOption(i));
    els.options.appendChild(label);
  });

  els.nextBtn.disabled = selected === null;
  els.nextBtn.textContent =
    state.index === total - 1 ? "Finish & see score" : "Next question →";
  els.nextBtn.focus({ preventScroll: true });
}

function selectOption(optionIndex) {
  state.answers[state.index] = optionIndex;

  [...els.options.children].forEach((node, i) => {
    const isSelected = i === optionIndex;
    node.classList.toggle("is-selected", isSelected);
    node.setAttribute("aria-checked", String(isSelected));
  });

  els.nextBtn.disabled = false;
}

function goNext() {
  if (state.answers[state.index] === null) return; // must answer first

  if (state.index < totalQuestions() - 1) {
    state.index += 1;
    renderQuestion();
  } else {
    showResults();
  }
}

/* ---------- 3. Results ---------- */
function calculateScore() {
  const questions = state.topic.questions;
  return questions.reduce(
    (score, question, i) => score + (state.answers[i] === question.answer ? 1 : 0),
    0
  );
}

function scoreMessage(score, total) {
  const ratio = score / total;
  if (ratio === 1) return "Perfect score — you are a certified BrainQuest champion.";
  if (ratio >= 0.8) return "Excellent work. Just a detail or two away from perfect.";
  if (ratio >= 0.6) return "Solid result. A quick review and you will have it nailed.";
  if (ratio >= 0.4) return "Not bad — check the review below and try again.";
  return "Everyone starts somewhere. The review below has the answers explained.";
}

function showResults() {
  const total = totalQuestions();
  const score = calculateScore();
  const percent = Math.round((score / total) * 100);

  els.scoreValue.textContent = `${score} / ${total}`;
  els.scorePercent.textContent = `${percent}%`;
  els.scoreRing.style.setProperty("--percent", `${percent}%`);
  els.scoreMessage.textContent = scoreMessage(score, total);

  // Review list
  els.reviewList.innerHTML = "";
  state.topic.questions.forEach((question, i) => {
    const chosen = state.answers[i];
    const isCorrect = chosen === question.answer;
    const item = document.createElement("li");
    item.className = `review-item ${isCorrect ? "is-correct" : "is-wrong"}`;
    item.innerHTML = `
      <div class="review-head">
        <span class="review-mark" aria-hidden="true">${isCorrect ? "✓" : "✗"}</span>
        <p class="review-question">${question.question}</p>
      </div>
      <p class="review-line">
        <span class="review-label">Your answer:</span>
        ${chosen === null ? "<em>Not answered</em>" : question.options[chosen]}
      </p>
      ${
        isCorrect
          ? ""
          : `<p class="review-line">
              <span class="review-label">Correct answer:</span>
              ${question.options[question.answer]}
            </p>`
      }
      <p class="review-explanation">${question.explanation}</p>
    `;
    els.reviewList.appendChild(item);
  });

  els.progressBar.style.width = "100%";
  els.progressTrack.setAttribute("aria-valuenow", "100");
  showScreen("results");
  els.retryBtn.focus({ preventScroll: true });
}

/* ---------- Events ---------- */
els.nextBtn.addEventListener("click", goNext);

els.quitBtn.addEventListener("click", () => {
  state.topic = null;
  state.index = 0;
  state.answers = [];
  document.documentElement.style.setProperty("--accent", "#f7df1e");
  showScreen("topics");
});

els.retryBtn.addEventListener("click", () => startQuiz(state.topic));

els.homeBtn.addEventListener("click", () => {
  state.topic = null;
  document.documentElement.style.setProperty("--accent", "#f7df1e");
  showScreen("topics");
});

// Keyboard shortcuts: 1–4 selects an answer, Enter continues
document.addEventListener("keydown", (event) => {
  if (!els.screens.quiz.classList.contains("is-active")) return;

  const optionCount = state.topic.questions[state.index].options.length;
  const numeric = Number(event.key);

  if (numeric >= 1 && numeric <= optionCount) {
    selectOption(numeric - 1);
  } else if (event.key === "Enter" && document.activeElement !== els.quitBtn) {
    event.preventDefault();
    if (!els.nextBtn.disabled) goNext();
  }
});

/* ---------- Boot ---------- */
renderTopics();
document.documentElement.style.setProperty("--accent", "#f7df1e");
