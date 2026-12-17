---
title: "LocalNotebook: A Private RAG Workbench With MLOps Discipline"
date: "2026-05-14"
tags: ["RAG", "LLM", "Local AI", "MLOps", "Privacy", "NLP"]
category: "Technical"
featured: false
published: true
project: "notebooklm-local"
description: "Building a local, privacy-first NotebookLM alternative — and why treating it like an MLOps project, not a demo, made the difference."
image: "/covers/localnotebook-private-rag-with-mlops.png"
readTime: "7 min read"
excerpt: "LocalNotebook ingests your documents, retrieves the right passages, and answers with a local LLM — no cloud. The hard part was measuring whether the retrieval was actually good."
---

Cloud notebook tools are convenient. They are also a privacy problem: your documents, your notes, and your questions all pass through someone else's servers. LocalNotebook is my answer: a NotebookLM-style workbench that ingests documents, retrieves the relevant passages, and generates grounded answers, entirely on local hardware with no cloud dependency.

The retrieval part is well-trodden ground. The part that made this project different was refusing to stop at a working demo and treating the whole thing with MLOps discipline: tracked experiments, versioned data, and quantitative evaluation of retrieval quality.

## The Pipeline

LocalNotebook follows the standard RAG architecture, with each stage chosen for what it contributes:

Ingestion accepts PDF, TXT, HTML, and Markdown documents, chunks them sensibly, and stores embeddings in ChromaDB. Multi-source ingestion sounds mundane until you realize the format differences dominate your early bugs.

Retrieval combines semantic search with cross-encoder reranking. The first stage is fast and broad, the second stage is slower but far more precise, and together they beat either one alone.

Generation is grounded in the retrieved passages and runs through Ollama with a fully local model. No API key, no network call, no document leaving the machine.

The interface is a Streamlit frontend over a FastAPI backend, deployable with Docker Compose, so the whole stack comes up with one command.

## The Evaluation Problem

Any RAG demo can produce fluent-looking answers. The question is whether the answers are faithful to the source documents, and whether the retrieval found the right evidence in the first place. That is not something you can eyeball.

LocalNotebook runs RAGAS evaluation across four metrics: faithfulness, answer relevancy, context precision, and context recall. Those numbers changed how I developed. A change that made answers read better but dropped faithfulness was not an improvement, it was a regression that I could finally see.

## Comparing Apples and Oranges

The most interesting experiment compared two architecturally different models: a small 1.2 billion parameter hybrid SSM-plus-attention model against llama3:8b, a transformer. Comparing them fairly is not straightforward. They have different context behavior, different speed profiles, and different strengths, so a single accuracy number would be misleading.

The evaluation harness made the comparison explicit and let the numbers argue instead of my intuition. For a local-first tool, the result that mattered was how much quality you can keep while staying small enough to run comfortably on consumer hardware.

## Why MLOps Discipline Matters

This is the part I would do again in every future AI project. The MLOps layer was not bureaucracy, it was memory:

MLflow tracked every experiment: the model, the parameters, the evaluation metrics. DVC versioned the data so a result could be reproduced months later. Together they mean every number in the project's history has a reproducible path back to the code and data that produced it.

When a RAG system changes, you need to know if it got better. Without tracking, the answer is a vague feeling. With tracking, it is a diff between experiment runs.

## Lessons

Local AI is viable today. A 1.2 billion parameter model on a laptop cannot compete with a frontier model on raw capability, but for grounded question answering over your own documents, it is genuinely useful, and your data never leaves the room.

Evaluation is not optional. The gap between a RAG system that looks right and one that is right is exactly what RAGAS-style metrics exist to measure.

Reproducibility is a feature. Versioned data and tracked experiments turn a demo into a project you can still understand in six months.

LocalNotebook is the project where I stopped building AI demos and started building AI systems. The repository shows the difference.
