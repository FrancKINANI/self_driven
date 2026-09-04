---
title: "Sentiment Analysis for Darija: What 500 Tweets Taught Me About NLP"
date: "2026-08-28"
tags: ["NLP", "Naive Bayes", "Scikit-learn", "Darija", "Language"]
category: "Technical"
featured: false
published: true
description: "Moroccan Darija is expressive, loosely standardized, and everywhere on social media. I trained a Naive Bayes classifier on 500+ tweets and hit 82% accuracy."
image: "/covers/darija-sentiment-analysis-500-tweets.png"
readTime: "6 min read"
excerpt: "Most NLP tutorials use clean English corpora. Darija — written how people actually speak — is a different, much more interesting problem."
---

## The problem

Moroccan **Darija** is the language people actually tweet in: expressive, phonetically written, full of code-switching with French and Arabic, and **no standardized spelling**. A word like "good" might appear five different ways.

That makes it a genuinely hard NLP problem — and a fun one. Most sentiment benchmarks are clean English; this is the opposite of clean.

## The dataset

- **500+ real Moroccan tweets**, labeled positive / negative by hand.
- Written as people actually type: relaxed orthography, dialectal vocabulary, mixed scripts.
- Small by modern standards — which is exactly why it is a good *learning* problem: every preprocessing decision shows up in the results.

## The approach

A **Naive Bayes** classifier with `scikit-learn`, using a classic bag-of-words representation.

```python
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

model = make_pipeline(CountVectorizer(), MultinomialNB())
```

Nothing fancy — and that was the point. Before reaching for transformers, it is worth knowing how far simple, interpretable models go on a hard, small, noisy dataset.

## Results

- **82% accuracy** on the 500-tweet set.
- Full evaluation beyond a single number: **confusion matrix**, **precision**, and **recall** — because for sentiment, *which* errors you make matters.

## What I actually learned

- **Preprocessing is the model.** Normalization decisions (how to handle the relaxed spelling, the code-switching) moved the needle far more than classifier choice.
- **Small datasets force honesty.** You cannot hide behind a big corpus; every leak or sloppy label shows up.
- **`train_test_split` is not enough.** Evaluation discipline — matrix, precision, recall per class — is where the real signal lives.

Repo: [github.com/FrancKINANI/Darija-Sentiment-Analysis](https://github.com/FrancKINANI/Darija-Sentiment-Analysis)