---
title: "OXO: Teaching Inflation With a Basket You Can Move"
date: "2026-11-24"
tags: ["React", "TypeScript", "Education", "Inflation", "Morocco", "Product"]
category: "Product"
featured: false
published: true
project: "oxo"
description: "A French-language pilot that turns the consumer price index into a personal basket you can change, with official HCP figures, visible assumptions and a tutor that refuses what it cannot answer."
image: "/covers/oxo-inflation-morocco.png"
readTime: "8 min read"
excerpt: "Most people can define inflation and still cannot reason with it. OXO closes that gap by letting someone move their own basket and watch the consequences, with every number tied to a dated official source."
---

Inflation is one of those subjects where almost everyone can repeat the definition and very few people can use it. Ask someone what a 1.9 percent annual index means for their household, and the conversation usually turns into an anecdote about one product that got more expensive. The index is national; the experience is personal; the link between them is left as an exercise.

OXO is a French-language web pilot that makes that link interactive. You start with a basket, you change it, and you watch what happens — with official figures, visible assumptions and no invented numbers.

## The loop

The lesson has four steps, and the shape came before the technology.

Observer. A personal basket faces the consumer price index. The official figures are there, with their reference period and their source.

Manipuler. You change the basket: more food, less transport, a different weight for vegetables. The model recalculates. The interesting moment is when the assumption you changed produces a result you did not expect.

Interpréter. A quiz with targeted feedback, a free restitution, and a self-assessment. The point is to separate "I can explain the mechanism" from "I recognise the right sentence".

Synthèse. The key idea, the limits of the model, the sources, and the progress you have made.

The current step lives in the URL. A link opens the exact step, and the browser's back button behaves like a browser's back button. Four steps do not justify a router.

## The numbers have to have a paper trail

The first version of a project like this is tempting to fake. You can put a chart on a page and a percentage next to it and it will look like teaching. I did not want that, for a specific reason: the subject is politically and personally sensitive, and a wrong number is not a bug in a demo, it is a claim about someone's life.

So every figure in the app is tied to a snapshot with five fields: reference period, comparison period, unit, geography and source. The first frozen snapshot covers the HCP consumer price index for October 2026, published on 20 November 2026. It includes the national index at +1.9 percent year on year, food at +0.3 percent, transport at +11.6 percent and vegetables at +6.8 percent month on month. The 37.28 percent food weight is stored separately as the base-2017 basket rather than mixed into the same number.

Nothing is fetched at runtime. The numbers are embedded at build time, with their provenance, because a number without a source should not be publishable.

## Assumptions stay on screen

A simulation can create a second problem: people start treating the model as the truth. If the app lets you move a basket, it has to show you that the basket is yours, not the economy's.

The weighted calculation is visible, the reset is explicit, and the synthesis states what the model does not capture. The goal is for the learner to leave with a mechanism, not with a personalised inflation rate they can quote as fact.

## A tutor that refuses

The floating tutor answers questions about the lesson. It is not a language model. It is a set of deterministic rules with explicit refusals.

That choice costs capability and buys three things:

- The answers cannot contain an invented figure.
- The app works with no API key, no network call and no data leaving the browser.
- The behaviour is testable, because a rule either matches or it does not.

The tutor records abstentions as progress events. A refusal is information: it tells me which questions the lesson does not answer, without storing the question itself. Free-text answers and tutor questions are never persisted.

## Static by design

OXO is a React 19 and TypeScript application compiled by Vite. There is no application server, no database and no network request at load time. The content is in the bundle, the progress is in local storage, and the deployed artifact is a set of static files.

That decision removes a backend, a database and an availability risk. The cost is that a new HCP release requires a rebuild, and there is no server-side personalisation. For a learning tool with a monthly data cadence, that is the right trade.

The content pipeline is where most of the engineering effort went. Glossary cards stay as readable Markdown in the repository, and a validation script runs before the build. It checks the required fields — simple definition, source, related concepts, review date — plus the lesson manifest, the quiz, the snapshots and the editorial status. An incomplete card fails the build and names what is missing. New editorial content stays marked for human review until someone validates it.

That is not glamorous, but it is the difference between a content site and a content system.

## Accessibility and the unglamorous details

A teaching tool has to work for the people who need it, which means the details matter: a focus trap in dialogs, Escape to close, focus returned to the trigger, a light and dark theme applied before first paint, keyboard shortcuts, reduced-motion support and a page that does not go blank when one component throws.

None of this shows up in a screenshot. All of it decides whether someone can use the lesson.

## Open questions I have not closed

- The tutor's provider and privacy policy: today there is no generative tutor, and adding one is a decision, not a feature.
- Analytics and error collection: today there is none, so there is no evidence about how real learners use the app.
- Branch protection: the CI and Vercel deploy independently, so without protection a red build can still be published. That is documented as an open decision, not hidden.

## What I learned

Three things, in order of how much they changed the product:

- Provenance is a feature. The moment a number carries its period and source, the conversation changes from "is this true?" to "what does this period compare to?".
- A simulation has to show its own limits. Otherwise it teaches confidence instead of understanding.
- A tutor that refuses is more trustworthy than one that improvises. The refusal is a visible boundary, and boundaries are what make a tool usable for learning.

OXO is an advanced pilot, not a finished product. It is French only, it covers one country and one lesson, and the learning impact is not measured yet. But the loop works, the numbers have sources, and the assumptions stay on screen — which is the part I wanted to get right first.

The repository is at github.com/FrancKINANI/oxo.
