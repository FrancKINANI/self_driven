---
title: "Running LLMs Fully On-Device: No Cloud, No API Keys"
date: "2026-08-25"
tags: ["Local AI", "LLM", "llama.cpp", "On-device", "Privacy"]
category: "Technical"
featured: false
published: true
description: "Two explorations into local-first AI: Tether's QVAC SDK playground (Whisper, embeddings, generation, TTS, all on-device) and an offline SLM prototype with Phi-3-mini."
image: "/covers/running-llms-on-device-without-the-cloud.png"
readTime: "7 min read"
excerpt: "A model that never leaves your machine changes what 'trusting the AI' means. Here is what I learned running STT, RAG, generation, and TTS without a single API call."
---

## Why on-device AI is worth exploring

Most AI products are a thin client over someone else's API: your text leaves the machine, the vendor decides what "the right answer" is, and the bill shows up monthly.

On-device AI is the opposite: the model is a local file, inference happens on your hardware, and nothing leaves the machine. For privacy-sensitive work — notes, documents, voice — that is not a nice-to-have, it is the point.

## QVAC Lab: a full local AI stack

[qvac-sdk-playground](https://github.com/FrancKINANI/qvac-sdk-playground) is a hands-on playground for **Tether's QVAC SDK** — an open-source, local-first AI SDK running models fully on-device through the `qvac-fabric` engine, a llama.cpp fork.

- **No cloud, no API keys.** Models are downloaded once from a peer-to-peer model registry and cached locally.
- **Whisper speech-to-text** on-device.
- **Embeddings + minimal RAG** — retrieve over your own documents, no upload.
- **Streaming LLM generation.**
- **Text-to-speech**, with a small helper that wraps PCM samples into playable WAVs.

```text
registry.js        → see what is available
transcription.js   → speech → text (Whisper)
embeddings.js      → embeddings + minimal RAG
generation.js      → streaming LLM text generation
```

The project structure exists to make each capability a runnable example — my way of learning an SDK by turning every feature into a script I could actually run.

## note_summarizer: the offline-first SLM prototype

The companion experiment, [note_summarizer](https://github.com/FrancKINANI/note_summarizer), validates running a **Small Language Model** fully offline:

- A Python prototype via `llama-cpp-python` loads a **Phi-3-mini** GGUF model and runs a chat completion — no network, no keys.
- The roadmap is a **Flutter mobile app that runs AI entirely on-device**: resource-aware model selection (4-bit / 8-bit GGUF), encrypted local storage, optional opt-in cloud sync.

```python
from llama_cpp import Llama
llm = Llama(model_path="assets/phi-3-mini.gguf")
print(llm.create_chat_completion(messages=[{"role": "user", "content": "..."}]))
```

## What running it actually taught me

- **Quantization is the whole game.** A 4-bit GGUF turns "runs on a laptop" into "runs on a phone."
- **Latency is a feature.** On-device means no network round trip — and for a notes app that felt more important than raw benchmark scores.
- **Privacy as architecture.** When the model is a file, "not sending your data" is not a policy, it is physics.

Repo: [github.com/FrancKINANI/qvac-sdk-playground](https://github.com/FrancKINANI/qvac-sdk-playground) · [github.com/FrancKINANI/note_summarizer](https://github.com/FrancKINANI/note_summarizer)