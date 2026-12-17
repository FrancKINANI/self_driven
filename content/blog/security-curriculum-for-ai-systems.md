---
title: "Attack What You Build: A Security Curriculum for AI Systems"
date: "2026-10-22"
tags: ["Security", "AI Security", "Threat Modeling", "Systems", "Production", "Education"]
category: "Security"
featured: false
published: true
project: "securite-systemes-ia"
description: "Why I wrote a 15-module course that starts at the machine, ends at an AI system in production, and attacks the same fictional assistant at every layer — and the one principle that organises all of it."
image: "/covers/security-curriculum-for-ai-systems.png"
readTime: "10 min read"
excerpt: "Security is not a property of a component. It is the control of information transitions between trust zones, evaluated against a named adversary. That sentence explains why most AI security advice fails."
---

Most people building AI systems today learned the model layer first. They can explain embeddings, retrieval and tool calling. Ask them what a socket is, where TLS terminates, which process holds the API key, or what the defender sees in a log after an injection, and the answer gets thin.

That is not a criticism of AI engineers. It is a description of the order in which the field taught us. But it produces a specific failure: systems that are impressive in a demo and indefensible in production, because the interesting attacks do not happen at the model layer alone.

I wrote a course to close that gap for myself. It is in French, it is fifteen modules long, and it has one organising idea.

## The one sentence

Security is not a property of a component. It is the control of information transitions between trust zones, evaluated against a named adversary.

Three consequences follow, and they recur in every module:

- Without a named adversary there is no security, only features. "It is encrypted", "it is isolated" and "we store nothing" mean nothing until you say against whom, who observes what, and what the attacker has to spend.
- The boundary is where information changes hands, not where the firewall is drawn on the architecture diagram. A diagram often lies; a data flow rarely does.
- An AI system does not change the rule. It adds a new boundary: the model executes instructions that arrive as data.

That last point is the core of the AI-security module. A model is an interpreter whose source code arrives as data. In a normal program, the parser separates syntax from value. In a prompt, instructions and content share one natural-language channel, and the model has to decide which is which. That decision is attackable. It is not a bug in a parser; it is the nature of the channel.

## One system, attacked at every layer

The course uses a single running example: DocAssistant, the internal document assistant of a fictional 400-person logistics company.

Employees upload contracts, procedures and meeting notes. They ask questions in natural language. The assistant answers and can act: send email, read a ticket, query a read-only SQL replica.

It is deliberately ordinary, and that is the point. It has a web front end, sessions, containers, a CI/CD pipeline, secrets, a database, an external model provider and tools with real effects. It therefore has every layer the course needs.

The same upload path is a network question, a storage question, an ingestion question and an AI injection question. The course attacks it at each layer and defends it at each layer. Without the running example, you learn disconnected topics. With it, you learn a system.

## The method

Every module follows the same five-part structure:

- The question: the concrete problem, stated simply.
- The first principle: the underlying idea in one or two sentences, before any mechanism.
- How it works: the mechanism, with a worked example and its real output.
- Where it breaks: the limit, the hidden assumption, the case where the reasoning reverses.
- What it changes: the application to DocAssistant, and to your own practice.

Each module ends with self-verification questions. The goal is not the right answer. It is finding out whether you would catch a confident, false claim — the skill that protects you from believing a scan report, a project README or a language model.

## The modules

The first four are the foundation, read once in order: method, trust boundaries, network, and names/TLS/encryption. Then there are three paths.

Path A, understand the machine: the foundation plus post-exploitation and detection. You should be able to explain what happens between a keypress and a byte on the wire, and where to place a boundary.

Path B, offensive: threat modelling, reconnaissance, exploitation, post-exploitation, labs. You should be able to map a target, choose a class of bug, prove impact and write a report a developer can use.

Path C, AI in production: threat modelling, AI-system security, sandboxed agents, productionisation, labs. You should be able to design, threaten, harden and operate an AI service, and defend the choices.

The offensive path is not the "advanced" one. Path C assumes the foundation: you cannot secure an agent that calls a shell if you do not know what a process is.

## The AI-specific part

Two modules carry the new material.

The first treats the model as an untrusted interpreter and maps five attack surfaces: the input, the retrieved content, the model itself, the output, and the tools. Indirect prompt injection is the serious version: an attacker writes instructions into a document, the retrieval step feeds it to the model, and a tool call turns the model's mistake into a real action.

The second is about sandboxing agents with policy. The principle is that agent security does not live in the model, the harness or the system prompt. It lives in the execution environment. The brain stays outside the sandbox; the hands run inside it, where nothing is permitted by default. Every capability — read a path, call a host, run a package install — is declared in a versioned policy and enforced outside the agent's process, where a prompt injection cannot talk its way around it.

That is the part most AI security advice misses. A better system prompt is not a boundary. A closed tool set, default-deny policy and kernel-level isolation are.

## Production is a control problem

The production module starts from a hard rule: a control that is neither automated nor measured does not exist. "We are careful" is an intention. In production it is an unverifiable claim.

A control exists when a machine enforces it, it can be tested, and you can produce evidence that it was applied today and three months ago. The gap between a secure system and a system documented as secure is where most incidents live.

The four layers are identity and access, isolation and least privilege, data lifecycle, and observability and response. They hold each other up. Perfect identity with an open network is useless; perfect isolation with no logging makes the incident invisible.

For agents specifically, the rule is that an agent must have its own principal with its own reduced rights. An agent that acts "as the user" inherits every one of the user's permissions and every one of the user's mistakes.

## The non-negotiables

The course states five rules, and they are not decoration:

- Legal scope: only your own machines, isolated VMs, or a target with written authorisation naming hosts, dates and permitted techniques. "I am learning" is not authorisation.
- Isolation: snapshots, a separate network, never the daily machine as a target. A badly scoped scan can leave your network; a VM cannot.
- The notebook: no command without a line recording what you looked for, what you expected, what you got and what surprised you.
- Mission before tool: not "how do I use ffuf" but "which paths exist on this server".
- Publish your failures: a report with only successes is an advertisement.

## What it does not do

The course will not make anyone an expert in two weeks. Levels zero to two are reachable in a few weeks of regular work; levels three and four take months and real systems. It does not replace a CTF, an internship or a certification. It gives the reading grid that makes those useful.

It also has no measured learning outcomes. It is a written curriculum, not a study. The honest status is that the material exists, the structure is coherent, and whether it produces the intended skill is untested.

That is the same standard the course applies to security claims, so it would be strange to exempt itself.

The full course is public, in French, at github.com/FrancKINANI/securite-systemes-ia.
