// AB-100, based on the skills measured as of January 11, 2027:
// https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-100
// `objective` is the study guide's wording. Every answer is supported by its `docs` page.

const LEARN = 'https://learn.microsoft.com/en-us'

const DOCS = {
  agentStrategy: { title: 'AI agent adoption strategy', url: `${LEARN}/azure/cloud-adoption-framework/ai-agents/executive-strategy` },
  agentReadiness: { title: 'Organizational readiness for AI agents', url: `${LEARN}/azure/cloud-adoption-framework/ai-agents/organizational-readiness` },
  aiAdoption: { title: 'AI adoption (Cloud Adoption Framework)', url: `${LEARN}/azure/cloud-adoption-framework/ai/strategy` },
  coe: { title: 'Establish an AI Center of Excellence', url: `${LEARN}/azure/cloud-adoption-framework/ai/center-of-excellence` },
  grounding: { title: 'Grounding data design for AI workloads', url: `${LEARN}/azure/well-architected/ai/grounding-data-design` },
  foundryIq: { title: 'What is Foundry IQ?', url: `${LEARN}/azure/foundry/agents/concepts/what-is-foundry-iq` },
  rag: { title: 'Retrieval augmented generation and indexes', url: `${LEARN}/azure/foundry/concepts/retrieval-augmented-generation` },
  training: { title: 'Training in Microsoft Foundry', url: `${LEARN}/azure/foundry/fine-tuning/overview` },
  addAgents: { title: 'Add other agents overview (Copilot Studio)', url: `${LEARN}/microsoft-copilot-studio/authoring-add-other-agents` },
  multiAgent: { title: 'Multi-agent orchestration patterns (Copilot Studio)', url: `${LEARN}/microsoft-copilot-studio/guidance/multi-agent-patterns` },
  d365: { title: 'Agents, Copilot, and AI capabilities in Dynamics 365 apps', url: `${LEARN}/dynamics365/copilot/ai-get-started` },
  knowledgeSettings: { title: 'Configure knowledge source settings', url: `${LEARN}/microsoft-copilot-studio/knowledge-source-settings` },
  knowledge: { title: 'Knowledge sources summary', url: `${LEARN}/microsoft-copilot-studio/knowledge-copilot-studio` },
  agentTypes: { title: 'Compare declarative and custom engine agents', url: `${LEARN}/plugins/agents-overview` },
  promptLibrary: { title: 'Get started with prompt library', url: `${LEARN}/microsoft-copilot-studio/prompt-library` },
  prompting: { title: 'Prompt engineering techniques', url: `${LEARN}/azure/foundry/openai/concepts/prompt-engineering` },
  savings: { title: 'Monitor time and cost savings for agents', url: `${LEARN}/microsoft-copilot-studio/analytics-cost-savings` },
  router: { title: 'What is model router?', url: `${LEARN}/azure/foundry/openai/concepts/model-router` },
}

const PLAN = 'Plan AI-powered business solutions'

