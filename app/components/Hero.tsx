'use client';

import Link from 'next/link';
import WordRotator from './WordRotator';

const exploring = [
  'vessel detection on Sentinel-1 radar, quantized to run on edge CPUs',
  'fully offline RAG — with real evaluation, not just vibes',
  'multi-agent systems engineered so they can’t touch real money',
  'robot navigation in ROS + Gazebo, simulation-first',
  'portable, encrypted environments for AI coding agents',
  'a sourced market pipeline for my agent — nothing invents a number',
  'a personal agent governed by a kernel, not by a prompt',
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Layered background: blueprint grid + drifting aurora orbs */}
      <div className="absolute inset-0 bg-grid fade-in" />
      <div
        className="orb animate-drift h-[36rem] w-[36rem] bg-orange-500/30 -top-40 -right-24 fade-in"
        style={{ animationDelay: '1.2s' }}
      />
      <div
        className="orb animate-drift h-[30rem] w-[30rem] bg-fuchsia-500/20 bottom-[-8rem] -left-24"
        style={{ animationDelay: '7s' }}
      />
      <div
        className="orb animate-drift h-[22rem] w-[22rem] bg-rose-500/15 top-1/3 left-1/2"
        style={{ animationDelay: '14s' }}
      />

      {/* Floating tech chips (large screens only) */}
      <div className="hidden xl:block absolute right-[6%] top-[24%] z-20">
        <div className="animate-float flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 backdrop-blur-md shadow-xl">
          <i className="ri-satellite-line text-orange-400 text-lg"></i>
          <span className="text-sm text-gray-200 whitespace-nowrap">Sentinel-1 · SAR</span>
        </div>
      </div>
      <div className="hidden xl:block absolute right-[10%] top-[46%] z-20">
        <div
          className="animate-float-slow flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 backdrop-blur-md shadow-xl"
          style={{ animationDelay: '1.4s' }}
        >
          <i className="ri-cpu-line text-orange-400 text-lg"></i>
          <span className="text-sm text-gray-200 whitespace-nowrap">INT8 · on-device</span>
        </div>
      </div>
      <div className="hidden xl:block absolute right-[16%] top-[68%] z-20">
        <div
          className="animate-float flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 backdrop-blur-md shadow-xl"
          style={{ animationDelay: '2.6s' }}
        >
          <i className="ri-robot-line text-orange-400 text-lg"></i>
          <span className="text-sm text-gray-200 whitespace-nowrap">ROS · Gazebo</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-28">
        <div className="max-w-3xl">
          <div className="fade-in-up mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-md">
            <span className="animate-pulse-dot h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            <span className="text-sm text-gray-300">
              Julius · SelfDriven — <span className="text-white">building in public</span>
            </span>
          </div>

          <h1
            className="fade-in-up text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight"
            style={{ animationDelay: '120ms' }}
          >
            Software that learns,
            <span className="text-gradient-animate block">sees, and moves.</span>
          </h1>

          <p
            className="fade-in-up mt-5 font-maple text-lg md:text-xl font-semibold text-orange-400/90"
            style={{ animationDelay: '180ms' }}
          >
            Building intelligent systems — from models to production.
          </p>

          <p
            className="fade-in-up mt-6 text-lg md:text-xl leading-relaxed text-gray-300 max-w-2xl"
            style={{ animationDelay: '240ms' }}
          >
            I’m Julius — an engineering student specializing in Machine Learning and AI systems.
            I pick the hardest problems I can reach and ship them for real: local AI, satellite computer
            vision, agent systems, and robots. No tutorials, no fluff — just code, commits, and curiosity.
          </p>

          {/* Rotating terminal line */}
          <div
            className="fade-in-up mt-8 inline-block max-w-full rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-md"
            style={{ animationDelay: '340ms' }}
          >
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="font-mono font-semibold text-orange-400">&gt;_</span>
              <span className="uppercase tracking-wider">currently exploring</span>
            </div>
            <p className="mt-2 text-base md:text-lg leading-snug text-gray-200">
              <WordRotator words={exploring} />
            </p>
          </div>

          <div
            className="fade-in-up mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4"
            style={{ animationDelay: '440ms' }}
          >
            <Link
              href="/projects"
              className="group btn-glow inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:-translate-y-0.5"
            >
              Explore my projects
              <i className="ri-arrow-right-line transition-transform duration-300 group-hover:translate-x-1"></i>
            </Link>
            <Link
              href="/blog"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-orange-400/60 hover:bg-white/[0.06] hover:-translate-y-0.5"
            >
              <i className="ri-article-line text-orange-400"></i>
              Read the blog
            </Link>
            <a
              href="https://github.com/FrancKINANI"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-xl text-gray-300 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-400/60 hover:text-orange-400"
            >
              <i className="ri-github-line"></i>
            </a>
          </div>

          <div
            className="fade-in-up mt-12 flex flex-wrap gap-x-8 gap-y-3 text-gray-400"
            style={{ animationDelay: '540ms' }}
          >
            {[
              { icon: 'ri-brain-line', label: 'Local AI & Machine Learning' },
              { icon: 'ri-satellite-line', label: 'Edge AI & Computer Vision' },
              { icon: 'ri-stack-line', label: 'Agent Systems & Tooling' },
            ].map((item) => (
              <div key={item.label} className="flex items-center text-sm md:text-base">
                <i className={`${item.icon} mr-2 text-orange-400`}></i>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blend into the next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#05060b]" />

      {/* Scroll cue */}
      <a
        href="#featured"
        aria-label="Scroll to featured projects"
        className="hidden md:flex absolute bottom-6 left-1/2 z-20 -translate-x-1/2 flex-col items-center gap-1 text-gray-500 transition-colors hover:text-orange-400"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">scroll</span>
        <i className="ri-arrow-down-line animate-scroll-cue text-lg"></i>
      </a>
    </section>
  );
}
