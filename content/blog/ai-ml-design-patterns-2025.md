---
title: "AI/ML Design Patterns That Survive Production"
date: "2025-09-18"
tags: ["MLOps", "RAG", "AI Architecture", "Observability", "Production", "Design Patterns"]
category: "Research"
featured: false
published: true
description: "A working map of the architecture, MLOps and RAG patterns that keep showing up in production systems, and the anti-patterns that quietly undo them."
image: "/covers/ai-ml-design-patterns.png"
readTime: "9 min read"
excerpt: "Most AI systems do not fail because the model is weak. They fail because the pipeline is not reproducible, retrieval is a single vector search, and nobody measures what happens after deployment."
---

In September 2025 I went through a stack of production write-ups, papers and framework documentation and tried to answer a narrower question than usual: which patterns keep appearing in systems that survive, and which ones only look good in a demo?

These are the notes. The framing that organises everything is one sentence: if you cannot check out a commit, run the training target and the serving target, and get the same model and the same API, the pattern is not solid yet.

## The baseline has moved

Across the material, the 2024 to 2025 shift is consistent:

- Orchestration moved from notebooks and scripts to DAGs.
- State moved from local variables to checkpointed stores.
- Retrieval moved from a single vector search to hybrid search plus reranking.
- Agents moved from one monolithic LLM loop to model cascading, parallel fan-out and early exits.
- Observability moved from print statements to structured tracing.
- Evaluation moved from vibes to offline suites plus online measurement.

None of this is exotic. The interesting part is how often the basics are still missing.

## Foundational architecture

Four patterns carry most of the weight:

- A modular pipeline, ideally a DAG, with explicit stages and boundaries. Each stage should be runnable and testable on its own.
- A feature store and a model registry kept separate. Features are reused across models; models are promoted and rolled back independently.
- Config-driven everything. Paths, hyperparameters, model names, thresholds and environment differences live in configuration, not in code branches.
- Contract-first schemas at every boundary. A pipeline boundary without a schema is an implicit promise that breaks silently when an upstream column changes.

The DAG is not a diagram for the README. It is what lets you answer "which step produced this number?" without reading the whole repository.

## MLOps patterns

The patterns that made the difference in real systems:

- Immutable experiment runs with full lineage. Every run records data version, code version, configuration hash and environment.
- GitOps for infrastructure. The serving environment is derived from a repository state, not from a sequence of manual clicks.
- Event-driven retraining. A drift signal or a data arrival hook triggers a retraining workflow, with the same gates as a manual run.
- An evaluation gate before deployment. The model that cannot beat the current baseline on the held-out suite does not ship.

The anti-patterns are equally consistent. Notebooks as production code. Hardcoded paths and secrets. Training and serving in the same repository with no interface between them. No data versioning, which produces the classic "it worked yesterday" when the data changed underneath.

## The RAG baseline

For retrieval-augmented generation, the production baseline is now clear:

- Rewrite or expand the query.
- Run hybrid retrieval: BM25 and dense vectors in parallel.
- Fuse the rankings with reciprocal rank fusion, which needs no score calibration.
- Rerank with a cross-encoder for precision.
- Apply MMR for diversity.
- Reorder results to avoid the lost-in-the-middle effect.
- Compress the context before generation.
- Generate with a hallucination or grounding check.

A single vector search is the most common shortcut, and the research notes put its recall on complex queries in the 30 to 40 percent range. That number should be treated as a warning, not a benchmark: the point is that adding lexical retrieval and a reranker is usually the highest-leverage change available.

## Agentic patterns

Corrective RAG adds a self-checking loop: retrieve, grade the evidence, and if it is weak, rewrite the query or fall back to another source before generating. It is useful, and it is also the point where cost and latency start to climb, so the loop needs limits.

The supervisor pattern with parallel subgraphs is the other recurring shape. A supervisor decomposes the task, specialised subgraphs run concurrently, and the supervisor assembles the result. It works when the sub-tasks are genuinely independent and each one has a verifiable output. It fails when the decomposition is cosmetic and every subgraph is the same model with a different prompt.

LangGraph-style architectures add three things worth taking even if you do not use the framework:

- Durable checkpointing, so a long-running agent can resume instead of restarting.
- Explicit limits at compile time: recursion limit, execution time, cost.
- Human-in-the-loop as a first-class state, not an afterthought bolted onto a chat UI.

## Production hardening

This is where most of the honest work lives:

- Observability is a first-class requirement. Structured traces, metrics and logs from the first deployment, tied to a trace id that crosses retrieval, model calls and tool calls.
- Circuit breakers around every external dependency, especially retrievers and model providers. A slow provider should degrade the answer, not take down the service.
- Request deduplication for identical or near-identical queries. It prevents the thundering herd that appears the moment a popular question is asked.
- Multi-tenancy with per-tenant rate limits and cost budgets. A shared model key without budgets is a shared bill.
- Prompt versioning and A/B testing. A prompt is code: it needs a version, an owner and a rollback path.
- An evaluation harness in CI, plus online measurement in production. Offline scores do not catch distribution shifts.

## The anti-patterns that undo all of it

- Notebooks as production code.
- Secrets and paths hardcoded in the repository.
- Training and serving coupled with no interface.
- No data versioning.
- One vector search for every query.
- One large model for every task.
- Sequential tool calls where the work is independent.
- Agent loops with no maximum iterations or cost.
- In-memory checkpointing in a pod that restarts.
- No evaluation harness, so regressions ship quietly.

## What I actually apply

I have used these patterns in my own work, and the ones that paid off fastest were the least glamorous.

In LocalNotebook, the retrieval pipeline is the hybrid baseline rather than a single vector search, every run is tracked, and the evaluation is part of the workflow instead of a notebook I open once. In the maritime edge platform, the contract-first output schema and the health checks matter more than the model choice, because a detector that returns an unparseable response is worse than a slower one that fails visibly. In Ledgerline, the "no number without provenance" rule is the same contract-first pattern applied to data quality.

The model gets the attention. The pipeline is what decides whether anyone can trust the result.

The full research notes, with references and the starter scaffold, live in my lab under docs/ai-ml-design-patterns-2025.md.
