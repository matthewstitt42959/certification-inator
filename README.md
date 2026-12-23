# Certification-inator

A quiz app for IT certification exams, with an AI tutor beside every question. Built with React and Vite. It started as a GH-300 quiz and now holds several certs.

| Cert | Questions | Coverage |
|---|---|---|
| Python basics for AI-103 | 24 | Just enough Python to follow AI-103 code; not a certification |
| AI-103 Azure AI Apps and Agents Developer | 68 | All five skill areas, at least one question per objective |
| React and Next.js in your apps | 33 | The patterns in your own Next.js and Vite apps; not a certification |
| AB-100 Agentic AI Business Solutions Architect | 77 | All three skill areas, at least one question per objective |
| GH-300 GitHub Copilot | 40 | All topics |

Every pack covers its whole study guide. Exam outlines change, so check the study guide dates in each pack file.

## Run it

You need Node.js 22 or later.

```bash
npm install
cp .env.example .env   # then add your Anthropic API key
npm run dev
```

Open http://localhost:5173. The quiz works without an API key; only the tutor needs one. Get a key from the [Claude Console](https://platform.claude.com/). Tutor questions and doc searches are billed to that key.

This repo is public, so never commit `.env`. Git already ignores it.

## Modes

- **Full practice** and **Quick practice**: instant feedback, with the tutor.
- **Review**: missed questions, plus older ones due for a refresh. Each correct answer makes the next gap longer (1, 3, 7, 14, then 30 days). Questions you asked the tutor about come back the next day.
- **Mock exam**: no tutor, and no feedback until the end. It isn't timed.

Progress is saved in your browser, so it doesn't sync between devices.

## The tutor

The tutor sees the current question, and your answer once you give one. Before you answer it gives hints only. It can search Microsoft Learn, GitHub Docs, the Python docs and the React, Next.js and Vite docs, and links the pages it cites. It can still be wrong, so check anything important against the linked docs.

The backend is `server/tutor.js`. It runs inside `npm run dev` and `npm run preview`, which keeps the API key out of the browser. A static host serves the quiz without the tutor.

## Add a cert

Create `src/packs/<cert>.js` and list it in `src/packs/index.js`:

```js
export default {
  id: 'xx-000',          // saved progress uses this, so don't change it later
  code: 'XX-000',
  name: 'Certification name',
  passThreshold: 70,     // practice target, in percent
  note: 'Optional line for the home screen',
  questions: [
    {
      id: 1,             // unique in the pack; don't reuse or renumber
      category: 'Skill area',
      objective: 'Exact objective from the study guide',      // optional
      question: '...',
      code: '...',       // optional, shown under the question
      codeChoices: true, // optional, shows the choices as code
      choices: ['...', '...', '...', '...'],
      answer: 1,         // or [0, 2] for "choose two"
      explanation: '...',
      docs: { title: 'Page title', url: 'https://...' },      // optional
    },
  ],
}
```

`npm test` checks every pack. Write original questions from the public study guide; never copy real exam questions.
