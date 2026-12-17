---
title: "Detecting Ships From Space on an Edge CPU"
date: "2026-06-26"
tags: ["Edge AI", "Computer Vision", "SAR", "Satellite", "YOLOv8", "Remote Sensing"]
category: "Technical"
featured: true
published: true
project: "maritime-edge-ai-intel-platform"
description: "How maritime-edge-ai-intel-platform ingests real Sentinel-1 SAR scenes and detects vessels with an INT8-quantized YOLOv8 detector on constrained edge hardware."
image: "/covers/maritime-edge-ai-vessel-detection.png"
readTime: "8 min read"
excerpt: "Vessel detection from real Sentinel-1 SAR imagery is hard. Doing it on a CPU-only edge environment, with a quantized model and a microservice pipeline, is harder. Here is how the platform is built."
---

Most computer vision projects start from a nice labeled dataset of photos. This project starts from radar. Sentinel-1 is a European satellite that images the entire Earth's surface with synthetic aperture radar, day and night, through clouds. The output is not a photograph. It is a complex radar scene that needs real preprocessing before any detector can make sense of it.

maritime-edge-ai-intel-platform is a microservice-based edge platform that does the whole job: ingest real Sentinel-1 IW GRDH scenes, preprocess them, run vessel detection, and geolocate every detection. The twist is that it is designed to run in a constrained, CPU-only satellite environment.

## Why SAR Instead of Optical Imagery

Optical satellites cannot see through clouds and do nothing at night. Radar sees both. For maritime surveillance, that makes SAR the workhorse. The cost is that SAR data is not intuitive: pixel values encode radar backscatter, the geometry is slant-range based, and speckle noise is everywhere.

The platform therefore runs a chain of five preprocessing pipelines, from raw scenes to an MVSSD-enhanced full chain, that turn radar data into something a neural network can actually detect vessels in.

## The Detector

The detection stage uses YOLOv8, exported to ONNX and quantized to INT8. Quantization is not an optimization detail here, it is a hard requirement: the target environment has no GPU, and a full-precision model is too slow and too large to be practical.

The trade-off is real. INT8 quantization costs a little accuracy and needs careful calibration. In exchange the model runs fast enough to be operationally useful on edge hardware, which matters more than a percentage point of mean average precision.

Detection outputs go through NMS post-processing before anything is reported.

## From Pixels to Coordinates

A detection box in image space is useless for maritime operations. The platform georeferences every detection from pixel coordinates to latitude and longitude using GCP-based transforms, with zero error measured at the control points. Each vessel ends up with a real position on the globe, not a position in a radar image.

That opens the door to the parts of the problem that are actually interesting:

AIS ground truth, pulled from the Global Fishing Watch API, is used to validate detections and, more importantly, to find dark vessels: ships that are present in the radar scene but absent from AIS. Those are the ships that matter for monitoring illegal or unregulated activity.

Satellite tracking uses TLE orbital data, with SatNOGS as the primary source and Celestrak as fallback, so the platform knows where the satellite is and when a scene was actually captured.

Every detection is classified by maritime zone: territorial waters, exclusive economic zone, or high seas. The system supports three operational modes around those classifications.

## Architecture Lessons

The platform is built as cooperating microservices in Python with FastAPI, sharing a Redis cache, with SQLite for persistence and Docker for packaging. Coordinating several services that each touch a different stage of the pipeline was one of the harder parts of the project, and the Redis cache is what keeps the stages from recomputing expensive intermediate results.

The biggest lesson is about constraints. Given a GPU and unlimited power, vessel detection on SAR is a solved research problem. Given a CPU, a power budget, and real scenes arriving on a schedule, it becomes an engineering problem: quantization choices, latency tuning, pipeline ordering, and caching strategies. The research gets the headlines, but the engineering is what makes a system operational.

## What Is Next

The project is in progress, and the repository shows the current state honestly. The direction of travel is improving dark-vessel detection, tightening the georeferencing pipeline, and making the operational modes more useful for real monitoring workflows.

Detecting ships from space on an edge CPU is the kind of problem that sounds impossible until you break it into pieces small enough to ship. This platform is that breakdown, committed one microservice at a time.
