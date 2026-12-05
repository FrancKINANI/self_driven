---
title: "What 120,000 Developers Taught Me About AI Coding Agents"
date: "2026-11-12"
tags: ["AI Agents", "Engineering Workflows", "Spec-Driven Development", "Verification", "Developer Productivity"]
category: "Research"
featured: false
published: true
description: "Notes from a stack of 2026 studies on AI-assisted engineering: the teams that win redesign the workflow around agents, verification is the real multiplier, and throughput without quality metrics is a trap."
image: "/covers/ai-agent-workflows-2026.png"
readTime: "10 min read"
excerpt: "The evidence from Anthropic, AWS, SpaceX, Linear, Faros, Stanford and METR points at the same conclusion: adding an agent to an unchanged workflow does not produce 10x. Redesigning the workflow around verification does."
---

This is a set of research notes, not a benchmark I ran. Over a few days I read through the 2026 material on how teams actually use coding agents — Anthropic's source-control redesign, AWS's frontier-team report, Lauren Tan's pstack methodology from SpaceX AI, Linear's telemetry, the Faros AI acceleration study, Stanford's 120,000-developer benchmark and METR's randomised trial — and wrote down what survived contact with the numbers.

The short version: the interesting variable is not the model. It is the workflow around it.

## The finding that keeps repeating

The headline from AWS is blunt: frontier teams reach 4.5x to 20x gains by restructuring work around agents, not by adding agents to existing workflows. Teams that bolt a coding assistant onto the old process see marginal gains, or none.

The same result appears from several directions:

- Anthropic reached more than 30,000 merges per day and built its own version-control and code-review systems for agent-scale work, with a small team, in months.
- AWS reported a project scoped for 30 developers over 12 to 18 months, delivered by 6 engineers in 76 days, with roughly 20x commit velocity.
- SpaceX AI's pstack setup ships around 2,500 pull requests per month to production.
- Linear's telemetry across 127,000 users found agent-connected teams moving from 21 to 65 pull requests per week, while non-agent teams stayed nearly flat.

Then comes the contradiction. METR's randomised controlled trial found experienced open-source developers were 19 percent slower with AI assistance, while believing they were faster. Faros AI, looking at 22,000 developers, measured throughput up 34 percent and epics up 66 percent — alongside bugs up 54 percent, incidents up 3x, review time up 5x, and 31 percent of pull requests merged without review.

Both are true. The difference is what work is being measured, and whether the workflow includes the verification that makes speed real.

## Five practices that show up in every account

AWS's synthesis is the cleanest list I found, and it matches what the other reports describe:

- Invest in agent context. Steering files, conventions, test standards and codebase navigation. An agent cannot infer intent from the current state; it needs the decision history, the architectural rationale and the security constraints written down.
- Slow down to speed up. The first two weeks feel slower. Teams that quit in week two never see the compounding.
- Spec-driven development. Requirements, design and tasks written before code, with the spec as the source of truth for humans and agents.
- Verification over trust. Every shipped line traces to runtime evidence, not to a passing unit test and not to a confident summary.
- Build the scaffolding, not just the code. Review systems, quality infrastructure and context provisioning are the actual product of an AI-native team.

The last point is the one I underrated. If agents produce more code, the bottleneck moves to review, integration and knowing whether the code is right. Spending the saved capacity on more features is how a team ends up in the Faros whiplash.

## Verification is the force multiplier

Lauren Tan's pstack work is the best concrete example I have read. The system is built around a trust ladder: an agent earns more autonomy as its work becomes verifiable. Not "the model got better", but "this change has a test, a type check, a runtime check and a reproducible failure case, so I can delegate the next one".

Practical pieces worth stealing:

- Build a verification skill before building a parallel-agent workflow. Without it, parallelism just creates more work to review.
- Use worktrees and checkpoints so several agents can work on separate branches without fighting over the same files.
- Put hard limits on agent loops: maximum iterations, maximum execution time, maximum cost. An unbounded loop is an unbounded bill.
- Prefer runtime evidence over test output. A test proves what you thought to assert; a running system proves what actually happens.

The trust ladder also explains the METR result. On a mature codebase with subtle invariants, an experienced developer already holds the verification model in their head. An agent that produces plausible code faster than it can be verified is a net slowdown — and the developer may not feel it.

