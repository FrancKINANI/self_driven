---
title: "Industrial Anomaly Detection: What 83 Bottles Taught Me About Honest Benchmarks"
date: "2026-12-17"
tags: ["Computer Vision", "Anomaly Detection", "Evaluation", "MVTec AD", "PyTorch", "Python"]
category: "Computer Vision"
featured: false
published: true
project: "industrial-anomaly-detection"
description: "A normal-only detector on MVTec AD bottle reached AUROC 1.000 on the sealed test set. The more useful result was everything the number hides: a shared false alarm, a protocol slip and a localisation map that is not a segmentation."
image: "/covers/industrial-anomaly-detection-mvtec.png"
readTime: "7 min read"
excerpt: "It is easy to get a perfect AUROC on a small test set and stop reading. I tried to make the test set disagree with me: freeze thresholds on normal data, open the test once, and write down the errors and the protocol breach."
---

A factory inspection line has a simple goal: keep defective products off the line. The hard part is that defects are rare, varied and impossible to enumerate in advance. You cannot collect labelled examples of every way a bottle can break, scratch or get contaminated. The only abundant data is what normal looks like.

So the project had a clear constraint from the start: fit on normal images only, then evaluate on a test set that was not allowed to influence a single hyperparameter, threshold or feature choice.

That constraint is easy to state and hard to honour. The first version of any model wants to look at the test set. "Just checking" a threshold is how a benchmark quietly becomes a demo.

## The dataset and the seal

I used MVTec AD, category `bottle`: 209 healthy training images and 83 test images (20 normal, 63 defective across `broken_large`, `broken_small` and `contamination`). The healthy images were frozen into a fit set of 167 and a normal-validation set of 42 with a fixed seed; the test set was kept in a separate folder until thresholds were frozen and a SHA-256 hash of the freeze file was recorded.

The protocol had three levels: L0 audited file names and hashes, L1 fit and threshold selection on normal data only, and L2 one sealed evaluation. Thresholds came from the 42 normal-validation images only: `tau_img` at the 95th percentile of normal scores and `tau_pix` from the median of per-image pixel quantiles. No test image touched those choices.

I compared three normal-only methods in the same interface:

- HOG/LBP local features with a One-Class SVM — the classical baseline.
- Frozen ImageNet ResNet18 embeddings with a 1-NN memory bank.
- PatchCore-lite: a ResNet18 patch memory reduced with a greedy k-center coreset.

## The numbers

Image level, at the frozen thresholds:

| Method | AUROC | AP | Recall | Precision | F1 | False alerts |
|---|---:|---:|---:|---:|---:|---:|
| HOG/LBP + OC-SVM | 0.940 | 0.980 | 49/63 (0.778) | 0.961 | 0.860 | 2/20 |
| ResNet18 1-NN | 1.000 | 1.000 | 63/63 | 0.984 | 0.992 | 1/20 |
| PatchCore-lite | 1.000 | 1.000 | 63/63 | 0.969 | 0.984 | 2/20 |

Two things surprise me even now.

First, the classical baseline ranks well (AUROC 0.940) and still misses 14 defects at its absolute threshold. The ranking is mostly right; the fixed false-alert budget is what creates the misses. For `broken_small` it finds 16/22 and for `contamination` 13/21.

Second, ResNet18 1-NN and PatchCore-lite are not distinguishable on this sample. Their image AUROC is identical (1.000), the Spearman rank correlation of their 83 scores is 0.992, and the F1 confidence intervals overlap heavily. The coreset mostly buys latency: median 231 ms per image for PatchCore-lite versus 572 ms for ResNet18 1-NN on a 4 vCPU CPU-only machine. I cannot claim PatchCore is more accurate here; I can claim it is faster at this coreset budget.

## The pixel map is not a segmentation

At pixel level the picture changes fast:

| Method | AUROC pixel | AP pixel | Mean Dice |
|---|---:|---:|---:|
| HOG/LBP + OC-SVM | 0.753 | 0.153 | 0.184 |
| ResNet18 1-NN | 0.980 | 0.674 | 0.399 |
| PatchCore-lite | 0.979 | 0.658 | 0.379 |

