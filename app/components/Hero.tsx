import Link from 'next/link';
import Icon from '@/components/ui/Icon';

export default function Hero() {
  return (
    <section className="hero">
      <div className="site-container">
        <div className="hero-inner" style={{ marginInline: 'auto', textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: '1.1rem' }}>
            AI systems engineering · evaluation
          </p>
          <h1 className="display">
            I build and evaluate AI systems under constraints.
          </h1>
          <p className="lede" style={{ margin: '1.4rem auto 0' }}>
            I&apos;m Julius, an engineering student specializing in machine learning and AI systems.
            I build the software around the model — retrieval, provenance, edge vision, agent
            infrastructure — then measure where it holds and where it breaks.
          </p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <Link href="/projects" className="btn btn-primary">
              Read the case studies
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href="/blog" className="btn btn-secondary">
              Notes from the build
            </Link>
            <a
              href="https://github.com/FrancKINANI"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
              aria-label="Julius on GitHub — FrancKINANI"
            >
              <Icon name="github" size={15} />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
