import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { researchGroups, researchNotes } from '@/lib/research';

export const metadata: Metadata = {
  title: 'Research index',
  description:
    'Lab notes behind the projects and notes: agent workflows, production AI/ML patterns, spec-driven development, AI-systems security and documented dead ends.',
};

function formatDate(value: string): string {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function ResearchPage() {
  return (
    <main id="main" className="page-shell">
      <div className="site-container">
        <header className="case-header" style={{ marginBottom: '2.5rem' }}>
          <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>
            Research index
          </p>
          <h1 className="page-title">Notes first, then the build.</h1>
          <p className="lede" style={{ marginTop: '0.9rem' }}>
            The lab behind the projects and the notes: sources, threat models, test runs, design
            patterns and negative results. Some notes become an article, some become a system, and
            some stay as evidence that an idea did not work.
          </p>
          <div className="hero-links" style={{ marginTop: '1.1rem' }}>
            <Link href="/blog" className="text-link">
              Published notes
              <Icon name="arrow-right" size={14} />
            </Link>
            <Link href="/projects" className="text-link">
              Projects
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>
        </header>

        <div className="space-y-16">
          {researchGroups.map((group) => {
            const notes = researchNotes.filter((note) => note.group === group.id);
            return (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <div className="section-head" style={{ marginBottom: '1.1rem' }}>
                  <div className="section-head-copy">
                    <h2 id={`group-${group.id}`} className="section-title">
                      {group.label}
                    </h2>
                    <p className="muted" style={{ marginTop: '0.35rem', fontSize: '0.92rem' }}>
                      {group.blurb}
                    </p>
                  </div>
                </div>

                <div className="research-list">
                  {notes.map((note) => (
                    <article key={note.id} className="research-card">
                      <div className="research-card-top">
                        <span className="research-kind">{note.kind}</span>
                        <span className="meta">{formatDate(note.date)}</span>
                      </div>
                      <h3 className="research-title">{note.title}</h3>
                      <p className="research-summary">{note.summary}</p>
                      <div className="tag-list">
                        {note.topics.map((topic) => (
                          <span key={topic} className="tag">
                            {topic}
                          </span>
                        ))}
                      </div>
                      <p className="research-source" title={note.source}>
                        {note.source}
                      </p>
                      <div className="research-links">
                        {note.links.map((link) =>
                          link.external ? (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-link"
                            >
                              {link.label}
                              <Icon name="arrow-up-right" size={13} />
                            </a>
                          ) : (
                            <Link key={link.href} href={link.href} className="text-link">
                              {link.label}
                              <Icon name="arrow-right" size={14} />
                            </Link>
                          )
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
