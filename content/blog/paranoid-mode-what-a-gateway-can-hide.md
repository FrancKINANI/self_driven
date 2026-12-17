---
title: "Paranoid Mode: What a Privacy Gateway Can and Cannot Hide"
date: "2026-10-17"
tags: ["Privacy", "Tor", "Threat Modeling", "AI Agents", "zkAPI", "Security"]
category: "Security"
featured: false
published: true
project: "paranoid-agent"
description: "A drop-in gateway between an agent and a remote model provider can raise the cost of linking a request to a person — but only if it is honest about which layer it is protecting and which claims it cannot support."
image: "/covers/paranoid-mode-what-a-gateway-can-hide.png"
readTime: "9 min read"
excerpt: "Tor per conversation, local prompt rewriting, cover traffic and unlinkable payment sound like anonymity. Read the threat model: each one addresses a different adversary, and none of them hides the prompt from the provider."
---

On 16 October 2026, Vitalik Buterin described a "paranoid mode" for AI chats: a separate Tor circuit per conversation, prompts rewritten by a local model before they leave the machine, requests masked with cover traffic, and payment unlinked from identity. The design is compelling because it treats privacy as a stack of independent layers rather than a browser setting.

I started a project to build a local version of it. The most useful thing I have produced so far is not code. It is the document that says what the gateway would and would not protect.

## Four layers, four different adversaries

The reason a single "private mode" toggle fails is that it hides one observer and leaves the others. The design separates four layers.

Network. Tor, with a separate circuit per conversation. The network cannot trivially see that two sessions belong to the same user. But this is only half the job: if every request carries the same API key, the provider links the conversations regardless of the circuit.

Content. A local model rewrites each prompt, dropping details the remote model does not need to answer. The remote model still reads the rewritten prompt. It has to, in order to answer.

Payment. zkAPI proves the ability to pay without revealing which deposit is yours, so the provider does not receive a card or an account identity with the request.

Environment. The whole gateway runs in a kernel-enforced network namespace, so a single misconfigured request cannot leak directly to the internet.

Each layer addresses a different observer. That is the design's strength and its trap: improving the network layer while leaving the credential in place produces a comfortable demo, not privacy.

## Strength is a tier, not a word

The project defines four tiers and refuses to start when the environment cannot deliver the selected one.

T0 is baseline: Tor, application-level isolation, your own key. T1 adds per-conversation circuits and local prompt rewriting. T2 is the goal: per-conversation Tor, a kernel network namespace, fail-closed local rewriting, bounded cover traffic and zkAPI payment. T3 is experimental: a mixnet request path, constant-rate cover and the same payment requirement.

The tier model matters for a specific reason. T2 on macOS or Windows runs without kernel-enforced isolation, because that capability is not available there. The product has to say so rather than implying parity. And a T2 session running on a mock payment adapter has no payment unlinkability at all; the status endpoint reports it that way instead of displaying "Paranoid" as if it were achieved.

## What it does not hide

This is the part I care most about, because privacy projects tend to bury it.

- The provider still reads your prompt. It must, in order to answer.
- A provider that colludes with your Tor guard relay can correlate timing. Vitalik named this weakness himself; the answer is an experimental tier, not a claim.
- Your writing style and reused documents can still re-link sessions. Rewriting reduces this; it does not prove it away.
- Payment unlinkability is qualified. The zkAPI operator sees request timing and budget tier, the client discloses the note id to the indexer, and the current anonymity set is small.
- A compromised local machine defeats all of it.
- Attachments, images and any content outside the user role are not rewritten. In a tool-using agent loop, tool results, retrieved documents and replayed assistant history are re-sent every turn, so the protected fraction shrinks as the agent does more work.
- An OpenAI-compatible wire format is not OpenAI the provider. zkAPI mints short-lived OpenRouter keys; there is no evidence that OpenAI or Anthropic accept them. At T0 and T1, your own key reaches the provider, and the provider knows exactly who you are.

That list is longer than the feature list, and it should be. A privacy tool whose limitations are shorter than its claims is lying somewhere.

## Why document first

The repository currently has no gateway. It has a problem statement, a plan comparing three candidate architectures, an architecture, an implementation plan, an evaluation plan, a threat model, a per-layer options analysis, a decision log, annotated sources, and a ten-lesson primer.

That ordering is deliberate. Privacy engineering has a specific failure mode: a component that works, surrounded by a claim it cannot support. Writing the threat model first makes every later claim falsifiable. The normative document is the threat model; if the README claims more than its guarantee matrix allows, that is treated as a bug.

The first implementation milestone is equally deliberate. M0 is a small probe that proves egress is Tor-only and that conversations really land on separate circuits. It is built first because a perfect rewriter behind a leaking transport is theatre.

## The honest summary

The gateway raises the cost of linking an AI request to a person. It does not make you anonymous.

That sentence is not a marketing hedge. It is the design constraint. The project is worth building because the cost of linkage is a real, measurable thing, and because the alternative — a hosted chat that links every conversation to an account by default — is the current baseline.

But the claim has to stay smaller than the mechanism. Tor circuits do not fix a stable credential. Local rewriting does not protect tool results. Payment privacy depends on an external protocol with its own trust assumptions. And none of it survives a compromised laptop.

## What I am taking from it

Even without code, the design has changed how I think about the other agent projects in my lab.

- Every egress decision belongs in one auditable place. A container with a network route is a boundary you cannot see.
- A privacy control needs a named adversary, or it is decoration.
- The status of a system should report degraded guarantees, not the label the user selected.
- The most valuable artifact is often the list of things the design does not do.

The documentation is public at github.com/FrancKINANI/paranoid-agent. The implementation is not written yet, and the repository says so on the first screen.
