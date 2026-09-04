---
title: "Treating a Retail Dataset Like a Production MLOps Pipeline"
date: "2026-09-02"
tags: ["MLOps", "Data Science", "DVC", "MLflow", "Retail"]
category: "Technical"
featured: false
published: true
description: "Most tutorials stop after the notebook. mlops-superstore takes the classic Superstore dataset and runs it through a real, monitored, end-to-end MLOps pipeline."
image: "/covers/mlops-superstore-transaction-profitability.png"
readTime: "7 min read"
excerpt: "The Superstore dataset is a tutorial staple. I decided to treat it like something that needed to ship: versioned data, tracked experiments, a serving layer, and monitoring."
---

## Why a tutorial dataset deserves a real pipeline

Every ML tutorial uses the Superstore dataset. The notebook goes: load data, clean, train, print accuracy, done. That is not how models behave in production — and it is not how I want to learn.

So I built `mlops-superstore`: a complete, end-to-end MLOps pipeline that predicts whether a retail transaction is **profitable** (`Profit > 0`) or **not** — from raw CSV to a monitored serving system.

## The pipeline

```text
raw data → version (DVC) → EDA → preprocessing → training (tracked) → evaluate → serve → monitor
```

- **Data versioning with DVC** — the dataset is a first-class artifact, not a file that changes silently.
- **EDA as a real step** — distributions, discounts vs. profitability, shipping-mode impact, segment effects. Analysis is not a detour; it is an input to feature design.
- **Automated preprocessing** — consistent transforms between train and serve, so training-time and prediction-time never drift apart.
- **Experiment tracking with MLflow** — every run's parameters and metrics recorded, comparable, reproducible.
- **Serving + observability** — the model is exposed behind a service with monitoring, instead of living in a notebook cell.

## Business framing first

The part that makes this more than a dataset exercise is the **business question**: why are some transactions loss-making?

- **Pricing**: quantifying how discounts erode profitability.
- **Decisions**: which shipping modes / customer segments to adjust.

A model is only useful if someone can act on its outputs. Framing the classification target around a business decision is what separates a pipeline from a notebook.

## What I would do differently

- **Feature store separation** — for a single dataset it is overkill, but the pipeline is structured so features can graduate into a store later.
- **Model registry promotions** — `staging → production` gates with automated evaluation, rather than manual picks.

## Why it matters

The skills that do not fit in a notebook — versioning, tracking, serving, monitoring — are exactly the ones that make ML work in the real world. This project is my practice ground for those.

Repo: [github.com/FrancKINANI/mlops-superstore](https://github.com/FrancKINANI/mlops-superstore)