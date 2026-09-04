---
title: "ant: The Tiny Rust App I Built to Fight My Own Doomscrolling"
date: "2026-09-03"
tags: ["Rust", "Desktop", "Focus", "Productivity"]
category: "Personal"
featured: false
published: true
description: "A lightweight Rust desktop app that quietly reminds you when you are sinking into passive screen consumption — inspired by the classic Windows 'ants' prank."
image: "/covers/ant-doomscrolling-app-in-rust.png"
readTime: "5 min read"
excerpt: "I noticed the hours disappearing into feeds I did not even enjoy. So I wrote a tiny Rust app that makes my own mindlessness visible — one pixel-sized ant at a time."
---

## The problem: mindless scrolling

I noticed a pattern I did not love: moments of low-intent screen consumption — opening a feed "for a second" and surfacing twenty minutes later with nothing to show for it. The apps are designed to be sticky. Fighting that with willpower alone was losing battle after battle.

## Why the "ants" idea works

The classic Windows **ants prank** is a desktop wallpaper that slowly fills your screen with tiny pixel ants. Harmless, funny — and completely unignorable.

That was the insight: you cannot *argue* with a distraction, but you can make it *visible*. The first step out of a doomscroll is awareness, and awareness can be designed.

So `ant` — a small Rust desktop application — quietly detects low-intent screen consumption and starts populating the screen with little ants. The more passive the session, the more ants appear. It does not block apps, no aggressive timers, no guilt trip. It just makes the time visible.

## What I built

- **Rust, lightweight** — a tiny desktop app with no heavy runtime. It sits in the background using almost nothing.
- **Passive consumption detection** — heuristics on activity, rather than punishing app blacklists.
- **Gentle feedback** — ants creep in progressively; closing the app or actually doing something clears them.
- **Inspired by the classic prank, built as a tool** — same mechanics, different intent.

```rust
// the whole personality of the app fits in a few hundred lines:
// watch activity → when idle-input + active-screen → spawn an ant
```

## What I learned

- **Small tools beat big resolutions.** A 2 MB app that changes one behavior beats a platform that promises to change all of them.
- **Awareness is an interface problem.** The best "productivity" tool I have built is the one that does nothing except observe.
- **Rust keeps hobby projects honest.** The borrow checker made the app's state machine — activity → spawn → clear — simpler than the Rust I write at work.

The repo is public: [github.com/FrancKINANI/ant](https://github.com/FrancKINANI/ant). It is intentionally small — the sort of project that should stay small.