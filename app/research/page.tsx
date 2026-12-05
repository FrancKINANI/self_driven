import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { researchGroups, researchNotes } from '@/lib/research';

export const metadata: Metadata = {
  title: 'Research',
  description:
    'The lab notes behind the projects and the blog: agent workflows, production AI/ML patterns, spec-driven development, AI-systems security and documented dead ends.',
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ResearchPage() {
  const total = researchNotes.length;

  return (
    <div className="min-h-screen px-6 pt-28 pb-16">
      <div className="container mx-auto">
        {/* Hero */}
        <div className="mb-16 text-center">
          <p className="fade-in-up mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
            {'//'} research
          </p>
          <h1
            className="fade-in-up mb-6 text-4xl font-extrabold tracking-tight md:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            Notes first,
            <span className="text-gradient block">then the build.</span>
          </h1>
          <p
            className="fade-in-up mx-auto max-w-3xl text-xl text-gray-400"
            style={{ animationDelay: '160ms' }}
          >
            The lab behind the projects and the blog: sources, threat models, test runs, design
            patterns and negative results. Some notes become an article, some become a system,
            and some stay as evidence that an idea did not work.
          </p>
        </div>

        {/* Index strip */}
        <div
          className="fade-in-up mx-auto mb-16 grid max-w-3xl grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-white/[0.02]"
          style={{ animationDelay: '240ms' }}
        >
          {[
            { value: String(total).padStart(2, '0'), label: 'notes indexed' },
            { value: String(researchGroups.length).padStart(2, '0'), label: 'working themes' },
            { value: '01', label: 'rule: cite the source' },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-5 text-center">
              <p className="font-maple text-2xl font-bold text-orange-400">{stat.value}</p>
              <p className="mt-1 font-maple text-[10px] uppercase tracking-widest text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Groups */}
        <div className="space-y-20">
          {researchGroups.map((group, groupIndex) => {
            const notes = researchNotes.filter((note) => note.group === group.id);

            return (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <Reveal>
                  <div className="mb-8 flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="mb-2 font-maple text-[10px] uppercase tracking-widest text-gray-500">
                        {'//'} {String(groupIndex + 1).padStart(2, '0')}
                      </p>
                      <div className="flex items-center gap-3">
                        <i className={`${group.icon} text-2xl text-orange-400`}></i>
                        <h2
                          id={`group-${group.id}`}
                          className="text-2xl font-bold tracking-tight md:text-3xl"
                        >
                          {group.label}
                        </h2>
                      </div>
                    </div>
                    <p className="max-w-xl text-sm text-gray-500">{group.blurb}</p>
                  </div>
                </Reveal>

                <div className="grid gap-6 md:grid-cols-2">
                  {notes.map((note, index) => (
                    <Reveal key={note.id} delay={(index % 2) * 90}>
                      <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/40 hover:bg-white/[0.05]">
                        <div className="mb-4 flex flex-wrap items-center gap-3">
                          <span className="font-maple text-[10px] uppercase tracking-widest text-gray-600">
                            /{String(researchNotes.indexOf(note) + 1).padStart(2, '0')}
                          </span>
                          <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-2.5 py-0.5 font-maple text-[10px] uppercase tracking-widest text-orange-400">
                            {note.kind}
                          </span>
                          <span className="font-maple text-[10px] uppercase tracking-widest text-gray-500">
                            {formatDate(note.date)}
                          </span>
                        </div>

                        <h3 className="mb-3 text-xl font-bold leading-snug text-white transition-colors group-hover:text-orange-300">
                          {note.title}
                        </h3>

                        <p className="mb-5 text-sm leading-relaxed text-gray-400">{note.summary}</p>

                        <div className="mb-5 flex flex-wrap gap-2">
                          {note.topics.map((topic) => (
                            <span
                              key={topic}
                              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-maple text-[10px] text-gray-400"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>

                        <div className="mt-auto border-t border-white/5 pt-4">
                          <p className="mb-3 truncate font-maple text-[10px] text-gray-600" title={note.source}>
                            {note.source}
                          </p>
                          <div className="flex flex-wrap gap-x-5 gap-y-2">
                            {note.links.map((link) =>
                              link.external ? (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 font-maple text-xs font-semibold text-orange-400 transition-colors hover:text-orange-300"
                                >
                                  {link.label}
                                  <i className="ri-arrow-right-up-line"></i>
                                </a>
                              ) : (
                                <Link
                                  key={link.href}
                                  href={link.href}
                                  className="inline-flex items-center gap-1.5 font-maple text-xs font-semibold text-orange-400 transition-colors hover:text-orange-300"
                                >
                                  {link.label}
                                  <i className="ri-arrow-right-line transition-transform duration-300 group-hover:translate-x-0.5"></i>
                                </Link>
                              )
                            )}
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Method */}
        <section className="mt-24">
          <Reveal>
            <div className="mb-8 text-center">
              <p className="mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
                how these notes work
              </p>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Read it, build it, then find out
                <span className="text-gradient block">where the idea breaks.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: 'ri-book-open-line',
                title: 'Collect with sources',
                body: 'Primary reports, papers and documentation, each kept with its date and its bias. A note without provenance is a rumour.',
              },
              {
                icon: 'ri-tools-line',
                title: 'Test the principle',
                body: 'The notes become a spec, a pipeline or a short experiment. The lab run is where a confident claim meets a real test suite.',
              },
              {
                icon: 'ri-article-line',
                title: 'Publish the evidence',
                body: 'A write-up, a project case study, or a documented dead end. Negative results are kept: they are the cheapest form of experience.',
              },
            ].map((step, index) => (
              <Reveal key={step.title} delay={index * 90}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <i className={`${step.icon} mb-4 block text-2xl text-orange-400`}></i>
                  <h3 className="mb-2 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-400">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="mt-20 text-center">
          <p className="mx-auto mb-6 max-w-2xl text-gray-400">
            The published syntheses live on the blog, and the systems that came out of these notes
            are in the projects.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/blog"
              className="btn-glow inline-flex items-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600"
            >
              Read the blog
              <i className="ri-arrow-right-line"></i>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3.5 font-semibold text-gray-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-400/50 hover:text-white"
            >
              See the projects
              <i className="ri-arrow-right-up-line"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