const questions = [
  // ── Analyze requirements ────────────────────────────────────────────────
  {
    id: 1,
    category: PLAN,
    objective: 'Assess the use of agents in task automation, data analytics, and decision-making',
    question:
      'A finance team routes every incoming invoice to an approver by looking up the vendor code in a fixed table. The rules rarely change. They ask you to design an AI agent for it. What should you recommend?',
    choices: [
      'An autonomous agent that reasons about each invoice and picks the approver',
      'A retrieval-augmented generation (RAG) assistant grounded in the vendor table',
      'Rule-based automation, such as a Power Automate flow',
      'A multi-agent solution with separate lookup and routing agents',
    ],
    answer: 2,
    explanation:
      'The task is structured and predictable, so it needs no AI reasoning. Fixed rules are cheaper and behave the same way every time. RAG answers questions but does not route anything, and an agent adds cost and risk for no benefit.',
    docs: DOCS.agentStrategy,
  },
  {
    id: 2,
    category: PLAN,
    objective: 'Review data for grounding, including accuracy, relevance, timeliness, cleanliness, and availability',
    question:
      'A support agent retrieves from a search index of product manuals. Users report that it still quotes procedures from manuals that were withdrawn last month. The source library is correct. What is the best fix?',
    choices: [
      'Improve index maintenance so that updates and deletions reach the index, for example by rebuilding it',
      'Fine-tune the model on the current manuals',
      'Switch to a larger model with stronger reasoning',
      'Add an instruction telling the agent to ignore outdated manuals',
    ],
    answer: 0,
    explanation:
      'This is a timeliness problem: the index is stale, although the source is right. Rebuilding the index makes sure deletions and updates are handled. A bigger model or a new instruction still receives the withdrawn text, and fine-tuning is not the way to supply current facts.',
    docs: DOCS.grounding,
  },
  {
    id: 3,
    category: PLAN,
    objective: 'Organize business solution data to be available for other AI systems',
    question:
      'Four agents built by different teams, some in Microsoft Foundry and one in Copilot Studio, need the same policy content from SharePoint and Azure Blob Storage. Each user must see only what they are allowed to see. Which design fits best?',
    choices: [
      'Give each agent its own copy of the documents and its own index',
      'Paste the policies into the instructions of each agent',
      'Export the content to a public website that all four agents can search',
      'Create one Foundry IQ knowledge base over those sources and connect the agents to it',
    ],
    answer: 3,
    explanation:
      'A Foundry IQ knowledge base can span several sources, be shared by multiple agents (Copilot Studio included), and enforce user permissions at query time. Separate copies drift apart, long instructions do not scale, and a public site removes the access control.',
    docs: DOCS.foundryIq,
  },

  // ── Design overall AI strategy ──────────────────────────────────────────
  {
    id: 4,
    category: PLAN,
    objective: 'Implement the AI adoption process from the Cloud Adoption Framework for Azure',
    question:
      'You use the Cloud Adoption Framework to choose which AI agent ideas to fund first. Which three factors should guide the prioritization? (Choose three.)',
    choices: [
      'Business impact',
      'Number of AI models used',
      'User desirability',
      'Technical feasibility',
      'Age of the system being replaced',
    ],
    answer: [0, 2, 3],
    explanation:
      'The framework weighs business impact, user desirability and technical feasibility. An idea can score well on value and still fail because nobody wants to use it, or because a wrong action would be hard to undo.',
    docs: DOCS.agentReadiness,
  },
  {
    id: 5,
    category: PLAN,
    objective: 'Design the strategy for building AI and agents in business solutions',
    question:
      'A company wants help with sales work. A prebuilt Microsoft agent already meets its stated requirements. An architect proposes building a custom agent on Azure infrastructure for "maximum flexibility". Which principle from Microsoft\'s adoption guidance applies?',
    choices: [
      'Always build custom agents so that the company owns the code',
      'Choose the solution that meets the requirements with the least operational responsibility',
      'Choose the platform with the most customization in case requirements change',
      'Standardize on a single AI platform for every use case',
    ],
    answer: 1,
    explanation:
      'More customization brings more engineering and operational ownership. Start with a prebuilt solution when it meets the need, and move toward Copilot Studio, Foundry or Azure infrastructure only when the requirements call for it.',
    docs: DOCS.aiAdoption,
  },
  {
    id: 6,
    category: PLAN,
    objective: 'Design a multi-agent solution by using platforms such as Microsoft Copilot, Copilot Studio, and Microsoft Foundry',
    question:
      'In Copilot Studio, an HR agent needs a payroll capability. The payroll team will own it, release it on its own schedule, and let other agents reuse it. What should you design?',
    choices: [
      'A child agent inside the HR agent',
      'A new topic inside the HR agent',
      'A separate connected agent owned by the payroll team',
      'A longer set of instructions in the HR agent',
    ],
    answer: 2,
    explanation:
      'Separate ownership, an independent lifecycle and reuse all point to a connected agent. Child agents suit one team managing one solution, with no need to publish or reuse the part separately. The trade-off is extra latency and more to test and govern.',
    docs: DOCS.addAgents,
  },
  {
    id: 7,
    category: PLAN,
    objective: 'Develop the use cases for prebuilt agents in the solution',
    question:
      'A sales team using Dynamics 365 spends hours researching new leads and deciding which ones are worth pursuing. Which prebuilt agent matches this use case?',
    choices: [
      'Sales Qualification Agent',
      'Case Management Agent',
      'Customer Intent Agent',
      'Scheduling Operations Agent',
    ],
    answer: 0,
    explanation:
      'The Sales Qualification Agent researches leads, judges whether they are a good fit and can send outreach emails. Case Management handles service cases, Customer Intent identifies why customers make contact, and Scheduling Operations helps dispatchers optimize resource schedules.',
    docs: DOCS.d365,
  },
  {
    id: 8,
    category: PLAN,
    objective: 'Define the solution rules and constraints when building AI components with Copilot Studio, Microsoft Foundry and Microsoft Foundry Tools',
    question:
      'A parent agent in Copilot Studio must never delete records. It calls a connected agent that has permission to delete them. What should the solution rules say?',
    choices: [
      'Nothing extra, because a connected agent inherits the limits of its parent',
      'The connected agent should share its transcript with the parent',
      'Both agents should use the same knowledge source',
      'Calls that could lead to a deletion need the proper approval or user consent',
    ],
    answer: 3,
    explanation:
      'A connected agent can have privileges that its parent lacks, so a call to it can bypass a restriction by accident. Treat the call like any other powerful action, with checks or consent. Limits are not inherited automatically.',
    docs: DOCS.multiAgent,
  },
  {
    id: 9,
    category: PLAN,
    objective: 'Determine the use of generative AI and knowledge sources in agents built with Copilot Studio',
    question:
      'A Copilot Studio agent uses generative orchestration. You turn off "Allow ungrounded responses". What is the effect?',
    choices: [
      'The agent can answer only from uploaded documents',
      'A response is blocked if the agent used no knowledge source or tool in that turn',
      'The model can never draw on its general knowledge again',
      'The agent stops using generative orchestration',
    ],
    answer: 1,
    explanation:
      'The setting works turn by turn: if no knowledge source or tool was used, the response is blocked and the fallback topic triggers. It is not an absolute guarantee, because the model can still mix general knowledge into an answer that did use a source.',
    docs: DOCS.knowledgeSettings,
  },
  {
    id: 10,
    category: PLAN,
    objective: 'Determine when to build custom agents or extend Microsoft Copilot',
    question:
      'A company has Microsoft 365 Copilot. It wants an assistant with custom instructions, SharePoint knowledge and one API action. It has no need for its own model and does not want extra hosting. What should you recommend?',
    choices: [
      'A custom engine agent built with Semantic Kernel',
      'A fine-tuned model hosted in Azure',
      'A declarative agent',
      'A custom engine agent built in Visual Studio',
    ],
    answer: 2,
    explanation:
      "A declarative agent adds instructions, knowledge and actions while using Copilot's own orchestrator and models, so there is nothing extra to host. A custom engine agent makes sense when you need your own orchestration, a specific model, or proactive automation.",
    docs: DOCS.agentTypes,
  },
  {
    id: 11,
    category: PLAN,
    objective: 'Determine when custom AI models should be created',
    question: 'Which requirement is the best reason to fine-tune a model instead of using RAG?',
    choices: [
      'Answers must reflect prices that change every day',
      'Answers must cite the internal document they came from',
      'Answers must respect the document permissions of each user',
      'Answers must consistently follow a specialized style and structure',
    ],
    answer: 3,
    explanation:
      'Fine-tuning changes how a model behaves: its style, format or skill at a task. RAG supplies knowledge, so it fits private or fast-changing facts, citations and access control at retrieval time.',
    docs: DOCS.rag,
  },
  {
    id: 12,
    category: PLAN,
    objective: 'Provide guidelines for creating a prompt library',
    question:
      'Makers keep writing similar prompts from scratch in Copilot Studio, with uneven quality. What should your guidelines tell them to do first?',
    choices: [
      'Start from a prompt library template, adapt it to company standards, and save it under a new name',
      'Fine-tune a model for each common prompt',
      'Copy prompts from public forums and use them as they are',
      'Display the built-in prompt library inside each canvas app',
    ],
    answer: 0,
    explanation:
      'The prompt library provides templates that you can edit for language, tone and detail, then save with a different name. The library itself cannot be shown in a canvas app, although a prompt created from a template can be used there.',
    docs: DOCS.promptLibrary,
  },
  {
    id: 13,
    category: PLAN,
    objective: 'Develop the use cases for customized small language models for the solution',
    question:
      'A large model classifies millions of short support messages a day accurately, but it is too slow and expensive. The categories are stable. Which approach is worth evaluating?',
    choices: [
      'Add more examples to every prompt sent to the large model',
      'Train a smaller model on examples generated by the large one, then compare the two on held-out data',
      'Replace the classifier with a multi-agent solution',
      'Move the categories into a RAG index and keep the large model',
    ],
    answer: 1,
    explanation:
      'This is distillation: teacher-generated examples help a smaller model meet the requirement at lower cost and latency. It suits narrow, stable, high-volume tasks. The gain is not guaranteed, so test against held-out data. More examples per prompt would raise the cost.',
    docs: DOCS.training,
  },
  {
    id: 14,
    category: PLAN,
    objective: 'Provide prompt engineering guidelines and techniques for AI-powered business solutions',
    question:
      'A prompt answers questions about a contract. When the contract does not cover a topic, the model invents an answer. Which two techniques address this most directly? (Choose two.)',
    choices: [
      'Include the relevant contract text in the prompt as grounding data',
      'Raise the temperature',
      'Tell the model to respond "not found" when the answer is not in the text',
      'Remove the system message',
    ],
    answer: [0, 2],
    explanation:
      'Grounding data gives the model something reliable to draw from, and an "out" gives it an acceptable response when the answer is missing. A higher temperature makes output more random, which does not help accuracy.',
    docs: DOCS.prompting,
  },
  {
    id: 15,
    category: PLAN,
    objective: 'Include the elements of the Microsoft AI Center of Excellence',
    question:
      'A company set up a centralized AI Center of Excellence (CoE) two years ago. Adoption is now mature, governance is built into its platforms, and teams complain about waiting for CoE approval. What should happen next?',
    choices: [
      'Add more approval steps so that quality stays high',
      'Close the CoE and let each team set its own AI policy',
      'Move all AI delivery work into the CoE',
      'Shift the CoE to an advisory role that sets guardrails while teams own delivery',
    ],
    answer: 3,
    explanation:
      'Centralizing helps early on, when expertise is scarce. Approval delays are a sign that control is now slowing adoption. Once governance is embedded in the platforms, the CoE should guide and set policy, not act as a gatekeeper.',
    docs: DOCS.coe,
  },
  {
    id: 16,
    category: PLAN,
    objective: 'Design AI solutions that use multiple Dynamics 365 apps',
    question:
      'You are building an agent that must read and update data across Dynamics 365 finance and operations apps and use their business logic. You want to avoid custom connectors. What should you use?',
    choices: [
      'Row summary in model-driven apps',
      'The Dynamics 365 ERP MCP server',
      'Timeline highlights',
      'A public website knowledge source',
    ],
    answer: 1,
    explanation:
      'The Dynamics 365 ERP MCP server lets agents perform data operations and reach the business logic of finance and operations apps without custom code, connectors or APIs. Row summary and timeline highlights only summarize records for a person.',
    docs: DOCS.d365,
  },

  // ── Evaluate costs and benefits ─────────────────────────────────────────
  {
    id: 17,
    category: PLAN,
    objective: 'Select ROI criteria for AI-powered business solutions, including the total cost of ownership',
    question:
      'You are estimating the total cost of a custom agent. Which items belong in the calculation? (Choose three.)',
    choices: [
      'Licensing and consumption charges',
      'The revenue the agent is expected to add',
      'Integration work',
      'The effort to govern and monitor the agent',
    ],
    answer: [0, 2, 3],
    explanation:
      'Total cost covers implementation and ongoing operations, including the governance and monitoring that business cases often forget. Expected revenue is a benefit, so it belongs on the other side of the ROI calculation.',
    docs: DOCS.agentReadiness,
  },
  {
    id: 18,
    category: PLAN,
    objective: 'Create an ROI analysis for the proposed AI solution for a business process',
    question:
      'A pilot agent saves each claims handler 30 minutes a day. The sponsor multiplies the hours by salary and reports the total as money saved. Headcount and output have not changed. What is wrong with the analysis?',
    choices: [
      'It treats extra capacity as a financial saving before anyone has used it to cut costs or raise output',
      'Time savings should never appear in an ROI analysis',
      'It should compare the agent with other agents, not with the old process',
      'ROI cannot be assessed until the agent is fully rolled out',
    ],
    answer: 0,
    explanation:
      'Saved time creates capacity. It becomes financial value only when the organization uses that capacity to reduce costs or produce more. Report productivity gains separately from measurable financial benefits, and compare both with a baseline taken before the pilot.',
    docs: DOCS.agentReadiness,
  },
  {
    id: 19,
    category: PLAN,
    objective: 'Analyze whether to build, buy, or extend AI components for business solutions',
    question:
      'A prebuilt agent covers most of a process, but not a key requirement. The company has business makers and few developers. It wants a managed platform. What is the best next option?',
    choices: [
      'Build on Azure infrastructure for full control',
      'Build code-first in Microsoft Foundry',
      'Build a low-code agent in Copilot Studio',
      'Accept the gap, because prebuilt agents are always cheaper',
    ],
    answer: 2,
    explanation:
      'When a prebuilt agent misses a key requirement, custom development is justified, and the platform should match the skills available. Copilot Studio suits makers who want a managed, low-code platform. Foundry and Azure infrastructure need engineering teams.',
    docs: DOCS.agentStrategy,
  },
  {
    id: 20,
    category: PLAN,
    objective: 'Implement a model router to intelligently route requests to the most suitable model',
    question:
      'An app uses model router in Microsoft Foundry for legal review, where answer quality matters far more than price. Which routing mode should you configure?',
    choices: [
      'Balanced, because it is the default',
      'Quality',
      'Cost',
      'None, because model router cannot be tuned',
    ],
    answer: 1,
    explanation:
      'Quality mode picks the highest-quality model for each prompt and ignores cost, which suits critical work such as legal review. Balanced picks the most cost-effective model close to the best, and Cost accepts a wider quality gap to save more.',
    docs: DOCS.router,
  },
]

export default {
  id: 'ab-100',
  code: 'AB-100',
  name: 'Agentic AI Business Solutions Architect',
  // The real exam needs a scaled score of 700, which is not the same as 70% correct.
  passThreshold: 70,
  note: 'Covers the "Plan" skill area (35–40% of the exam). Design and Deploy questions are still to come.',
  questions,
}
