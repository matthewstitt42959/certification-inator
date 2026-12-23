// AI-103, based on the skills measured as of April 16, 2026:
// https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103
// `objective` is the study guide's wording. Every answer is supported by its `docs` page.

const LEARN = 'https://learn.microsoft.com/en-us'
const FOUNDRY = `${LEARN}/azure/foundry`

const DOCS = {
  chooseModel: { title: 'Choose the right AI model for your workload', url: `${LEARN}/azure/architecture/ai-ml/guide/choose-ai-model` },
  capabilities: { title: 'Foundry product and capability map', url: `${FOUNDRY}/concepts/capabilities` },
  hybrid: { title: 'Hybrid search overview', url: `${LEARN}/azure/search/hybrid-search-overview` },
  memory: { title: 'What is memory? (Foundry Agent Service)', url: `${FOUNDRY}/agents/concepts/what-is-memory` },
  standardSetup: { title: 'Standard agent setup', url: `${FOUNDRY}/agents/concepts/standard-agent-setup` },
  deploymentTypes: { title: 'Deployment types for Foundry Models', url: `${FOUNDRY}/foundry-models/concepts/deployment-types` },
  evalActions: { title: 'Run evaluations in GitHub Actions', url: `${FOUNDRY}/how-to/evaluation-github-action` },
  costs: { title: 'Optimize costs', url: `${FOUNDRY}/concepts/optimize-costs` },
  continuousEval: { title: 'Set up continuous and scheduled evaluation', url: `${FOUNDRY}/observability/how-to/continuous-scheduled-evaluation` },
  indexers: { title: 'Monitor indexer status and results', url: `${LEARN}/azure/search/search-monitor-indexers` },
  rbac: { title: 'Role-based access control for Foundry', url: `${FOUNDRY}/concepts/rbac-foundry` },
  intervention: { title: 'Guardrail intervention points', url: `${FOUNDRY}/guardrails/intervention-points` },
  redTeam: { title: 'AI Red Teaming Agent', url: `${FOUNDRY}/concepts/ai-red-teaming-agent` },
  tracing: { title: 'Agent tracing overview', url: `${FOUNDRY}/observability/concepts/trace-agent-concept` },
  mcp: { title: 'Connect agents to MCP servers', url: `${FOUNDRY}/agents/how-to/tools/model-context-protocol` },
  rag: { title: 'Retrieval augmented generation and indexes', url: `${FOUNDRY}/concepts/retrieval-augmented-generation` },
  patterns: { title: 'AI agent orchestration patterns', url: `${LEARN}/azure/architecture/ai-ml/guide/ai-agent-design-patterns` },
  ragEvaluators: { title: 'RAG evaluators', url: `${FOUNDRY}/concepts/evaluation-evaluators/rag-evaluators` },
  sdks: { title: 'Microsoft Foundry SDKs and endpoints', url: `${FOUNDRY}/how-to/develop/sdk-overview` },
  connections: { title: 'Add a connection to a project', url: `${FOUNDRY}/how-to/connections-add` },
  runtime: { title: 'Agent runtime components', url: `${FOUNDRY}/agents/concepts/runtime-components` },
  functions: { title: 'Function calling with Foundry agents', url: `${FOUNDRY}/agents/how-to/tools/function-calling` },
  toolbox: { title: 'Toolbox overview', url: `${FOUNDRY}/agents/concepts/toolbox-overview` },
  humanApproval: { title: 'Add human-in-the-loop approval', url: `${FOUNDRY}/agents/how-to/add-human-in-the-loop` },
  agentEvaluators: { title: 'Agent evaluators', url: `${FOUNDRY}/concepts/evaluation-evaluators/agent-evaluators` },
  prompting: { title: 'Prompt engineering techniques', url: `${FOUNDRY}/openai/concepts/prompt-engineering` },
  dashboard: { title: 'Agent Monitoring Dashboard', url: `${FOUNDRY}/observability/how-to/how-to-monitor-agents-dashboard` },
  agentFramework: { title: 'Microsoft Agent Framework overview', url: `${LEARN}/agent-framework/overview/` },
}

