import type { Metadata } from 'next';
import Icon from '@/components/ui/Icon';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Reach Julius on GitHub — for engineering roles, open-source collaboration, or technical questions about the projects.',
};

const topics = [
  {
    title: 'Engineering roles & internships',
    description: 'AI systems, machine learning, edge or agent infrastructure — where evaluation matters.',
  },
  {
    title: 'Open-source collaboration',
    description: 'Projects, tooling, or experiments around local AI, agents and computer vision.',
  },
  {
    title: 'Technical questions',
    description: 'About a case study, an evaluation protocol, or a decision in one of the repositories.',
  },
];

export default function ContactPage() {
  return (
    <main id="main" className="page-shell">
      <div className="site-container">
        <header className="case-header">
          <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>
            Contact
          </p>
          <h1 className="page-title">Get in touch.</h1>
          <p className="lede" style={{ marginTop: '0.9rem' }}>
            GitHub is the direct public channel listed here. Open an issue or discussion on a
            repository, or send a message there.
          </p>
        </header>

        <section className="section" aria-labelledby="contact-channel">
          <div className="home-split">
            <div>
              <h2 id="contact-channel" className="subsection-title" style={{ marginBottom: '0.75rem' }}>
                What to reach out about
              </h2>
              <ul className="journey-list">
                {topics.map((topic) => (
                  <li key={topic.title} className="row-item" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="row-main">
                      <h3 className="row-title">{topic.title}</h3>
                      <p className="row-summary">{topic.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-panel">
              <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                Direct channel
              </p>
              <h2 className="subsection-title" style={{ marginBottom: '0.5rem' }}>
                github.com/FrancKINANI
              </h2>
              <p className="feature-context" style={{ marginBottom: '1.1rem' }}>
                Repositories, issues and discussions — the fastest way to reach me.
              </p>
              <a
                href="https://github.com/FrancKINANI"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Icon name="github" size={16} />
                Open GitHub profile
                <Icon name="arrow-up-right" size={14} />
              </a>
              <p className="meta" style={{ marginTop: '1rem' }}>
                No email address or other private channel is listed publicly yet.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