## Specs are policy, not documentation

Spec-driven development showed up in nearly every source: GitHub Spec Kit, AWS Kiro, Tessl, and the internal workflows at the companies above. The important shift is not the tool. It is treating the spec as a versioned policy that gates work.

The loop I use in my own lab is simple: constitution, specify, clarify, plan, tasks, analyze, implement. Each step produces a Markdown artifact that the next step consumes. The clarify step is the one people skip and the one that catches the misunderstanding before it becomes code.

Two disciplines make it hold:

- Version the spec and link it to deployed behaviour. A spec that nobody checks against the running system is a wish.
- Keep the instruction budget under about 300 lines. A constitution that tries to contain everything becomes context noise. Structure it as WHAT, WHY and HOW, and use progressive disclosure to pull in detail only when a task needs it.

The governance gap is real, though. Stanford's data shows adoption spreading much faster than the practices that make adoption pay off. A team can have perfect specs and still merge unreviewed agent output. The spec is not the control; the gate is.

## Context is the hidden bottleneck

The most valuable file in an AI-native repository is not the prompt. It is the file that tells the agent how the project works.

What belongs there:

- The commands that actually run the build, the tests and the linter.
- The invariants that are not obvious from reading one file.
- The decisions that were made and the alternatives that were rejected.
- The places where the codebase is deliberately strange, and why.

What does not belong there: a summary of the directory tree, generic advice, or a restatement of the framework documentation. Context is provisioning, and a bloated context file is a caching problem disguised as documentation.

The other half of context management is debloating. AI-generated code tends to be locally coherent and globally incoherent. A regular pass that removes a meaningful fraction of it, with tests still passing, is normal maintenance rather than a failure.

## Measure quality, not throughput

The single most useful line in the research is that pull-request count lies.

If the only metric is output, the Faros pattern is the predictable result: more code, more bugs, more incidents, more review load, and a growing share of changes nobody read. The metrics that tell the truth are less flattering:

- Bugs per pull request and incidents per pull request.
- Review time, and the percentage of merges that had no review.
- Lead time from change to production.
- Rework rate, and the share of changes that get reverted.
- Quality of the deployed behaviour, measured against the same evaluation suite over time.

Linear's numbers are encouraging, but they are also a reminder that AI adds a work layer on top of the old one. It does not remove the need to decide what is worth building.

## What I changed in my lab

After reading all of this, four things changed in how I work:

- Every project gets the spec loop before implementation, even a small feature. The analyze step catches contradictions while they are still cheap.
- Verification comes before autonomy. I do not parallelise agents on a task until I can check the result without reading every line.
- Instruction files stay short and specific. The long design rationale lives in decision records, not in the file loaded on every turn.
- I track quality signals, not just commits. My own projects are small, but the same rule applies: a change I cannot verify is not shipped work.

The uncomfortable conclusion is that the model is the least interesting part of the stack. The teams getting 10x are not using a secret model. They built the scaffolding that makes delegation safe, and they measure the thing they actually care about.

## Sources

- Anthropic, Redesigning Source Control at Anthropic, October 2026 — Scion, Antique, 30K+ merges per day.
- AWS / Swami Sivasubramanian, How Frontier Teams Are Reinventing AI-Native Development, June 2026 — three paths, five practices.
- Lauren Tan (poteto), pstack guide and Cursor Compile talk, 2026 — 2,500 PRs per month, verification first.
- Linear, How Teams Build, Edition 01, Tim Qi, 2026 — 127K users, adoption and output telemetry.
- Faros AI, AI Engineering Report 2026: The Acceleration Whiplash, March 2026 — 22K developers, quality crisis.
- Stanford SWEPR / Yegor Denisov-Blanch, How to Quantify AI ROI in Software Engineering, 2025 — 120K developers, practices benchmark.
- METR, Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity, July 2025 — randomised trial, 19 percent slowdown.
- GitHub Spec Kit, AWS Kiro, Tessl — spec-driven tooling.
- TrueFoundry, Spec-Driven Development for AI Agents, June 2026 — governance and the instruction budget.

The full notes, with links and per-source caveats, live in my lab under docs/ai-agent-engineering-workflows-2026.md.