const PLAN = 'Plan and manage an Azure AI solution'
const BUILD = 'Implement generative AI and agentic solutions'

const questions = [
  // ── Plan: choose Foundry services ───────────────────────────────────────
  {
    id: 1,
    category: PLAN,
    objective: 'Choose an appropriate model for each task, including large language models (LLMs), small language models, multimodal models, and Foundry Tools',
    question:
      'An insurance app must read a photo of a damaged car together with the written claim, then draft a summary. What should you filter models by first?',
    choices: [
      'The lowest price per token',
      'The largest context window',
      'Support for image and text input',
      'Support for fine-tuning on past claims',
    ],
    answer: 2,
    explanation:
      'Task fit comes first, because a model that cannot process images fails whatever it costs. This task needs a multimodal model. Price, context window and tunability help you choose among the models that remain.',
    docs: DOCS.chooseModel,
  },
  {
    id: 2,
    category: PLAN,
    objective: 'Choose the appropriate Foundry services for generative tasks, grounding, vector search, agent workflows, or multimodal processing',
    question:
      'You need an internal assistant defined only by instructions, a model and two built-in tools. The team does not want to manage a container or runtime. Which Foundry option fits?',
    choices: ['A prompt agent', 'A hosted agent', 'A fine-tuned model deployment', 'A custom app on Azure Kubernetes Service'],
    answer: 0,
    explanation:
      'A prompt agent is declarative: instructions, a model and tools, with no runtime to manage. Choose a hosted agent when you need your own code, framework or dependencies.',
    docs: DOCS.capabilities,
  },
  {
    id: 3,
    category: PLAN,
    objective: 'Choose an appropriate method for retrieval and indexing',
    question:
      'Users search a parts catalog in two ways: by exact product code, such as "KX-4471", and by loose descriptions, such as "something to stop a tap dripping". Which retrieval method should you choose?',
    choices: ['Keyword search only', 'Vector search only', 'Fine-tuning on the catalog', 'Hybrid search'],
    answer: 3,
    explanation:
      'Hybrid search runs keyword and vector queries in parallel and merges the results with Reciprocal Rank Fusion. Keyword search handles exact codes, and vector search handles meaning. Either one alone would fail half of these users.',
    docs: DOCS.hybrid,
  },
  {
    id: 4,
    category: PLAN,
    objective: 'Choose appropriate memory, tool, and knowledge integration services for agent solutions',
    question:
      'A travel agent should remember next month that a user prefers aisle seats, even in a new conversation on another device. What should you use?',
    choices: [
      'A longer system prompt that lists common preferences',
      'Long-term memory in Foundry Agent Service',
      'A vector store of company travel policies',
      'A larger context window',
    ],
    answer: 1,
    explanation:
      'Long-term memory extracts facts from conversations, consolidates them and makes them available across sessions and devices. A context window covers only the current conversation, and a policy store holds shared knowledge, not personal preferences. Memory was still in preview when this was written.',
    docs: DOCS.memory,
  },

  // ── Plan: set up AI solutions ───────────────────────────────────────────
  {
    id: 5,
    category: PLAN,
    objective: 'Design Azure infrastructure for AI apps and agent-based solutions',
    question:
      'Policy says that agent files, conversation history and vector stores must be kept in resources your company owns. You choose standard agent setup. Which three resources do you bring for that data? (Choose three.)',
    choices: ['Azure Storage', 'Azure Cosmos DB', 'Azure SQL Database', 'Foundry IQ (Azure AI Search)', 'Azure Cache for Redis'],
    answer: [0, 1, 3],
    explanation:
      'In standard setup, Azure Storage holds files, Cosmos DB holds messages and conversation history, and Foundry IQ (Azure AI Search) holds vector stores. Basic setup uses resources that Microsoft manages instead.',
    docs: DOCS.standardSetup,
  },
  {
    id: 6,
    category: PLAN,
    objective: 'Choose appropriate deployment options',
    question:
      'Every night, a job summarizes 400,000 documents. Results are needed by the following evening, and data may be processed in any region. Which deployment type costs least for this work?',
    choices: ['Global Standard', 'Regional Provisioned', 'Global Batch', 'Data Zone Standard'],
    answer: 2,
    explanation:
      'Global Batch gives a 50% discount for large asynchronous jobs with a 24-hour target. Standard types charge full price for quick responses that nobody needs here, and provisioned capacity suits steady traffic that needs predictable throughput.',
    docs: DOCS.deploymentTypes,
  },
  {
    id: 7,
    category: PLAN,
    objective: 'Configure model and agent deployments',
    question:
      'A customer requires that prompts are processed only within the EU. Volume is low and unpredictable. Which deployment type meets the requirement with pay-per-token billing?',
    choices: ['Data Zone Standard', 'Global Standard', 'Data Zone Provisioned', 'Developer'],
    answer: 0,
    explanation:
      'Data Zone types process data only within the chosen zone, such as the EU, and the Standard version bills per token. Global and Developer types can process data in any Azure region. Provisioned capacity is reserved, so it would sit idle at low volume.',
    docs: DOCS.deploymentTypes,
  },
  {
    id: 8,
    category: PLAN,
    objective: 'Integrate Foundry projects with continuous integration and continuous deployment (CI/CD) pipelines',
    question:
      'Your team wants every pull request that changes an agent to be compared with the current version before release. What should you add to the GitHub pipeline?',
    choices: [
      'A nightly export of Application Insights logs to storage',
      'The Foundry evaluation action, with a baseline agent',
      'A step that raises the model quota',
      'A manual chat session in the playground',
    ],
    answer: 1,
    explanation:
      'The evaluation action runs your agents against a test data set, scores them with the evaluators you choose, and compares versions with a statistical significance test. That shows whether a change is a real improvement or random variation.',
    docs: DOCS.evalActions,
  },

  // ── Plan: manage, monitor and secure ────────────────────────────────────
  {
    id: 9,
    category: PLAN,
    objective: 'Manage quotas, scaling, rate limits, and cost footprints for model and agent workloads',
    question:
      'A production app has a provisioned deployment that is fully used on normal days. Short bursts exceed its capacity and return 429 errors. You want to absorb the bursts without buying more reserved capacity. What should you configure?',
    choices: [
      'Batch processing for all requests',
      'A longer system prompt',
      'A Developer deployment for the extra traffic',
      'Traffic spillover to a standard deployment',
    ],
    answer: 3,
    explanation:
      'Spillover sends the overflow to standard, pay-per-token capacity, so the provisioned deployment stays fully used. The trade-off is extra token charges and possibly higher latency on those requests. Developer deployments are only for evaluating fine-tuned models.',
    docs: DOCS.costs,
  },
  {
    id: 10,
    category: PLAN,
    objective: 'Monitor model performance, drift, safety events, and grounding quality',
    question:
      'An agent passed its tests before launch. You want to notice if its answer quality drops on real traffic over the coming months. What should you set up?',
    choices: [
      'A one-time evaluation in the playground',
      'An alert on monthly cost',
      'Continuous evaluation of production responses',
      'A larger test data set, run before each launch',
    ],
    answer: 2,
    explanation:
      'Continuous evaluation scores responses as the agent completes them, so a decline shows up in the monitoring charts. Tests before launch cannot see changes in real user behavior, and cost says nothing about quality.',
    docs: DOCS.continuousEval,
  },
  {
    id: 11,
    category: PLAN,
    objective: 'Monitor data ingestion quality, search index health, and relevance performance',
    question:
      'An Azure AI Search indexer reports "Success", but some documents are missing from the results. What is a likely explanation?',
    choices: [
      'A run can succeed even if some documents failed',
      '"Success" means that the indexer has not run yet',
      'Indexers always skip documents that are more than a day old',
      'The index must be deleted after each successful run',
    ],
    answer: 0,
    explanation:
      'A run counts as successful while errors stay below the "Max failed items" setting. Open the run details and check the errors and warnings. If you alert only on "Failed", you can miss partial ingestion problems like this one.',
    docs: DOCS.indexers,
  },
  {
    id: 12,
    category: PLAN,
    objective: 'Configure security, including managed identity, private networking, keyless credentials, and role policies',
    question:
      'A web app only needs to call an existing agent. It must not create or change agents, and it must not store secrets. What should you configure?',
    choices: [
      'An API key stored in the app settings',
      'A managed identity with the Foundry Agent Consumer role',
      'A managed identity with the Foundry Owner role',
      'A shared user account with the Foundry User role',
    ],
    answer: 1,
    explanation:
      'A managed identity removes the stored secret, and Foundry Agent Consumer is the least-privilege role for calling agents. An API key grants full access with no role restrictions, and the other roles allow more than the app needs.',
    docs: DOCS.rbac,
  },

  // ── Plan: responsible AI ────────────────────────────────────────────────
  {
    id: 13,
    category: PLAN,
    objective: 'Configure safety filters, guardrails, risk detection, and content moderation',
    question:
      'An agent reads web pages through a tool. You are worried that a page could contain hidden instructions that hijack the agent. Which guardrail control addresses this most directly?',
    choices: [
      'User input attacks, at the user input point',
      'Protected material, at the output point',
      'Hate, at the tool call point',
      'Indirect attack, at the tool response point',
    ],
    answer: 3,
    explanation:
      'The threat arrives in content that a tool returns, so scan the tool response for indirect prompt injection. A check on user input sees only what the user typed. Controls at the tool response point were in preview when this was written.',
    docs: DOCS.intervention,
  },
  {
    id: 14,
    category: PLAN,
    objective: 'Apply responsible AI instrumentation, including evaluators, safety evaluations, and explanation tooling',
    question:
      'Before launch, you want to simulate adversarial users at scale and report how often their attacks succeed. What should you use?',
    choices: ['A groundedness evaluator', 'The Agent Monitoring Dashboard', 'The AI Red Teaming Agent', 'The Tool Call Accuracy evaluator'],
    answer: 2,
    explanation:
      'The AI Red Teaming Agent runs automated adversarial probes, scores each attack and response pair, and reports an Attack Success Rate. Groundedness and tool accuracy measure quality, not resistance to attack.',
    docs: DOCS.redTeam,
  },
  {
    id: 15,
    category: PLAN,
    objective: 'Implement auditing through trace logging, provenance metadata, and approval workflows',
    question:
      'An auditor asks which tools an agent called for a specific request, with what inputs, and in what order. What must already be in place?',
    choices: [
      'Tracing, connected to Application Insights',
      'A higher tokens-per-minute quota',
      'A model router deployment',
      'A second agent that writes a summary of each conversation',
    ],
    answer: 0,
    explanation:
      'Traces record the inputs and outputs of each step in the order they ran, and are stored in Application Insights. Connect it before you need it. A summary written by another agent is not an audit record.',
    docs: DOCS.tracing,
  },
  {
    id: 16,
    category: PLAN,
    objective: 'Govern agent behavior with oversight modes, constraints, and tool-access controls',
    question:
      'A Foundry agent uses an MCP server that can modify customer records. A person must review each call before it runs. What should you do?',
    choices: [
      'Tell the agent in its instructions to be careful with records',
      'Set require_approval to "always" on the MCP tool',
      'Set tool_choice to "required"',
      'Turn on tracing and review the calls each week',
    ],
    answer: 1,
    explanation:
      'With require_approval set to "always", your app can review the server, tool and arguments before approving each call. Instructions are not an enforced control, tool_choice "required" makes the model call a tool, and tracing shows a problem only after it happens.',
    docs: DOCS.mcp,
  },

  // ── Build: generative applications ──────────────────────────────────────
  {
    id: 17,
    category: BUILD,
    objective: 'Deploy and consume LLMs, small models, code models, and multimodal models',
    question:
      'You are deploying a model for a new general-purpose app. There are no data residency limits, and traffic is variable. Which deployment type does Microsoft suggest starting with?',
    choices: ['Regional Provisioned', 'Standard', 'Global Batch', 'Global Standard'],
    answer: 3,
    explanation:
      'Global Standard is the suggested starting point: new models arrive there first, it has the lowest price, and it covers the most regions. Move to another type for a specific reason, such as data residency, reserved throughput or batch work.',
    docs: DOCS.deploymentTypes,
  },
  {
    id: 18,
    category: BUILD,
    objective: 'Implement retrieval-augmented generation (RAG) in an application',
    question: 'In a RAG application, what happens in the "augment" step?',
    choices: [
      'The model is retrained on the retrieved documents',
      'The index is rebuilt with new embeddings',
      'The question and retrieved content form one prompt',
      'The answer is checked against its citations before it is shown',
    ],
    answer: 2,
    explanation:
      'RAG retrieves relevant content, augments the prompt with it, then generates an answer. The weights of the model never change, which is why you can update knowledge by updating the index.',
    docs: DOCS.rag,
  },
  {
    id: 19,
    category: BUILD,
    objective: 'Design workflows, tool-augmented flows, and multistep reasoning pipelines',
    question:
      'A contract pipeline always runs in the same order: extract the clauses, check them against policy, then write a summary. Each step depends on the one before it. Which orchestration pattern fits?',
    choices: ['Sequential', 'Concurrent', 'Handoff', 'Group chat'],
    answer: 0,
    explanation:
      'Sequential orchestration suits fixed stages with clear dependencies. Concurrent runs agents in parallel on the same task, handoff lets agents decide who should take over, and group chat suits discussion or review loops.',
    docs: DOCS.patterns,
  },
  {
    id: 20,
    category: BUILD,
    objective: 'Evaluate models and apps, including detecting fabrications, relevance, quality, and safety',
    question:
      'Reviewers say that a RAG app never invents facts, but its answers often leave out important details. You have a set of expected answers. Which evaluator targets this problem?',
    choices: ['Groundedness', 'Response Completeness', 'Violence', 'Tool Selection'],
    answer: 1,
    explanation:
      'Response Completeness checks recall: did the answer cover the critical information in the expected answer? Groundedness checks precision: did it add anything the context does not support? This app already does well on groundedness.',
    docs: DOCS.ragEvaluators,
  },
  {
    id: 21,
    category: BUILD,
    objective: 'Integrate generative workflows into applications by using Foundry SDKs and connectors',
    question:
      'You are writing a Python app that uses Foundry agents, evaluations and file search through one project endpoint. Which SDK should you start with?',
    choices: ['The Anthropic SDK', 'The Azure Speech SDK', 'The OpenAI SDK', 'The Foundry SDK'],
    answer: 3,
    explanation:
      'The Foundry SDK exposes the project APIs, including agents, evaluations and platform tools, through a single project endpoint. The OpenAI SDK is the better choice when you mainly need full OpenAI API compatibility or the lowest latency.',
    docs: DOCS.sdks,
  },
  {
    id: 22,
    category: BUILD,
    objective: 'Configure an application to connect to a Foundry project',
    question:
      'A developer has the Foundry User role on a project. They can use its Azure AI Search connection, but they get an error when they try to add a new Azure Storage connection. What is the cause?',
    choices: [
      'The project has no model deployment',
      'Connections can only be created with an API key',
      'Foundry User cannot add connections',
      'A project can have only one connection',
    ],
    answer: 2,
    explanation:
      'Adding a connection to a project needs a role with write permission, such as Foundry Project Manager, Foundry Owner or Azure Contributor. Foundry User can only use the connections that already exist.',
    docs: DOCS.connections,
  },

  // ── Build: agents ───────────────────────────────────────────────────────
  {
    id: 23,
    category: BUILD,
    objective: 'Define agent roles, goals, conversation-tracking approach, and tool schemas',
    question:
      'In Foundry Agent Service, a support assistant must answer follow-up questions in context, and the history should be kept on the server. Which runtime component provides that?',
    choices: ['A conversation', 'A deployment', 'A guardrail', 'An evaluator'],
    answer: 0,
    explanation:
      'An agent holds reusable instructions, a model and tools. A conversation keeps the history across turns. A response is one run of a model or agent. Without a conversation, your app has to carry the context forward itself.',
    docs: DOCS.runtime,
  },
  {
    id: 24,
    category: BUILD,
    objective: 'Build agents that integrate retrieval, function-calling, and conversation memory',
    question:
      'You define a get_order_status function tool on a prompt agent. A user asks about an order, and the model requests the function. What runs the function?',
    choices: [
      'The model, inside its own reasoning step',
      'Your application code',
      'Azure AI Search, as part of the query',
      'The Foundry portal, after an administrator approves it',
    ],
    answer: 1,
    explanation:
      'The model only asks for the call, giving a name and arguments. Your app executes the function and submits the output, and the agent uses it to finish the answer. Submit it in time, because a run expires 10 minutes after it is created.',
    docs: DOCS.functions,
  },
  {
    id: 25,
    category: BUILD,
    objective: 'Integrate agent tools, including APIs, knowledge stores, search, content understanding, and custom functions',
    question:
      'Six agents, built with different frameworks, each configure the same five tools and store their own copies of the credentials. What is the best way to reduce the duplication?',
    choices: [
      'Merge the six agents into one',
      'Copy the credentials into the instructions of each agent',
      'Give every agent the Foundry Owner role',
      'Define the tools once in a Foundry toolbox',
    ],
    answer: 3,
    explanation:
      'A toolbox exposes a curated set of tools through one MCP-compatible endpoint that works across frameworks, with credentials managed centrally. Secrets should never go in prompts, and broad roles add risk without removing the duplication.',
    docs: DOCS.toolbox,
  },
  {
    id: 26,
    category: BUILD,
    objective: 'Implement orchestrated multi-agent solutions',
    question:
      'You need a code-based solution with several agents, explicit execution paths, checkpoints and human approval steps. Which Microsoft framework is designed for this?',
    choices: ['PyRIT', 'Azure AI Content Safety', 'Microsoft Agent Framework', 'Azure Monitor'],
    answer: 2,
    explanation:
      'Microsoft Agent Framework offers agents plus workflows that connect them through explicit paths, with checkpoints and human-in-the-loop support. Older study material may mention the visual workflows in Foundry: Microsoft set their retirement for December 1, 2026 and points new projects to Agent Framework.',
    docs: DOCS.agentFramework,
  },
  {
    id: 27,
    category: BUILD,
    objective: 'Build autonomous or semiautonomous workflows with safeguards and approval flow controls',
    question:
      'A long-running hosted agent prepares expense claims. A manager may take days to approve one, and the container may restart in the meantime. How should the agent wait?',
    choices: [
      'Suspend a durable task, and resume it on the reply',
      'Keep the HTTP request open until the manager replies',
      'Submit the claim now, and reverse it if the manager later says no',
      'Check for a reply every second in a loop',
    ],
    answer: 0,
    explanation:
      'A durable multi-turn task can suspend for minutes or days, survives restarts, and picks up with the decision. An open request would time out or be lost in a restart, and acting before approval defeats the safeguard.',
    docs: DOCS.humanApproval,
  },
  {
    id: 28,
    category: BUILD,
    objective: 'Integrate monitoring into deployed agents, evaluate agent behavior, and perform error analysis',
    question:
      'An agent often gives the wrong delivery date. Traces show that it picks the right tool but passes the wrong order number. Which evaluator checks for this kind of error?',
    choices: ['Groundedness', 'Tool Call Accuracy', 'Customer Satisfaction', 'Tool Selection'],
    answer: 1,
    explanation:
      'Tool Call Accuracy checks for the right tool calls with the correct parameters. Tool Selection checks only which tools were chosen, and that part was right. Groundedness could even pass, because the answer matches the (wrong) data the tool returned.',
    docs: DOCS.agentEvaluators,
  },

  // ── Build: optimize and operationalize ──────────────────────────────────
  {
    id: 29,
    category: BUILD,
    objective: 'Tune generation behavior, such as prompt engineering and adjusting model parameters',
    question:
      'A non-reasoning model drafts legal notices. The wording varies too much between runs. Which change should you try first?',
    choices: [
      'Raise the temperature',
      'Raise both temperature and top_p',
      'Remove the examples from the prompt',
      'Lower the temperature',
    ],
    answer: 3,
    explanation:
      'A lower temperature makes output more focused, which suits legal text. Change either temperature or top_p, not both at once, so that you can see what caused the difference.',
    docs: DOCS.prompting,
  },
  {
    id: 30,
    category: BUILD,
    objective: 'Implement model reflection, chain-of-thought evaluations, and self-critique loops',
    question:
      'One agent drafts a report and a second agent checks it against defined criteria, sending it back until it passes. What should you add to keep this loop safe?',
    choices: [
      'A third agent that writes a competing draft',
      'A higher temperature for the checker',
      'A maximum number of review rounds',
      'A rule that the checker must always approve the second draft',
    ],
    answer: 2,
    explanation:
      'This is a maker-checker loop. Without a limit, two agents that disagree can keep going and use up tokens. When the limit is reached, escalate to a person or return the best draft with a warning.',
    docs: DOCS.patterns,
  },
  {
    id: 31,
    category: BUILD,
    objective: 'Set up observability by implementing tracing, token analytics, safety signals, and latency breakdowns',
    question:
      'The Agent Monitoring Dashboard shows that average latency has risen to 14 seconds. You need to find out which step is slow. What should you look at next?',
    choices: [
      'Traces of the slow runs',
      'The red teaming score',
      'The price list for the model',
      'The number of connections in the project',
    ],
    answer: 0,
    explanation:
      'The dashboard shows that there is a problem, and a trace shows where. High latency can come from model throttling, complex tool calls or network issues, and the steps in a trace help you tell them apart.',
    docs: DOCS.dashboard,
  },
  {
    id: 32,
    category: BUILD,
    objective: 'Orchestrate multiple models, flows, or hybrid LLM and rules engines',
    question:
      'A loan app uses an LLM to read applications. Eligibility depends on fixed legal thresholds that must be applied the same way every time. How should you divide the work?',
    choices: [
      'Let the LLM decide eligibility, with the legal thresholds in its prompt',
      'Extract the data with the LLM, and apply the rules in code',
      'Use two LLMs and accept the majority decision',
      'Fine-tune the LLM on past decisions, and let it decide',
    ],
    answer: 1,
    explanation:
      'Fixed, predictable rules belong in code, which gives the same result every time and is easy to audit. The LLM handles the unstructured text. Validate the extracted values before the rules use them.',
    docs: { title: 'AI agent adoption strategy', url: `${LEARN}/azure/cloud-adoption-framework/ai-agents/executive-strategy` },
  },
]

export default {
  id: 'ai-103',
  code: 'AI-103',
  name: 'Azure AI Apps and Agents Developer',
  // The real exam uses a scaled score, which is not the same as percent correct.
  passThreshold: 70,
  note: 'Covers the two biggest skill areas (55–65% of the exam). Vision, text and information extraction questions are still to come.',
  questions,
}
