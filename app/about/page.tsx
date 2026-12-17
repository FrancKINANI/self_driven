import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';

export const metadata: Metadata = {
  title: 'About',
  description:
    "Julius is a machine learning and AI engineering student who learns by building systems around models — then measuring what holds, what fails, and what the evidence actually supports.",
};

const pillars = [
  {
    name: 'Models',
    description:
      'Understanding and evaluating the model itself — how it learns, where it fails, and whether it is actually better than the alternative.',
    items: ['Machine Learning', 'Deep Learning', 'Local LLMs', 'RAG', 'Computer Vision', 'Evaluation', 'PyTorch', 'MLflow'],
  },
  {
    name: 'Systems',
    description:
      'The engineering around the model — agents, orchestration, trust boundaries, and the deterministic software that keeps non-deterministic parts safe.',
    items: ['Agent systems', 'Orchestration', 'Rust', 'TypeScript', 'FastAPI', 'Docker', 'PostgreSQL', 'Linux'],
  },
  {
    name: 'Deployment',
    description:
      'Getting models onto constrained hardware — quantization, latency, failure handling, and shipping what actually runs.',
    items: ['Edge AI', 'ONNX', 'Quantization', 'CI/CD', 'Reproducible builds', 'Remote sensing'],
  },
];

const journey = [
  {
    year: '2023',
    title: 'The beginning',
    description:
      'Started building on GitHub — first programs in C, then Java, learning by taking things apart.',
  },
  {
    year: '2024',
    title: 'Robotics',
    description:
      'Built Mome, a mobile robot simulation with ROS1 Noetic, Gazebo and RViz — a first deep dive into mapping, localization and autonomous navigation.',
  },
  {
    year: '2025',
    title: 'Software at scale',
    description:
      'Built Android and Flutter apps and full SaaS platforms, learning production patterns along the way.',
  },
  {
    year: '2026',
    title: 'AI systems, edge & local',
    description:
      'LocalNotebook (local RAG with evaluation), vessel detection from Sentinel-1 SAR imagery on constrained CPUs, Subtext (sourced art-context engine), and agent tooling such as agentpacknest.',
  },
  {
    year: 'Now',
    title: 'Owning the stack',
    description:
      'Building the layer underneath agents instead of around them: a governed personal-agent architecture and a sourced, auditable market pipeline. Studying open-source projects like Odysseus and crediting what I take from them.',
  },
];

const selectedProjects = [
  {
    href: '/projects/notebooklm-local',
    title: 'LocalNotebook — local RAG with evaluation',
    note: 'Completed · private documents, hybrid retrieval, evaluation tracked with MLflow and DVC.',
  },
  {
    href: '/projects/art-context-engine',
    title: 'Subtext — sourced art-context engine',
    note: 'Prototype · grounded claims, visible conflicts, rights rules; evaluated on a small golden set.',
  },
  {
    href: '/projects/maritime-edge-ai-intel-platform',
    title: 'Maritime edge AI — vessel detection on SAR',
    note: 'Building · Sentinel-1 imagery, quantized YOLOv8 inference on CPU, interactive architecture diagram.',
  },
];

export default function AboutPage() {
  return (
    <main id="main" className="page-shell">
      <div className="site-container">
        <header className="case-header">
          <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>
            About
          </p>
          <h1 className="page-title">Self-driven, systems-minded.</h1>
          <p className="lede" style={{ marginTop: '0.9rem' }}>
            I&apos;m Julius, an engineering student specializing in machine learning and AI systems.
            I learn by building: pick a constrained problem, build the system around the model,
            measure what holds, and write down what does not. &ldquo;Self-driven&rdquo; is the part
            of that loop that depends on me. I publish my work on GitHub as FrancKINANI.
          </p>
        </header>

        <section className="section" aria-labelledby="focus-title">
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="focus-title" className="section-title">
                What I focus on
              </h2>
              <p className="muted" style={{ marginTop: '0.4rem', fontSize: '0.92rem', maxWidth: '62ch' }}>
                Three layers, one trajectory: understand the model, engineer the system around it,
                ship it under real constraints. Robotics, education, data and security remain
                related work — not equal claims of specialization.
              </p>
            </div>
          </div>

          <div className="pillar-grid">
            {pillars.map((pillar) => (
              <div key={pillar.name} className="pillar">
                <h3 className="pillar-name">{pillar.name}</h3>
                <p className="pillar-copy">{pillar.description}</p>
                <p className="pillar-list">{pillar.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="journey-title">
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="journey-title" className="section-title">
                The path so far
              </h2>
            </div>
          </div>
          <ol className="journey-list">
            {journey.map((milestone) => (
              <li key={milestone.year} className="journey-item">
                <span className="journey-year">{milestone.year}</span>
                <div>
                  <h3 className="journey-title">{milestone.title}</h3>
                  <p className="journey-copy">{milestone.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section" aria-labelledby="selected-title">
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="selected-title" className="section-title">
                Selected projects
              </h2>
              <p className="muted" style={{ marginTop: '0.4rem', fontSize: '0.92rem' }}>
                The three projects that best represent the work right now.
              </p>
            </div>
            <Link href="/projects" className="text-link">
              All projects &amp; roadmap
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>

          <ul className="row-list">
            {selectedProjects.map((project) => (
              <li key={project.href} className="row-item">
                <div className="row-main">
                  <h3 className="row-title">
                    <Link href={project.href}>{project.title}</Link>
                  </h3>
                  <p className="row-summary">{project.note}</p>
                </div>
                <div className="row-aside">
                  <Link href={project.href} className="text-link">
                    Case study
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="callout">
          <div>
            <p className="callout-title">Open to engineering roles, collaboration and technical questions.</p>
            <p className="muted" style={{ fontSize: '0.9rem', marginTop: '0.2rem' }}>
              The code and the direct contact channel are on GitHub.
            </p>
          </div>
          <div className="hero-links">
            <Link href="/contact" className="callout-link">
              Contact →
            </Link>
            <a
              href="https://github.com/FrancKINANI"
              target="_blank"
              rel="noopener noreferrer"
              className="callout-link"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