An AUROC of 0.98 next to a Dice of 0.40 is not a contradiction. Defects cover a small fraction of the image, so the well-classified background dominates the AUROC; average precision punishes the background pixels that sit above the threshold. The map is interpolated from a 32×32 then 7×7 grid, so a defect 10 pixels wide lands in one cell and the boundary is necessarily blurry. The detector knows there is an anomaly and roughly where — not its contour. That is exactly why the next module is region segmentation rather than another pixel-level model.

## The error analysis is the most useful part

The same normal image, `test/good/006.png`, triggers the strongest false alert in all three methods. Looking at the overlay, there is a hot band below the bottle silhouette at the lower edge of the image. Three very different representations failing on the same image is a strong signal that the problem is the data, not one model: the edge patch mixes background, reflection and shadow in a way the fit set did not cover. The honest fix would be to broaden the background coverage in the fit set — not to tune the threshold on that test image, which would be cheating.

A second case is `test/contamination/004.png` under HOG/LBP: a faint brown smear barely moves a local histogram in a 64×64 patch. That is a structural limit of the descriptor, not a hyperparameter miss.

There is also a statistical trap I had to write down: for the two deep methods, the bootstrap AUROC confidence interval degenerates to `[1.000–1.000]`. That is not proof of perfect accuracy; with total separation, every resample gives 1.0. The real evidence is the raw error counts — one and two false alerts on 20 normal images — and the tiny sample of 63 defects.

## The protocol slip I did not hide

After freezing and starting the sealed evaluation, the first run crashed on a configuration bug after scoring HOG/LBP and before scoring the other two methods. I fixed the bug (it set `nu=None` for methods that have no One-Class SVM — unrelated to any score) and ran the evaluation again.

The freeze hash was verified in both processes and no threshold or configuration changed. But the test set had now been read by two processes. A third party cannot verify from the repository alone that the code fix was independent of the result; they have to trust me. So the project declares the deviation in the results document instead of pretending the seal held. Rewriting history to make the protocol look clean would destroy the traceability that makes the result worth anything.

The practical lesson — and the one I would carry to any benchmark — is to write down deviations while they are still embarrassing, because an unrecorded protocol change turns a measurement into a story.

## Cost matters as much as accuracy

All runs were on 4 vCPU, CPU only, one inference thread:

| Method | Fit (167 images) | Median latency | p95 latency | Peak RSS |
|---|---:|---:|---:|---:|
| HOG/LBP + OC-SVM | 106.2 s | 608 ms | 643 ms | 591 MiB |
| ResNet18 1-NN | 21.4 s | 572 ms | 1004 ms | 1.23 GiB |
| PatchCore-lite | 220.7 s | 231 ms | 388 ms | 1.46 GiB |

The PatchCore-lite fit cost (221 s) is the greedy k-center coreset over 171k patches — an offline price paid for a 2.5× faster online path. No method is real-time, and none has been quantised or parallelised yet.

## What the numbers do not prove

This is one category, one lighting setup and 63 defect images. AUROC 1.000 on `bottle` predicts nothing about `carpet`, `grid` or `transistor`. The implementation is named PatchCore-lite on purpose: ResNet18 instead of WideResNet50, no local re-weighting, a capped coreset. It is not a reproduction of the paper.

The project is a pedagogical prototype: no certification, no deployment, no real-time claim. M2 (segmentation), M3 (OCR), M4 (video) and M5 (3D) are still specified and not started. Modules are kept isolated so a protocol or test mask from one never leaks into another.

If there is one thing I am taking from this: a clean benchmark is not one with a perfect score. It is one where the threshold was frozen before the test was opened, the errors are named, the failure analysis points at data rather than at luck, and the protocol slips are written down where the numbers are.

The code, the run records and the full results (including the protocol reserve) are at [github.com/FrancKINANI/industrial-anomaly-detection](https://github.com/FrancKINANI/industrial-anomaly-detection).
