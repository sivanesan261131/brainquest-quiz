# BrainQuest – Interactive Quiz System

A small, dependency-free quiz web app. Pick a topic, answer one question at a
time, and get a final score with a per-question review.

## Features

- **Topics** – four topics (JavaScript Fundamentals, World Geography, Science &
  Nature, General Knowledge), five questions each.
- **One question at a time** – the next question is shown only when the
  **Next question** button is clicked (or `Enter` is pressed).
- **Scoring** – the final score is calculated after the last question is
  attempted and shown as `score / total` plus a percentage.
- **Review** – every question is listed with your answer, the correct answer and
  a short explanation.
- **Keyboard support** – `1`–`4` select an option, `Enter` continues.

## Project structure

```
index.html        Markup for the topic, quiz and results screens
styles.css        All styling (responsive, dark theme)
app.js            Quiz data (JavaScript arrays) and application logic
CONTRIBUTING.md   How team members add questions and open pull requests
```

## Quiz data

All questions and answers are stored in a single JavaScript array, `quizTopics`,
near the top of `app.js`:

```js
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
        answer: 2, // index into options
        explanation: "const locks the binding itself."
      }
      // ...
    ]
  }
];
```

Each topic has a `questions` array, and each question object holds the prompt,
its `options` array, the `answer` as an index into that array, and an
`explanation`.

## Running locally

The app is static, so any static file server works. For example:

```bash
python3 -m http.server 3000
```

Then open <http://localhost:3000>. You can also just open `index.html`
directly in a browser.

## Deploying to Vercel

The project is a plain static site with no build step. On Vercel, import the
repository and keep the framework preset on **Other** with the output directory
left as the repository root — no configuration file is required. Pushes to
`main` redeploy automatically, and each Pull Request gets its own preview URL.

## Contributing

Team members: read [CONTRIBUTING.md](CONTRIBUTING.md) before your first change.
It covers cloning, the branch → commit → push → Pull Request workflow, and the
exact shape of a quiz question.

## How the flow works

1. `renderTopics()` builds the topic cards from `quizTopics`.
2. `startQuiz(topic)` resets the state (`index = 0`, empty `answers` array).
3. `renderQuestion()` renders the current question and its options.
4. Clicking an option calls `selectOption()`, which records the choice in
   `state.answers` and enables the **Next question** button.
5. `goNext()` (bound to the button's `click` event) advances `state.index`, or
   calls `showResults()` after the last question.
6. `calculateScore()` compares `state.answers` with each question's `answer`
   and `showResults()` renders the final score.
