const questions = [
  // ── Features & Capabilities ──────────────────────────────────────────────
  {
    id: 1,
    category: "Features & Capabilities",
    question:
      "Which of the following is the primary function of GitHub Copilot?",
    choices: [
      "Running automated CI/CD pipelines",
      "Providing AI-powered code suggestions and completions",
      "Managing GitHub repository permissions",
      "Scanning repositories for security vulnerabilities",
    ],
    answer: 1,
    explanation:
      "GitHub Copilot is an AI pair programmer that provides code suggestions and completions in real time as you type, powered by large language models trained on public code.",
  },
  {
    id: 2,
    category: "Features & Capabilities",
    question:
      "GitHub Copilot can generate code suggestions based on which of the following inputs? (Choose the best answer)",
    choices: [
      "Only natural language comments",
      "Only the function signature on the current line",
      "Natural language comments, code context, and existing code patterns",
      "Only previously committed code in the repository",
    ],
    answer: 2,
    explanation:
      "Copilot uses the surrounding context — including comments, function signatures, variable names, and open files — to generate relevant suggestions.",
  },
  {
    id: 3,
    category: "Features & Capabilities",
    question: "What is GitHub Copilot Chat primarily designed to do?",
    choices: [
      "Replace pull request reviews with automated AI reviews",
      "Allow developers to have a conversational dialogue with an AI to get code explanations, debugging help, and suggestions",
      "Automatically merge pull requests when tests pass",
      "Monitor repository activity and send Slack notifications",
    ],
    answer: 1,
    explanation:
      "GitHub Copilot Chat is a conversational interface that lets developers ask questions, get explanations, debug code, and receive suggestions through natural language interaction.",
  },
  {
    id: 4,
    category: "Features & Capabilities",
    question:
      "Which of the following IDEs natively supports GitHub Copilot as an official extension?",
    choices: [
      "Visual Studio Code and JetBrains IDEs",
      "Sublime Text and Atom",
      "Eclipse only",
      "Notepad++ only",
    ],
    answer: 0,
    explanation:
      "GitHub Copilot officially supports Visual Studio Code, Visual Studio, JetBrains IDEs (IntelliJ, PyCharm, etc.), Neovim, and GitHub.com. VS Code and JetBrains are among the most commonly referenced in exam questions.",
  },
  {
    id: 5,
    category: "Features & Capabilities",
    question:
      "What does GitHub Copilot use as the foundational technology behind its code suggestions?",
    choices: [
      "A rule-based expert system of programming patterns",
      "A large language model (LLM) trained on publicly available code",
      "A database of Stack Overflow answers",
      "Static analysis combined with template matching",
    ],
    answer: 1,
    explanation:
      "GitHub Copilot is powered by large language models (LLMs) — specifically OpenAI Codex and successor models — trained on a large corpus of publicly available code from GitHub and other sources.",
  },
  {
    id: 6,
    category: "Features & Capabilities",
    question:
      "Which GitHub Copilot feature allows you to ask questions about a specific block of code you have highlighted?",
    choices: [
      "Copilot Inline Suggestions",
      "Copilot Chat with code selection context",
      "Copilot Labs",
      "Copilot CLI",
    ],
    answer: 1,
    explanation:
      "In Copilot Chat you can highlight code and ask questions about it directly. Copilot uses the selected code as context to give targeted explanations, refactoring suggestions, or test generation.",
  },
  {
    id: 7,
    category: "Features & Capabilities",
    question: "What is GitHub Copilot CLI used for?",
    choices: [
      "Managing GitHub Actions workflows from the browser",
      "Providing AI-assisted shell command suggestions and explanations in the terminal",
      "Linting code before committing",
      "Generating deployment scripts automatically",
    ],
    answer: 1,
    explanation:
      "GitHub Copilot in the CLI (gh copilot) helps you with shell commands — it can suggest commands, explain what a command does, and fix commands, all from your terminal.",
  },
  {
    id: 8,
    category: "Features & Capabilities",
    question:
      "Which of the following slash commands is used in Copilot Chat to generate unit tests for selected code?",
    choices: ["/explain", "/fix", "/tests", "/doc"],
    answer: 2,
    explanation:
      "/tests asks Copilot Chat to generate unit tests for the selected or active code. /explain provides explanations, /fix suggests bug fixes, and /doc generates documentation comments.",
  },

  // ── Plans & Access ────────────────────────────────────────────────────────
  {
    id: 9,
    category: "Plans & Access",
    question:
      "Which GitHub Copilot plan is specifically designed for organizations that need centralized policy management and usage data?",
    choices: [
      "GitHub Copilot Individual",
      "GitHub Copilot Business",
      "GitHub Copilot Free",
      "GitHub Copilot Student",
    ],
    answer: 1,
    explanation:
      "GitHub Copilot Business gives organizations centralized policy controls, seat management, audit logs, and usage data — features not available in the Individual plan.",
  },
  {
    id: 10,
    category: "Plans & Access",
    question:
      "A company wants to prevent GitHub Copilot from suggesting code that matches public repositories. Which plan feature enables this?",
    choices: [
      "Code review automation",
      "Duplication detection filter (public code filter)",
      "SAML single sign-on enforcement",
      "IP allowlisting",
    ],
    answer: 1,
    explanation:
      "The duplication detection (public code) filter blocks suggestions that closely match publicly available code. It is available on Copilot Business and Enterprise plans and can be enforced by organization admins.",
  },
  {
    id: 11,
    category: "Plans & Access",
    question:
      "Which of the following users are eligible for a free GitHub Copilot subscription?",
    choices: [
      "All GitHub users automatically",
      "Verified students and maintainers of popular open source projects",
      "Only users who have contributed to GitHub repositories for more than a year",
      "Enterprise plan subscribers only",
    ],
    answer: 1,
    explanation:
      "GitHub offers free Copilot access to verified students through GitHub Education and to maintainers of popular open source projects on GitHub.",
  },
  {
    id: 12,
    category: "Plans & Access",
    question:
      "What is the role of a GitHub organization owner with respect to Copilot Business seats?",
    choices: [
      "They write AI model configurations",
      "They can assign or revoke Copilot seats for members",
      "They automatically receive unlimited Copilot access",
      "They can only view but not change seat assignments",
    ],
    answer: 1,
    explanation:
      "Organization owners (and billing managers) can assign Copilot Business seats to specific members or all members, and can revoke seats through the organization's Copilot settings.",
  },
  {
    id: 13,
    category: "Plans & Access",
    question:
      "GitHub Copilot Enterprise adds which capability on top of Copilot Business?",
    choices: [
      "Inline code completions in the editor",
      "Copilot Chat in the IDE",
      "Copilot Chat on GitHub.com with knowledge of your organization's codebase and documentation",
      "CLI command suggestions",
    ],
    answer: 2,
    explanation:
      "Copilot Enterprise includes everything in Business, plus Copilot Chat integrated into GitHub.com with the ability to index and reference your organization's own repositories and internal documentation.",
  },

  // ── Responsible AI & Privacy ──────────────────────────────────────────────
  {
    id: 14,
    category: "Responsible AI & Privacy",
    question:
      "By default, does GitHub Copilot (Business/Enterprise) use your private code to train the underlying AI model?",
    choices: [
      "Yes, all code is used automatically",
      "No, Business and Enterprise plans do not use prompts or suggestions to train the model by default",
      "Only code from public repositories is used",
      "Only test files are used for training",
    ],
    answer: 1,
    explanation:
      "For Copilot Business and Enterprise, GitHub does not use your prompts or generated suggestions to train the model. Individual plan users can opt out of training data sharing in settings.",
  },
  {
    id: 15,
    category: "Responsible AI & Privacy",
    question:
      "Which of the following is a documented limitation of GitHub Copilot that users should be aware of?",
    choices: [
      "It only works with Python",
      "It may generate code that contains bugs, security vulnerabilities, or outdated patterns",
      "It requires an internet connection for every keystroke",
      "It replaces the need for code review",
    ],
    answer: 1,
    explanation:
      "Copilot can generate plausible-looking but incorrect, insecure, or outdated code. GitHub explicitly recommends treating suggestions as a starting point and always reviewing them carefully.",
  },
  {
    id: 16,
    category: "Responsible AI & Privacy",
    question:
      "What should a developer do to use GitHub Copilot responsibly?",
    choices: [
      "Accept all suggestions without review to maximize productivity",
      "Review, test, and validate every suggestion before committing it",
      "Only use Copilot for non-critical projects",
      "Share all Copilot output with the team before using it",
    ],
    answer: 1,
    explanation:
      "Responsible use means always reviewing and testing Copilot suggestions. Developers remain accountable for the code they commit, regardless of whether AI assisted in writing it.",
  },
  {
    id: 17,
    category: "Responsible AI & Privacy",
    question:
      "An organization administrator wants to block GitHub Copilot usage entirely for a specific team. How can this be achieved?",
    choices: [
      "It cannot be blocked — Copilot is always on for all members",
      "By revoking Copilot seats for those team members in organization settings",
      "By changing the team's repository visibility to private",
      "By disabling GitHub Actions for that team",
    ],
    answer: 1,
    explanation:
      "Organization admins control Copilot access by assigning or revoking seats. Revoking a member's seat removes their Copilot access.",
  },
  {
    id: 18,
    category: "Responsible AI & Privacy",
    question:
      "Which of the following best describes the concept of 'prompt crafting' in the context of GitHub Copilot?",
    choices: [
      "Writing commit messages that Copilot can automatically apply",
      "Structuring comments and code context intentionally to guide Copilot toward better suggestions",
      "Configuring Copilot's AI model parameters",
      "Creating custom keyboard shortcuts for Copilot actions",
    ],
    answer: 1,
    explanation:
      "Prompt crafting (also called prompt engineering) means intentionally writing comments, function names, and surrounding code in a clear and specific way to give Copilot the context it needs to produce higher-quality suggestions.",
  },

  // ── Security ─────────────────────────────────────────────────────────────
  {
    id: 19,
    category: "Security",
    question:
      "GitHub Copilot has a built-in feature to reduce the risk of exposing sensitive data. What does it do?",
    choices: [
      "Automatically encrypts all code files",
      "Filters out prompts that appear to contain secrets like API keys before sending to the model",
      "Scans your entire repository for hardcoded passwords on every save",
      "Blocks file access if a secret is detected",
    ],
    answer: 1,
    explanation:
      "Copilot includes a prompt filter that detects when your code context appears to contain secrets (like API keys or tokens) and can suppress sending that context to the model, reducing the risk of accidental data exposure.",
  },
  {
    id: 20,
    category: "Security",
    question:
      "When using GitHub Copilot, who is ultimately responsible for the security of the code that is committed?",
    choices: [
      "GitHub, because Copilot generated the code",
      "The AI model provider",
      "The developer who writes and commits the code",
      "The organization's security team who reviews PRs",
    ],
    answer: 2,
    explanation:
      "The developer is always responsible for the code they commit. Copilot is a tool that assists but does not take responsibility — developers must review suggestions for security issues before committing.",
  },
  {
    id: 21,
    category: "Security",
    question:
      "GitHub Copilot suggestions could potentially reproduce code matching a public repository. Which setting helps address this concern?",
    choices: [
      "Enable 'Strict Mode' in VS Code settings",
      "Enable the public code duplication detection filter in Copilot settings",
      "Set the repository to private",
      "Disable Copilot for all file types",
    ],
    answer: 1,
    explanation:
      "The duplication detection filter (sometimes called the 'public code filter') blocks suggestions that closely match code from public repositories, helping reduce potential licensing concerns.",
  },

  // ── Productivity & Workflow ───────────────────────────────────────────────
  {
    id: 22,
    category: "Productivity & Workflow",
    question:
      "What is the recommended approach to get better GitHub Copilot suggestions?",
    choices: [
      "Write very short, vague function names",
      "Keep all code in a single large file",
      "Write descriptive comments, meaningful names, and provide clear context",
      "Disable other extensions in VS Code",
    ],
    answer: 2,
    explanation:
      "Clear, descriptive comments and meaningful variable/function names give Copilot better context, resulting in more accurate and relevant suggestions. Good code hygiene directly improves Copilot output.",
  },
  {
    id: 23,
    category: "Productivity & Workflow",
    question:
      "A developer wants to see alternative suggestions from GitHub Copilot instead of the first one shown. What should they do?",
    choices: [
      "Restart the IDE",
      "Use the keyboard shortcut to cycle through or open the Copilot suggestions panel",
      "Delete the comment and retype it",
      "Switch to a different file and back",
    ],
    answer: 1,
    explanation:
      "You can press Alt+] / Option+] to cycle to the next suggestion, Alt+[ / Option+[ for the previous one, or open the full Copilot suggestions panel (Ctrl+Enter / Cmd+Enter) to see multiple alternatives at once.",
  },
  {
    id: 24,
    category: "Productivity & Workflow",
    question:
      "GitHub Copilot can help with which of the following tasks beyond just writing new code?",
    choices: [
      "Explaining existing code, writing tests, generating documentation, and fixing bugs",
      "Only completing empty functions",
      "Only generating boilerplate for new files",
      "Only working with JavaScript files",
    ],
    answer: 0,
    explanation:
      "Copilot (especially with Chat) helps with a wide range of tasks: explaining code, suggesting fixes, writing unit tests, generating docstrings/comments, refactoring, and more.",
  },
  {
    id: 25,
    category: "Productivity & Workflow",
    question:
      "What keyboard shortcut accepts a GitHub Copilot inline suggestion in VS Code?",
    choices: ["Ctrl+Space", "Tab", "Enter", "Ctrl+Alt+A"],
    answer: 1,
    explanation:
      "Pressing Tab accepts the currently displayed Copilot inline suggestion in VS Code. Escape dismisses it.",
  },
  {
    id: 26,
    category: "Productivity & Workflow",
    question:
      "A developer is working on a Python function and wants Copilot to fill it in. Which approach is most effective?",
    choices: [
      "Write a one-word function name with no docstring",
      "Write the function signature plus a descriptive docstring or comment explaining the expected behavior",
      "Copy code from the internet and paste it as a comment",
      "Write the function body first, then let Copilot write the signature",
    ],
    answer: 1,
    explanation:
      "Providing a clear function signature along with a descriptive docstring or comment gives Copilot the most useful context to generate an accurate implementation.",
  },

  // ── Copilot in GitHub ─────────────────────────────────────────────────────
  {
    id: 27,
    category: "Copilot on GitHub.com",
    question:
      "Which GitHub Copilot plan includes Copilot Chat integrated into the GitHub.com pull request experience?",
    choices: [
      "Copilot Individual",
      "Copilot Business",
      "Copilot Enterprise",
      "Both Individual and Business",
    ],
    answer: 2,
    explanation:
      "Copilot Enterprise includes deep integration with GitHub.com, including Copilot Chat on pull requests, Copilot-powered code review suggestions, and the ability to index internal repositories for knowledge retrieval.",
  },
  {
    id: 28,
    category: "Copilot on GitHub.com",
    question:
      "What does 'Copilot knowledge bases' (Copilot Enterprise) allow organizations to do?",
    choices: [
      "Store Copilot API keys securely",
      "Index internal repositories and documentation so Copilot Chat can reference them when answering questions",
      "Export Copilot suggestions to a database",
      "Limit Copilot to only certain programming languages",
    ],
    answer: 1,
    explanation:
      "Copilot Enterprise knowledge bases let organizations index their own repos and wikis, enabling Copilot Chat on GitHub.com to answer questions with awareness of internal code and documentation.",
  },

  // ── Policy & Administration ───────────────────────────────────────────────
  {
    id: 29,
    category: "Policy & Administration",
    question:
      "As a GitHub organization admin, where do you manage GitHub Copilot policies such as the public code filter and Copilot Chat enablement?",
    choices: [
      "In each developer's personal GitHub settings",
      "In the organization's Copilot settings page under Policies",
      "In the repository's CODEOWNERS file",
      "In the GitHub Actions workflow YAML",
    ],
    answer: 1,
    explanation:
      "Organization-level Copilot policies — including the public code filter, Copilot Chat access, and Copilot in the CLI — are managed in the organization's Settings > Copilot > Policies page.",
  },
  {
    id: 30,
    category: "Policy & Administration",
    question:
      "What happens to a developer's Copilot access when an organization admin removes their seat?",
    choices: [
      "They keep access until the end of the billing cycle",
      "They immediately lose access to Copilot features",
      "They are automatically downgraded to the free plan",
      "Their IDE extension must be manually uninstalled",
    ],
    answer: 1,
    explanation:
      "Removing a seat revokes that developer's Copilot access immediately. They will see Copilot features become unavailable in their IDE without any additional action required.",
  },
  {
    id: 31,
    category: "Policy & Administration",
    question:
      "Which role can enable or disable GitHub Copilot for an entire GitHub organization?",
    choices: [
      "Repository maintainer",
      "Team member",
      "Organization owner or billing manager",
      "Any member with write access",
    ],
    answer: 2,
    explanation:
      "Only organization owners and billing managers have the permissions to manage Copilot subscriptions, assign seats, and configure organization-wide policies.",
  },

  // ── Prompt Engineering ────────────────────────────────────────────────────
  {
    id: 32,
    category: "Prompt Engineering",
    question:
      "What is 'zero-shot prompting' in the context of using GitHub Copilot Chat?",
    choices: [
      "Asking Copilot to generate code without any examples in the prompt",
      "Running Copilot without an internet connection",
      "Providing Copilot with zero permissions to read files",
      "Using Copilot only with empty files",
    ],
    answer: 0,
    explanation:
      "Zero-shot prompting means giving Copilot a task description with no examples, relying on its pre-trained knowledge. Few-shot prompting, by contrast, includes examples in the prompt to guide output.",
  },
  {
    id: 33,
    category: "Prompt Engineering",
    question:
      "Which of the following is the best example of an effective Copilot Chat prompt?",
    choices: [
      "'fix this'",
      "'make it faster'",
      "'Refactor this function to use async/await instead of callbacks, and add error handling for network failures'",
      "'do something'",
    ],
    answer: 2,
    explanation:
      "Effective prompts are specific about what should be changed and why. Vague prompts like 'fix this' give Copilot insufficient context to produce useful results.",
  },
  {
    id: 34,
    category: "Prompt Engineering",
    question:
      "When asking GitHub Copilot Chat to explain code, which approach gives the best results?",
    choices: [
      "Paste the code into the chat without any question",
      "Select the relevant code in the editor and use /explain or ask a specific question about it",
      "Describe the code in natural language without sharing it",
      "Ask Copilot to read the entire repository at once",
    ],
    answer: 1,
    explanation:
      "Selecting the specific code and using /explain (or asking a targeted question) gives Copilot the exact context it needs. Sharing the code directly is better than only describing it.",
  },

  // ── Agents & Extensions ───────────────────────────────────────────────────
  {
    id: 35,
    category: "Agents & Extensions",
    question:
      "What is a GitHub Copilot Extension (formerly called a 'plugin')?",
    choices: [
      "An IDE theme that matches GitHub's design",
      "A third-party integration that adds domain-specific skills or data sources to Copilot Chat",
      "A GitHub Action that runs Copilot automatically on PRs",
      "A browser add-on for GitHub.com",
    ],
    answer: 1,
    explanation:
      "Copilot Extensions allow third-party developers to integrate their tools, data sources, or services into Copilot Chat, extending its capabilities with domain-specific knowledge (e.g., Datadog, Sentry, Azure).",
  },
  {
    id: 36,
    category: "Agents & Extensions",
    question:
      "In GitHub Copilot Chat, what does the '@workspace' participant (agent) do?",
    choices: [
      "Sends messages to your entire team workspace on Slack",
      "Limits Copilot's response to official GitHub documentation only",
      "Gives Copilot Chat awareness of your entire local project/workspace so it can answer questions about it",
      "Automatically commits Copilot suggestions to the workspace",
    ],
    answer: 2,
    explanation:
      "@workspace in VS Code's Copilot Chat tells Copilot to index and use your local workspace files as context, enabling it to answer questions about your specific project structure and code.",
  },
  {
    id: 37,
    category: "Agents & Extensions",
    question: "What does the '@vscode' participant in Copilot Chat help with?",
    choices: [
      "Pushing code to GitHub",
      "Asking questions about VS Code itself — settings, commands, extensions, and editor features",
      "Creating GitHub Actions workflows",
      "Generating README files",
    ],
    answer: 1,
    explanation:
      "@vscode specializes in VS Code-specific questions. You can ask it how to configure settings, find commands, or use editor features.",
  },

  // ── Misc / Conceptual ─────────────────────────────────────────────────────
  {
    id: 38,
    category: "Concepts & Terminology",
    question:
      "The term 'code completion' in the context of GitHub Copilot refers to:",
    choices: [
      "Finishing a full software project automatically",
      "Automatically running and passing all tests",
      "AI-generated suggestions that complete code as the developer types",
      "A GitHub feature that closes issues when code is merged",
    ],
    answer: 2,
    explanation:
      "Code completion refers to Copilot's inline suggestion feature — it predicts and auto-completes code as you type, similar to autocomplete but powered by AI.",
  },
  {
    id: 39,
    category: "Concepts & Terminology",
    question:
      "What is meant by 'context window' when discussing GitHub Copilot?",
    choices: [
      "The physical size of the IDE window on screen",
      "The amount of surrounding code and text that Copilot can see and use to generate suggestions",
      "The number of open browser tabs",
      "The maximum number of files in a repository",
    ],
    answer: 1,
    explanation:
      "The context window is the amount of text (code, comments, file content) that the AI model can process at once. Copilot uses the content within its context window — nearby code, open files — to inform suggestions.",
  },
  {
    id: 40,
    category: "Concepts & Terminology",
    question:
      "Which statement about GitHub Copilot and copyright is most accurate according to GitHub's documentation?",
    choices: [
      "All Copilot suggestions are in the public domain",
      "GitHub guarantees that Copilot suggestions are free of copyright issues",
      "Developers should review suggestions and are responsible for ensuring code they commit complies with applicable licenses",
      "Copilot never outputs code similar to any existing open source code",
    ],
    answer: 2,
    explanation:
      "GitHub does not guarantee that suggestions are free of copyright claims. Developers are responsible for reviewing suggestions and ensuring their code complies with relevant licenses. The public code filter can reduce (but not eliminate) the risk.",
  },
];

export default {
  id: 'gh-300',
  code: 'GH-300',
  name: 'GitHub Copilot',
  passThreshold: 70,
  questions,
}
