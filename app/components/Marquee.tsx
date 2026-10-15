const topics = [
  "Local AI & LLMs",
  "RAG Systems",
  "Computer Vision",
  "SAR & Satellite Imagery",
  "Edge Deployment",
  "Robotics & Simulation",
  "ROS · Gazebo",
  "Rust CLIs",
  "Multi-Agent Systems",
  "Zero-Trust Agents",
  "Self-Hosted & Local-First",
  "Provenance & Audit",
  "Solana · Anchor",
  "MLOps",
  "Open Source",
  "Building in Public",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {topics.map((topic) => (
        <span
          key={topic}
          className="flex items-center text-sm md:text-base font-medium tracking-wide text-gray-400"
        >
          <span className="px-8 whitespace-nowrap transition-colors hover:text-orange-300">
            {topic}
          </span>
          <span className="text-orange-500/70">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-5 marquee-paused">
      {/* Edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#05060b] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#05060b] to-transparent z-10" />

      <div className="flex w-max animate-marquee">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
