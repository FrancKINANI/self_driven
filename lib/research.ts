export type ResearchGroupId = 'agent-engineering' | 'systems-security';

export interface ResearchLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ResearchNote {
  id: string;
  title: string;
  kind: string;
  date: string;
  source: string;
  summary: string;
  topics: string[];
  group: ResearchGroupId;
  links: ResearchLink[];
}

export const researchGroups: { id: ResearchGroupId; label: string; blurb: string; icon: string }[] = [
  {
    id: 'agent-engineering',
    label: 'Agent engineering',
    blurb: 'How work changes when an agent writes part of it — workflows, context, specs, verification.',
    icon: 'ri-robot-2-line',
  },
  {
    id: 'systems-security',
    label: 'Systems, safety & security',
    blurb: 'The layer under the model: pipelines that reproduce, boundaries that hold, adversaries with names.',
    icon: 'ri-shield-check-line',
  },
];

export const researchNotes: ResearchNote[] = [
  {
    id: 'ai-agent-workflows-2026',
    title: 'AI Agent Engineering Workflows — Frontier Practices (2026)',
    kind: 'Study',
    date: '2026-11-12',
    source: 'docs/ai-agent-engineering-workflows-2026.md',
    summary:
      'A synthesis of Anthropic, AWS, SpaceX AI, Linear, Faros, Stanford and METR on what actually changes when teams restructure around agents. The finding is consistent: workflow beats tool, verification beats trust, and throughput without quality metrics is a trap.',
    topics: ['Agent workflows', 'Spec-driven development', 'Verification', 'Developer productivity'],
    group: 'agent-engineering',
    links: [
      { label: 'Read the write-up', href: '/blog/ai-agent-workflows-2026' },
    ],
  },
  {
    id: 'elite-ai-engineering-reference',
    title: 'How Elite Engineers Use AI Agents — Reference',
    kind: 'Reference',
    date: '2026-11-12',
    source: 'docs/elite-ai-engineering-knowledge.md',
    summary:
      'The long-form companion to the workflows study: the four-phase specify-plan-execute-review loop, the trust ladder, parallel execution infrastructure, enterprise adoption benchmarks, memory and context engineering, and the failure modes that survive the hype cycle.',
    topics: ['Four-phase loop', 'Trust ladder', 'Parallelism', 'Context engineering'],
    group: 'agent-engineering',
    links: [
      { label: 'Read the companion synthesis', href: '/blog/ai-agent-workflows-2026' },
    ],
  },
  {
    id: 'spec-driven-development',
    title: 'Spec Kit — How I Run Spec-Driven Development in the Lab',
    kind: 'Workflow',
    date: '2026-08-31',
    source: 'docs/SPECKIT_HOWTO.md · docs/PROJECT_SETUP.md',
    summary:
      'The practical loop I use in every project: constitution, specify, clarify, plan, tasks, analyze, implement. Which steps are worth the friction, which artifacts are the point, and why clarify is the step that catches the misunderstanding while it is still a paragraph.',
    topics: ['Spec Kit', 'Intent before code', 'Artifacts', 'Review'],
    group: 'agent-engineering',
    links: [
      { label: 'Read the write-up', href: '/blog/spec-driven-development-in-the-lab' },
    ],
  },
  {
    id: 'ai-ml-design-patterns',
    title: 'AI/ML Design Patterns & Best Practices (2024–2025)',
    kind: 'Survey',
    date: '2025-09-18',
    source: 'docs/ai-ml-design-patterns-2025.md',
    summary:
      'A survey of the architecture, MLOps and RAG patterns that keep appearing in production systems: contract-first boundaries, immutable runs, hybrid retrieval with reranking, checkpointed agents, circuit breakers, budgets and evaluation gates — plus the anti-patterns that undo them.',
    topics: ['MLOps', 'RAG', 'Agentic systems', 'Observability', 'Evaluation'],
    group: 'systems-security',
    links: [
      { label: 'Read the write-up', href: '/blog/ai-ml-design-patterns-2025' },
    ],
  },
  {
    id: 'securing-ai-systems',
    title: 'Securing AI Systems — A Course From First Principles',
    kind: 'Course',
    date: '2026-10-22',
    source: 'research/securite-systemes-ia/',
    summary:
      'Fifteen French-language modules that start at the machine, climb through network and threat modelling, and end at attacking and defending DocAssistant, one running AI system. Includes agent sandboxing with policy, production controls, checklists and labs.',
    topics: ['AI security', 'Threat modelling', 'Agent sandboxing', 'Production'],
    group: 'systems-security',
    links: [
      { label: 'Open the course project', href: '/projects/securite-systemes-ia' },
      { label: 'Repository', href: 'https://github.com/FrancKINANI/securite-systemes-ia', external: true },
    ],
  },
  {
    id: 'binance-agent-os-research',
    title: 'Binance Agent OS — MCP, OAuth and a Documented Dead End',
    kind: 'Session notes',
    date: '2026-08-31',
    source: 'research/binance-agent-os-research/',
    summary:
      'Seven notes from one integration session: how Binance Agent OS exposes MCP, why dynamic client registration fails against its authorization server, what the client allowlist means for third-party agents, and the testnet API-key path that worked instead.',
    topics: ['MCP', 'OAuth', 'Client registration', 'Agent integration'],
    group: 'systems-security',
    links: [
      { label: 'Read the write-up', href: '/blog/binance-agent-os-oauth-wall' },
    ],
  },
];
