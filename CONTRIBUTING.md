# Contributing to BrainQuest

BrainQuest is a plain static site: `index.html`, `styles.css`, `app.js`. No
build step, no dependencies, no framework. If you can edit a text file, you can
contribute.

## 1. One-time setup

```bash
git clone https://github.com/sivanesan261131/brainquest-quiz.git
cd brainquest-quiz
```

Check it runs by opening `index.html` in a browser, or serve it locally:

```bash
python3 -m http.server 3000
```

Then open <http://localhost:3000>.

Set your git identity once (use the email on your GitHub account):

```bash
git config user.name "Your Name"
git config user.email "you@example.com"
```

## 2. The workflow: branch -> commit -> push -> Pull Request

Never commit straight to `main`. Every change goes through a Pull Request.

```bash
git checkout main
git pull                              # get the latest main
git checkout -b add-history-questions # short descriptive branch name
# ... edit files ...
git add app.js
git commit -m "Add 5 history questions"
git push -u origin add-history-questions
```

GitHub prints a link to open the Pull Request. Open it, describe what you
changed, and ask for review. Once the PR is merged, update your local copy:

```bash
git checkout main
git pull
```

Good branch names: `add-history-questions`, `fix-score-rounding`,
`style-mobile-results`. Avoid `test` or `my-changes`.

## 3. Where the quiz content lives

Everything is in the `quizTopics` array at the top of `app.js`. One topic looks
like this:

```js
{
  id: "history",
  name: "World History",
  description: "Empires, revolutions and turning points.",
  accent: "#ff9f5a",
  questions: [
    {
      question: "In which year did the Berlin Wall fall?",
      options: ["1987", "1989", "1991", "1993"],
      answer: 1,
      explanation:
        "The wall was opened on 9 November 1989 after mass protests across East Germany."
    }
  ]
}
```

Rules for a new question:

- **`options`** – exactly four short answers.
- **`answer`** – a **0-based index** into `options`. `0` is the first option,
  `1` is the second, and so on. `answer: 1` above means `"1989"`.
- **`explanation`** – one or two plain sentences explaining *why*. No Markdown,
  no backticks, no asterisks: it is rendered as plain text.
- Every option must be different, and only one may be correct.
- If you change the number of questions per topic, update the line in
  `index.html` that says "Each topic has 5 questions".

The `accent` colour tints that topic's whole screen. Reuse an existing accent or
pick a bright hex colour that reads well on the dark background.

## 4. Before opening the PR

- Play the whole topic through once: pick answers, hit **Next question** through
  to the results screen, check the score, the review list, and **Retry**.
- Check the browser console has no errors.
- If you touched `styles.css`, also check a narrow window (~360 px wide) and
  confirm there is no horizontal scrolling.
- Keep PRs small: one topic of questions, or one focused fix, per PR.

## 5. Style

- 2-space indentation, double quotes, semicolons — match the existing file.
- No new dependencies, no build tools, no frameworks. This project stays
  dependency-free.
- Keep behaviour in `app.js`, markup in `index.html`, presentation in
  `styles.css`. No inline styles in `index.html`.

## 6. Deployment

`main` is the deploy branch. Any host connected to this repository (Vercel) will
redeploy automatically on merge. Preview deployments from Pull Requests show the
change before it goes live, so never merge a PR you have not opened the preview
for.

## 7. Questions

Open an issue, or ask in the team chat. Nobody is expected to get the git
commands right the first time.
