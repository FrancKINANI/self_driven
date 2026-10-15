'use client';

import Link from 'next/link';

const pillars = [
  {
    name: "Models",
    icon: "ri-brain-line",
    description: "Understanding and evaluating the model itself — how it learns, where it fails, and whether it is actually better than the alternative.",
    items: ["Machine Learning", "Deep Learning", "Local LLMs", "RAG", "Computer Vision", "YOLOv8", "Evaluation", "PyTorch", "MLflow"]
  },
  {
    name: "Systems",
    icon: "ri-stack-line",
    description: "The engineering around the model — agents, orchestration, trust boundaries, and the deterministic software that keeps non-deterministic parts safe.",
    items: ["Agent Systems", "Multi-agent Orchestration", "Rust", "TypeScript", "Linux", "FastAPI", "Docker", "PostgreSQL"]
  },
  {
    name: "Deployment",
    icon: "ri-rocket-line",
    description: "Getting models onto real hardware — quantization, edge constraints, latency and cost, and shipping what actually runs.",
    items: ["Edge AI", "ONNX", "Quantization", "Microservices", "Reproducible Builds", "CI/CD", "GitHub Actions", "Remote Sensing"]
  }
];

const journey = [
  {
    year: "2023",
    title: "The Beginning",
    description: "Started building on GitHub — first programs in C, then Java. Curious about how complex systems work, I began learning by doing."
  },
  {
    year: "2024",
    title: "Robotics Discovery",
    description: "Built Mome, a mobile robot simulation with ROS1 Noetic, Gazebo, and RViz — my first deep dive into mapping, localization, and autonomous navigation."
  },
  {
    year: "2025",
    title: "Software at Scale",
    description: "Shipped Android apps (IMessenger, ShopEasy), Flutter apps (CityPulse, Local-Lens), and full SaaS platforms — learning production patterns along the way."
  },
  {
    year: "2026",
    title: "AI, Edge & Local",
    description: "Deep focus on AI: a local RAG system (LocalNotebook), vessel detection from Sentinel-1 SAR imagery on constrained edge hardware, and agent tooling like agentpacknest and Ledgerline."
  },
  {
    year: "now",
    title: "Owning the Stack",
    description: "Building the layer underneath the agents instead of around them: a governed Rust kernel for a personal agent (personal-agent-architecture) and a sourced, auditable market pipeline that feeds it (investment-intelligence). Plus learning a new runtime on the side — Solana programs in Rust — and taking the self-hosted, local-first philosophy from open source like Odysseus into my own design."
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen px-6 pt-28 pb-16">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="fade-in-up mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
            my story
          </p>
          <h1 className="fade-in-up text-4xl md:text-6xl font-extrabold tracking-tight mb-6" style={{ animationDelay: '80ms' }}>
            Self-driven,
            <span className="text-gradient block">systems-minded.</span>
          </h1>
          <p className="fade-in-up text-xl text-gray-400 max-w-3xl mx-auto" style={{ animationDelay: '160ms' }}>
            Engineering student specializing in Machine Learning and AI systems — building intelligent systems from models to production.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-orange-400">The Philosophy</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                I'm an engineering student specializing in Machine Learning and Artificial Intelligence,
                moving toward AI systems engineering. My path is learning by building: curiosity plus the
                willingness to fail fast and iterate. That's the "self-driven" part of everything I do.
              </p>
              <p>
                I don't just build applications that use AI. I build systems around models: architecture,
                constraints, orchestration, evaluation, failure modes, and deployment. The question that
                drives every project is not "what can I build with a model?" but "what does it take to make
                this system reliable?"
              </p>
              <p>
                Ownership is the thread I keep pulling. Most of my recent work asks the same question in
                different forms: who owns the data, who owns the runtime, and who is allowed to act. A
                self-hosted, local-first system is a philosophy I did not invent — I study open source
                projects that already live it, like Odysseus, and credit what I take from them. The goal
                is a personal system that lasts years, not one that lasts until the next provider change.
              </p>
              <p>
                The approach is simple: keep exploring, keep shipping, and let the work speak for itself.
                From satellite-vessel detection on edge hardware to multi-agent systems that can't touch
                real money, I'm driven by hard problems and the autonomy to solve them my own way.
              </p>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold mb-6 text-orange-400">Current Focus</h2>
            <div className="bg-gray-800/50 rounded-2xl p-6 mb-6">
              <h3 className="text-xl font-semibold mb-3 text-white">Gravity Areas</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start">
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  Machine Learning & Deep Learning — local LLMs, RAG, computer vision
                </li>
                <li className="flex items-start">
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  AI Systems Engineering — agent orchestration, tool contracts, observability
                </li>
                <li className="flex items-start">
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  Zero-trust personal agents — provenance, permissions, audit, self-hosted data ownership
                </li>
                <li className="flex items-start">
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  Production AI — evaluation, reliability, failure handling
                </li>
                <li className="flex items-start">
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  Inference optimization & cost efficiency — edge AI, quantization
                </li>
                <li className="flex items-start">
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  Systems programming — Rust, Linux, deployment infrastructure
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-800/50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-3 text-white">Learning Methodology</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start">
                  <i className="ri-book-line w-5 h-5 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  <div>
                    <strong>Theory First:</strong> Deep dive into research papers and foundational concepts
                  </div>
                </div>
                <div className="flex items-start">
                  <i className="ri-tools-line w-5 h-5 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  <div>
                    <strong>Build to Learn:</strong> Implement concepts from scratch to understand internals
                  </div>
                </div>
                <div className="flex items-start">
                  <i className="ri-rocket-line w-5 h-5 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  <div>
                    <strong>Deploy and Iterate:</strong> Test in production environments, measure, improve
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-4 text-center text-orange-400">How I Work</h2>
          <p className="text-lg text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Three layers, one trajectory: understand the model, engineer the system around it, ship it under real constraints.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <div key={index} className="bg-gray-800/50 rounded-2xl p-6 flex flex-col">
                <i className={`${pillar.icon} text-3xl text-orange-400 mb-4`}></i>
                <h3 className="text-xl font-semibold mb-2 text-orange-400">{pillar.name}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{pillar.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {pillar.items.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-12 text-center text-orange-400">The Journey</h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-orange-500/30"></div>
            <div className="space-y-8">
              {journey.map((milestone, index) => (
                <div key={index} className="relative pl-12">
                  <div className="absolute left-2 w-4 h-4 bg-orange-500 rounded-full -translate-x-1/2"></div>
                  <div className="bg-gray-800/50 rounded-2xl p-6">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-2xl font-bold text-orange-400">{milestone.year}</span>
                      <h3 className="text-xl font-semibold text-white">{milestone.title}</h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6 text-orange-400">Let's Build Something</h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Interested in collaboration, have a challenging problem, or just want to discuss the future of tech?
          </p>
          <Link 
            href="/contact" 
            className="btn-glow inline-flex items-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 cursor-pointer whitespace-nowrap"
          >
            <i className="ri-mail-line w-5 h-5 flex items-center justify-center mr-2"></i>
            Get In Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
