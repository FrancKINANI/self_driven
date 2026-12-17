import Link from 'next/link';
import Icon from '@/components/ui/Icon';

export default function Contact() {
  return (
    <section className="section">
      <div className="site-container">
        <div className="home-split">
          <div>
            <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
              About
            </p>
            <h2 className="section-title" style={{ marginBottom: '0.9rem' }}>
              Student first, systems-minded by practice.
            </h2>
            <p className="body-copy" style={{ marginBottom: '0.85rem' }}>
              I learn by building: take a constrained problem, build the system around the model,
              measure what holds, and write down what does not. Recent work spans local RAG with
              evaluation, a sourced art-context engine, satellite SAR vessel detection on CPUs, and
              agent infrastructure.
            </p>
            <p className="body-copy" style={{ marginBottom: '1.1rem' }}>
              Robotics, education, data engineering and security projects are supporting work — not
              side-by-side claims of specialization.
            </p>
            <div className="hero-links">
              <Link href="/about" className="text-link">
                More about how I work
                <Icon name="arrow-right" size={14} />
              </Link>
              <Link href="/contact" className="text-link">
                Contact
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>

          <div className="contact-panel">
            <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
              Contact
            </p>
            <h2 className="subsection-title" style={{ marginBottom: '0.5rem' }}>
              The direct channel is GitHub.
            </h2>
            <p className="feature-context" style={{ marginBottom: '1rem' }}>
              Open an issue or discussion on a repository, or send a message on GitHub. That is the
              public channel currently listed here.
            </p>
            <a
              href="https://github.com/FrancKINANI"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Icon name="github" size={16} />
              github.com/FrancKINANI
              <Icon name="arrow-up-right" size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
