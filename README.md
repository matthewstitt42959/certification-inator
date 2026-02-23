# GitHub Copilot Cert Prep

A browser-based quiz app to help you study for the **GitHub Copilot** certification exam (GH-300). Built with React + Vite.

---

## Features

- **40 practice questions** covering all major exam topic areas
- **Full Quiz** mode — all 40 questions in order
- **Quick Practice** mode — 20 randomly selected questions
- Instant feedback with correct/incorrect highlighting after each answer
- Detailed **explanations** for every question
- **Results screen** with score, pass/fail indicator, and stats breakdown
- **Review mode** — revisit every question with your answers highlighted
- Pass threshold set at **70%** to match the real exam

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (included with Node.js)

### Install & Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open your browser to `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Topics Covered

| Topic Area | Description |
|---|---|
| Features & Capabilities | What Copilot does, inline completions, Copilot Chat, CLI |
| Plans & Access | Individual, Business, Enterprise differences; seat management |
| Responsible AI & Privacy | Data usage, training opt-out, developer accountability |
| Security | Public code filter, secret detection, licensing concerns |
| Productivity & Workflow | Effective usage patterns, keyboard shortcuts, suggestion cycling |
| Policy & Administration | Org-level controls, enabling/disabling features, roles |
| Prompt Engineering | Zero-shot prompting, writing effective prompts, context |
| Agents & Extensions | @workspace, @vscode, Copilot Extensions, participants |
| Concepts & Terminology | Context window, code completion, LLMs |
| Copilot on GitHub.com | Enterprise integration, knowledge bases, PR experience |

---

## Exam Reference

The GitHub Copilot certification (GH-300) tests knowledge across these broad areas:

- **Responsible AI** — Understanding limitations, bias, and ethical use
- **GitHub Copilot features** — Plans, capabilities, and IDE integrations
- **Developer productivity** — How to work effectively with AI assistance
- **Privacy and security** — Data handling, policies, and best practices
- **Administration** — Managing Copilot at the organization level

The passing score for the real exam is **70%**.

More information: [GitHub Certifications](https://resources.github.com/learn/certifications/)

---

## Project Structure

```
copilot-cert-quiz/
├── src/
│   ├── App.jsx          # Main app — all screens and quiz logic
│   ├── questions.js     # Question bank (40 questions + answers)
│   └── index.css        # Dark GitHub-themed styles
├── index.html
├── vite.config.js
└── package.json
```

---

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 6](https://vitejs.dev/)
