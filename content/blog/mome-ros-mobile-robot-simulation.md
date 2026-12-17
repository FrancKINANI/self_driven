---
title: "Mome: Teaching a Simulated Robot to Navigate With ROS"
date: "2024-07-17"
tags: ["Robotics", "ROS1", "Gazebo", "Simulation", "Navigation", "SLAM"]
category: "Robotics"
featured: false
published: true
project: "Mome"
description: "A retrospective on Mome and Mome Gen: two ROS1 Noetic projects that took a simulated four-wheel robot from mapping to localization to autonomous navigation."
image: "/covers/mome-ros-mobile-robot-simulation.png"
readTime: "6 min read"
excerpt: "Before the AI projects, there were robots. Mome and Mome Gen are where I learned that a robot that can map, localize, and navigate is a system of many small systems working together."
---

Long before the satellite imagery and the local language models, my projects were about robots. Mome and its sibling Mome Gen are ROS1 Noetic simulations of a four-wheel mobile robot in Gazebo, doing the classic robotics trinity: mapping an environment, localizing within it, and navigating across it autonomously.

This post is a retrospective, written from the state those repositories are in now. They are completed projects, and they taught me more about systems thinking than any single piece of software since.

## The Setup

The projects run the standard ROS simulation stack on Ubuntu 20.04: ROS1 Noetic for the middleware, Gazebo as the physics simulator, and RViz for visualization.

The robot itself is described in URDF, built with xacro so the messy parts of robot description stay maintainable. Getting a four-wheel mobile platform that actually drives correctly in simulation is its own problem: wheel geometry, collision meshes, and the kinematics all have to agree, or the robot drives into walls for reasons that have nothing to do with the navigation code.

## The Trinity: Map, Localize, Navigate

The three stages look like a pipeline, but each one depends on the ones before it:

Mapping uses the robot's onboard sensors to build an occupancy grid of the environment. If the map is wrong, everything downstream is wrong.

Localization answers the question the map cannot: where am I in this map right now? The robot has to track its position as it moves, correcting for the drift that accumulates from odometry alone.

Navigation is where it comes together. Given a map and a known position, the robot plans a path to a goal and follows it while avoiding obstacles. The navigation stack turns that into reality with local and global planners and costmaps that encode how expensive each area is to drive through.

The launch files tie Gazebo, RViz, and the navigation stack together so the whole simulation comes up cleanly. That is more of an achievement than it sounds: ROS brings up many nodes, and every ordering and remapping issue surfaces as a robot that sits still and does nothing.

## Mome and Mome Gen

Mome is the main repository, the full mapping-to-navigation pipeline. Mome Gen is its sibling: a generated four-wheel robot simulation package with its own URDF, worlds, and planner configuration. Working on both in the same month was useful in an unexpected way, it forced me to think about what a complete robot package needs to contain, independent of any particular robot design.

The two repositories together are a decent template for anyone starting simulation-first robotics: a robot description, a world, sensor integration, and the launch stacks that make everything run.

## The Hard Parts

Tuning costmaps and planners for a four-wheel robot is where the time went. A costmap that is too conservative makes the robot refuse to move. One that is too permissive makes it clip corners and collide. Planners tuned for one environment misbehave in another. Simulation makes this iteration fast, but it does not make it free.

The less glamorous struggle was environment setup: ROS1 Noetic, Gazebo, and RViz on Ubuntu 20.04 is a stack with opinions about versions, and bringing it up reproducibly was a real part of the project. Anyone who has fought a ROS install knows that the first robot you debug is your own system.

## What Robotics Taught Me

Robotics is the original full-stack discipline. A navigating robot is perception, state estimation, planning, control, and system integration, all at once, and the failure mode of the whole is determined by the weakest part. That lesson carried directly into the AI projects that followed: maritime-edge-ai-intel-platform is also a pipeline of cooperating systems where the integration is the hard part.

Simulation-first development is the right instinct. Everything that could be learned about mapping, localization, and navigation was learned faster in Gazebo than it could have been on physical hardware, and the same code structure transfers when a real robot arrives.

Mome and Mome Gen sit at the beginning of my public project history. They are not the most sophisticated things on this site, but they are where I learned to make many small systems cooperate, which turned out to be the skill everything else is built on.
