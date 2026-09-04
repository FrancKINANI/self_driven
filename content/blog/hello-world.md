---
title: "Hello World: Meet Julius"
date: "2026-08-30"
tags: ["Personal", "AI", "Robotics", "Getting Started"]
category: "Personal"
featured: true
published: true
description: "A real introduction: who I am, why this site exists, and what I am building."
image: "/covers/hello-world.png"
readTime: "4 min read"
excerpt: "After years of building in private, this site is where I introduce myself properly — the projects, the detours, and what I am working on now."
---

Every software project starts with a hello world. This site is mine.

A quick introduction: I am Julius, a self-driven developer who spends most of my time on AI, machine learning, local AI, and robotics. Everything I build is public on my GitHub, and this site is where I write about how the work actually gets done.

## Why This Site

For a long time this site presented a fictional persona with made-up projects. I am done with that. This version of the site is about the real work: repositories you can open, code you can read, and problems I actually spent months on.

The blog posts here are written after the fact, from the commit history. When I say a system detects vessels on satellite radar imagery, there is a repository that shows exactly how. When I say a RAG pipeline is fully local, there is a docker-compose file that proves it. The writing is commentary on the code, never a substitute for it.

## What I Am Working On

The projects page holds the current picture, but the short version is:

- Maritime Edge AI, an edge platform that runs vessel detection on real Sentinel-1 SAR satellite scenes with an INT8-quantized YOLOv8 model, on constrained CPU-only hardware
- LocalNotebook, a local, privacy-first NotebookLM alternative with retrieval, reranking, and full MLOps tracking
- Ledgerline, a multi-agent investment research workspace where observability grows faster than authority and agents are sealed off from real capital by design
- agentpacknest, a Rust CLI that captures an AI coding agent's environment, memory, and secrets into one portable bundle
- Mome and Mome Gen, ROS1 simulations of a four-wheel robot doing mapping, localization, and autonomous navigation

The future projects page lists the concepts I am still shaping. Some of them will ship, some will be abandoned, and the record will show both.

## How I Work

I do not follow a single framework or stack. Each project picks the tools that fit the problem: Python and FastAPI for the edge platform, TypeScript and Next.js for the agent workspace, Rust for the CLI, ROS1 and Gazebo for the robots. The common thread is that everything must run, and ideally run locally, without depending on services I do not control.

I also keep a strict habit: unfinished work stays public and honestly labeled. A README that says in-progress is a promise, not an admission.

## What to Expect Here

The blog will cover the engineering story behind each project: the design decisions, the failures that taught me the most, and the specifics of edge deployment, RAG evaluation, multi-agent safety, and robot navigation. All of it ties back to repositories you can explore.

If you are learning similar things on your own, I hope the record of how these projects were actually built is useful to you. The best part of building in public is that the notes I write for my future self end up helping other people too.

Hello world. Let's build.
