# GCSE.Learn

A GCSE revision site for students aged 14–16: notes, 1,000+ exam-style questions, spaced-repetition flashcards, quizzes, past papers, progress tracking, an exam countdown and a revision planner. Built with Next.js (App Router), TypeScript, Tailwind CSS v4, Radix, cmdk, dnd-kit and Framer Motion. It deploys on Vercel with no configuration.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # what Vercel runs
```

## How the content works

Everything a student sees comes from files in `content/` and `config/`. **Adding a topic, note, deck or paper never needs a code change.** Push the file and the next build publishes it.

| What | Where | Format |
| --- | --- | --- |
| Subjects, boards, papers, topics | `content/subjects/<subject>/subject.json` | JSON |
| Revision notes | `content/notes/<subject>/<board>/<topic>.mdx` | MDX |
| Flashcards (quizzes are built from these) | `content/flashcards/<subject>/<board or all>/<topic>.json` | JSON |
| Exam-style questions | `content/questions/<subject>/<board or all>/<topic>.json` | JSON |
| Generated maths questions | `lib/generators/maths.ts` | TypeScript templates |
| Past paper catalogue | `content/papers/<board>/<subject>.json` | JSON |
| Exam dates (update yearly) | `config/exams.ts` | TypeScript |

Use the folder name `all` instead of a board id when something suits every board (maths topics are the same on all four).

### Add a subject

Create `content/subjects/<id>/subject.json`:

```json
{
  "id": "history",
  "name": "History",
  "icon": "Landmark",
  "group": "humanities",
  "order": 7,
  "boards": {
    "aqa": {
      "specCode": "8145",
      "specUrl": "https://www.aqa.org.uk/8145",
      "examNote": "Two papers…",
      "papers": [
        { "id": "paper-1", "name": "Paper 1: Understanding the modern world", "topics": [
          { "id": "germany-1890-1945", "title": "Germany, 1890–1945: Democracy and dictatorship", "specRef": "AA" }
        ] }
      ]
    }
  }
}
```

The `icon` must be one of the names in `lib/icons.tsx`. Give the subject a colour by adding `--subject-<id>` in `app/globals.css`.

### Add revision notes

Create `content/notes/<subject>/<board>/<topic-id>.mdx`. Every `##` heading becomes an "On this page" link. These components are available:

```mdx
---
title: Cell biology
summary: One sentence shown under the title.
---

## A section

<KeyTerms>
  <Term name="Osmosis">The diffusion of water…</Term>
</KeyTerms>

<WorkedExample title="Finding the real size of a cell">
  <Step>First step…</Step>
  <Step>Second step…</Step>
</WorkedExample>

<CommonMistake>What students often get wrong.</CommonMistake>
<ExamTip>What examiners look for.</ExamTip>
```

In MDX, write a less-than sign as `\<`.

### Add flashcards

```json
[{ "id": "bio-cb-1", "front": "What do ribosomes do?", "back": "Make proteins." }]
```

Card ids must be unique across the site, because they key each student's review schedule. Any deck with four or more cards automatically gets a quiz.

### Add exam-style questions

```json
[{
  "id": "b-cb-2", "tier": "both", "difficulty": 2, "calculator": true,
  "parts": [{
    "text": "The image is 12 mm… Calculate the real length in µm.",
    "answer": "30 µm",
    "marks": 3,
    "markScheme": ["M1 12 ÷ 400", "M1 0.03 mm", "A1 30 µm"]
  }],
  "solution": ["Optional worked steps"]
}]
```

**Each mark-scheme line is worth one mark**, and `marks` must equal the number of lines. Students tick each line they earned. Write original questions: real exam questions are the boards' copyright.

To add generated maths questions, add a template to `lib/generators/maths.ts`. The answer and mark scheme are computed from the same numbers as the question, so every version is correct.

### Add past paper links

Edit or add `content/papers/<board>/<subject>.json` (see `scripts/write_papers.py`). Papers link to the board's official past-paper page; the site never hosts copyrighted papers.

### Update exam dates

Edit `config/exams.ts` once a year. Nothing else hard-codes a date.

## Progress and accounts

All progress (ratings, flashcard schedules, scores, plans, streak) goes through `lib/storage.ts`, which uses `localStorage` today. To add accounts and sync, write a `SupabaseAdapter` with the same `get`, `set`, `remove` and `subscribe` methods and return it from `getStorage()`. No component needs to change.

## Design

The look follows the Slush style the client chose (styles.refero.design): 1px black outlines, no shadows, pastel colour bands, round pill buttons, a heavy display face (Bowlby One) for headlines paired with sticker clusters, and a black marquee band. Tokens live in `app/globals.css`, and `/design` shows them all.

- **UI/UX Pro Max** guided the accessibility and UX rules: 44px touch targets, visible focus, reduced motion, deep-linked tabs, 68-character notes, a non-drag alternative for the planner, and no colour-only cues.
- **Frontend Design** guided type and restraint: one bold element per page, and structure that carries meaning.
- **21st.dev references**, restyled to our tokens: Mobile Navigation Tabs (@shadcnui-blocks), Tab bar (@xevrion), Multi-Step Setup Wizard (@olewandowski1), Segmented Progress Questionnaire (@sean0205), Tabs (@haassiib), Table of Contents (@mohammadshehadeh), Role Filter Chips (@cnippet-dev), Chip Group (@kuratlielia), Spaced Repetition Flashcards (@klyv-ui), Flashcard Deck (@infiniterraetincelle) and Command Palette (@ebnsina).

## Accessibility

WCAG 2.2 AA is the target. That means semantic landmarks and headings, a skip link, keyboard access everywhere (Ctrl/Cmd+K search; Space and 1–4 in flashcards; 1–4 and Enter in quizzes), visible focus rings, `prefers-reduced-motion` respected, a dyslexia-friendly font option (Lexend), and light and dark themes.
