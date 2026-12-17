---
title: "Subtext: An Art Engine That Refuses to Make Things Up"
date: "2026-12-17"
tags: ["RAG", "LLM", "Provenance", "Citations", "Rights", "Knowledge Engineering", "FastAPI", "Evaluation"]
category: "AI Systems"
featured: false
published: true
project: "art-context-engine"
description: "Subtext answers questions about works of art with sourced documents instead of confident summaries: dates kept apart, claims verified against stored spans, disagreements shown, unknown rights gated, and unsupported questions refused. Here is how the pipeline works and what the evaluation does — and does not — prove."
image: "/covers/subtext-sourced-art-context-engine.png"
readTime: "8 min read"
excerpt: "Ask a chatbot why the second movement of Beethoven's Op. 111 sounds so plain and you get a fluent summary that hides where the claims come from. Subtext is an attempt to make the opposite the default: every sentence tied to stored evidence or dropped."
---

Ask a normal search engine or chatbot why the second movement of Beethoven's Op. 111 sounds so plain, and you usually get a fluent summary that flattens the interesting parts. Which documents said what? When did they say it? Where do they disagree? What did nobody record? A reader cannot check a paraphrase whose sources have disappeared.

Subtext — the project repository is `art-context-engine` — is an attempt to make the opposite the default. You ask a question about a work of art, and the system returns a *document*, not a chat reply. Every sentence is tied to a verified span in a stored source. Dates keep the event separate from the document that described it. Disagreements are shown instead of averaged away. Unknown rights mean a citation and a link, not copied text. And a question the evidence cannot support gets a refusal with explicit gaps rather than a confident paragraph.

## Three properties before any model

The design starts from three constraints that are easy to state and annoying to honour.

The first is rights. A source's licence is resolved at ingest, and enforced at a single render/export gate. The gate fails closed: if the rights metadata is missing or unclear, the source can only be represented by metadata and a link. A new page or export cannot accidentally leak copied text because it still has to pass the same choke point.

The second is time. A document written in 1840 about an event in 1822 is evidence about 1822 that was recorded in 1840. Collapsing those two dates is how history turns into mush. Subtext stores dates as temporal objects with bounds, precision and the original wording, and keeps "when it happened" distinct from "when it was written down".

The third is conflict. Two credible sources can disagree, and the average of two disagreements is usually a false statement. The conflict detector emits typed disagreements and is tuned for precision over recall: the corpus contains few real disputes, and a fabricated conflict is worse than silence.

## The pipeline

At the centre is a FastAPI application with a server-rendered reader and one SQLite WAL store for answers, sources, accounts and usage. A question goes through entity resolution against a curated works registry, question interpretation, and then a gatherer with adapters for Wikipedia, Wikidata, Genius, IMSLP, Poetry Foundation, OpenAlex, Semantic Scholar and Wikisource.

Those adapters sit behind a single HTTP backend with three modes: `fixture`, `live` and `auto`. Fixtures are recorded responses used by tests and evaluation; live mode is for real questions; auto prefers fixtures when they exist. That one boundary is the only place bytes enter the system, which makes the evaluation reproducible and stops live-web noise from silently changing numbers.

From there the evidence is processed in stages:

- claim extraction locates the exact span in stored text that supports a proposed claim, and any claim that cannot be verified is not evidence;
- temporal anchoring attaches asserted dates and document dates without merging them;
- conflict detection looks for typed disagreements between sources;
- a ranker orders sources by authority tier and relevance;
- the deterministic assembler refuses before writing prose if there are fewer than three independent sources or no scholarly source with a verifiable quotation;
- when it can proceed, it produces a document with blocks, claims, a timeline, explicit gaps and full attribution.

Documents are permalinks. Follow-ups become child documents, so an answer stays inspectable, shareable and reassessable instead of scrolling away in a chat window. A public works register lets readers see which works are covered, and reader margin notes are checked against the fetched page before they are stored.

## The LLM is on a short leash

Subtext can optionally call a language model to write the thesis of a document. It is not required: the deterministic writer is complete on its own, and with no provider configured the system works with no key and no network generation call.

When a model is enabled, every proposed sentence must cite an existing claim and be supported by a span in the answer writer. Sentences that fail the span gate are dropped, with the reason recorded. The model can make the prose better; it cannot smuggle in a fact that the evidence does not contain. Provider chains cover NVIDIA, OpenAI, Anthropic and Ollama, but the model is an optimisation over a working deterministic path, not the source of truth.

That ordering — determinism first, LLM second — is the main architectural bet. It means a broken provider or a hallucinating model degrades prose quality rather than the factual baseline.

## What the evaluation actually shows

The repository ships a golden evaluation harness: 12 questions over 4 works — Beethoven's Op. 111, Kendrick Lamar's *To Pimp a Butterfly*, Rimbaud's *Le Bateau ivre* and *Humpty Dumpty* — with recorded HTTP fixtures from 2026-11-15.

On that fixture run, with the deterministic assembler and no LLM calls, the numbers were:

- citation coverage: 100%;
- unsupported claims: 0%, hallucinations: 0;
- temporal fidelity: 100%;
- rights violations: 0;
- refusal misses: 0;
- conflict recall: 100% (gate ≥ 60%);
- required-claim recall: 83% (gate ≥ 80%);
- evidence recall: 96% (gate ≥ 70%);
- mean wall time: 0.66 s per answer.

Adversarial conflict fixtures separately enforce at least 0.90 conflict precision. The test suite stood at 299 passing tests across 29 files when I checked it on 2026-12-17, covering unit, integration, evaluation and adversarial cases.

Those numbers are deliberately narrow. They describe a small fixture corpus, not open-web performance. Human relevance still needs blind raters and is not automated by the harness. Fixtures age, and live mode is noisier because real pages change. A golden gate is useful because it catches regressions and prevents tuning on live data; it is not proof that the engine is right about art.

## What is built, and what is not

The loop is complete end to end: retrieval, temporal anchoring, span verification, conflict detection, rights gating, deterministic assembly, optional span-gated LLM prose, evidence re-verification (`HOLDS`, `REWORDED`, `CHANGED`, `UNREACHABLE`, `CITATION_ONLY`), a nightly ledger digest, passwordless magic-link accounts, Stripe billing, and deploy units for systemd/Caddy and Railway.

It is built and tested locally. It is not publicly deployed yet, and I do not want to describe it as if it were. There are also known limits written down rather than hidden:

- SQLite is a single-writer store, so the app runs one uvicorn worker until the store moves to Postgres;
- rate limits are per-process, which is the same scaling problem wearing a different hat;
- anonymous sessions use a cookie with `SameSite=Lax` and no CSRF token yet;
- the golden set is small and fixture-bound;
- human relevance and long-term source freshness are open questions.

## Why a document instead of an answer

The project began from a simple frustration: an answer about art is only as good as the reader's ability to check it. A paragraph that sounds plausible but cannot name its sources is not a shortcut to knowledge; it is a dead end with good grammar.

Subtext treats refusal as a result, not an error. If the evidence is too thin, the system returns `INSUFFICIENT` with the gaps it found. If two sources disagree, it shows the disagreement. If a source's rights are unknown, it cites and links instead of copying. Those choices make the product less fluent than a chatbot, and much easier to trust when it does speak.

The code is at `FrancKINANI/art-context-engine` on GitHub. The project case study on this site walks through the same architecture with the engineering decisions and trade-offs in one place.
