---
title: "Spec-Driven Development, as I Actually Practise It"
date: "2026-08-31"
tags: ["Spec-Driven Development", "AI Agents", "Workflow", "Spec Kit", "Engineering Discipline"]
category: "Technical"
featured: false
published: true
description: "How every project in my lab starts with a constitution, a spec and a plan before an agent writes a line — and which parts of the loop are actually doing the work."
image: "/covers/spec-driven-development-in-the-lab.png"
readTime: "7 min read"
excerpt: "Ad-hoc prompting produces code that is plausible and hard to verify. The fix is not a better prompt; it is a repeatable lifecycle where each step leaves an artifact the next step can check."
---

Most of my early work with coding agents looked the same: describe the feature, watch a large diff appear, then spend longer reviewing it than I would have spent writing it. The output was often plausible. It was rarely what I meant.

The change that fixed this was not a better model or a longer prompt. It was refusing to start implementation until the intent existed as a written artifact. Every project in my lab now runs a spec-driven loop before code.

## The loop

The loop comes from GitHub Spec Kit, but the shape matters more than the tool:

```text
Constitution → Specify → Clarify → Plan → Tasks → Analyze → Implement
```

Each step produces a Markdown file that the next step reads. The agent is not asked to imagine the whole feature from a sentence; it is asked to do one bounded transformation on a document that already exists.

## The constitution

The first step is one line describing what the project is. That line becomes a constitution: the principles every later spec and plan has to respect.

For a trading-adjacent project, for example, the constitution might say that the system never holds withdrawal authority, that every price carries a timestamp and a source, and that a stale series fails closed. Those are not features. They are constraints that make a feature proposal rejectable.

A constitution is worth writing because it gives the agent something to be wrong against. Without it, every design is equally acceptable.

## The spec

The spec answers what the feature does, for whom, and how you will know it works. The useful sections are user stories, acceptance criteria, constraints and assumptions.

The acceptance criteria are the part I read most carefully. If I cannot write a test or an observation that distinguishes success from failure, the feature is not specified yet. This is also where vague language goes to die: "fast", "robust" and "user-friendly" have to become numbers or observable behaviours, or they are removed.

## Clarify is the valuable step

The step I initially skipped is now the one I refuse to skip.

The clarify command reads the spec, finds the places where it is ambiguous, and asks targeted questions. The answers are written back into the spec. It catches the misunderstanding while it is still a paragraph, which is the cheapest possible moment.

Typical questions: What happens when the upstream source is unavailable? Is the old data still valid, or does the system fail closed? Who can trigger this action? Is the result cached, and for how long? What is explicitly out of scope?

None of these are model questions. They are product and operations questions that a fast implementation would have silently answered with a default.

## Plan, tasks and the consistency check

The plan turns the spec into architecture: components, data models, API contracts, integration points and an implementation order.

The tasks step turns the plan into a dependency-ordered checklist. This is where agents are genuinely better than me: a long plan becomes a sequence of small items with clear boundaries, and each item can be verified on its own.

Before implementation, the analyze step reads the spec, the plan and the tasks together and reports contradictions. It is read-only, and it is the safety net. A spec that says the system is read-only and a task that adds a write endpoint should be caught here, not after the code exists.

## Artifacts are the point

The whole workflow lives in version-controlled Markdown:

```text
.specify/
  memory/constitution.md
  templates/
  scripts/
specs/<branch>/
  spec.md
  plan.md
  tasks.md
```

Two consequences follow. First, a feature branch carries its own intent. When I return to the branch two weeks later, I do not reconstruct the reasoning from the diff. Second, a spec can be reviewed by someone who is not going to read the code, which is the only way intent gets checked by a second person.

The artifacts are also the input to the next agent session. Instead of re-explaining the project in the prompt, I point at the constitution, the spec and the current task. Context becomes a file, not a memory.

## Small features, smaller loop

The full loop is for integrations and anything with a real failure surface. For a small feature I use the short version: specify, plan, implement. The point is not ceremonial compliance. The point is that intent exists before code.

The same is true of the analysis step. For a one-file change it may be overkill; for a change that touches permissions, money, data retention or an external contract, it is the cheapest review I have.

## What the workflow does not fix

A spec can be wrong with great precision. Writing down a bad assumption does not make it true; it only makes it inspectable. The clarify step helps, but it cannot invent the question you did not think to ask.

The workflow also does not replace verification. A task list that says "add the endpoint" is not evidence that the endpoint behaves correctly. That is what tests, runtime checks and a review of the deployed behaviour are for.

And it does not remove the need for judgment about scope. An agent will happily implement a perfectly specified feature that should not exist. The specification makes that decision visible; it does not make it for you.

## What changed in practice

Three things, concretely:

- Fewer large rewrites. The plan catches most of the structural mistakes before they become code.
- Better diffs. A task has a boundary, so a change is reviewable against a sentence instead of against a feeling.
- Less context to carry between sessions. The reasoning is in the repository, where both I and the agent can read it.

The loop is slower on the first day and faster by the end of the week. That trade is the whole idea.

My working notes and the exact command sequence live in the lab under docs/SPECKIT_HOWTO.md.
