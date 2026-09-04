'use client';

import Reveal from '@/components/ui/Reveal';

export default function Contact() {
  return (
    <section className="relative bg-white/[0.02] border-t border-white/5 py-24 px-6">
      <div className="container mx-auto">
        <Reveal>
          <div className="max-w-4xl mx-auto text-center">
            <p className="mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
              say hi
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">
              Got an idea? <span className="text-gradient">Let's build it.</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              I'm always up for meaningful conversations about AI, edge and robotics — or for
              turning a half-baked idea into something that runs.
            </p>

            <a
              href="https://github.com/FrancKINANI"
              target="_blank"
              rel="noopener noreferrer"
              className="group glow-card panel mb-12 block rounded-2xl p-10"
            >
              <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/15 transition-colors group-hover:bg-orange-500/25">
                <i className="ri-github-line text-3xl text-orange-400"></i>
              </div>
              <h3 className="text-2xl font-bold mb-2">Find me on GitHub</h3>
              <p className="text-gray-400 mb-4">github.com/FrancKINANI</p>
              <span className="inline-flex items-center gap-2 font-semibold text-orange-400 transition-colors group-hover:text-orange-300">
                Open an issue or discussion — I answer
                <i className="ri-arrow-right-line transition-transform duration-300 group-hover:translate-x-1"></i>
              </span>
            </a>

            <div className="panel rounded-2xl p-8 md:p-10 text-left">
              <h3 className="text-2xl font-bold mb-6 text-orange-400 text-center">
                What I'm looking for
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    icon: 'ri-team-line',
                    title: 'Collaboration',
                    text: 'Open-source projects, hackathons, or ventures in AI and robotics',
                  },
                  {
                    icon: 'ri-question-line',
                    title: 'Technical discussions',
                    text: 'Deep dives into algorithms, system design, or new tech',
                  },
                  {
                    icon: 'ri-lightbulb-line',
                    title: 'Knowledge exchange',
                    text: 'Share insights, learn from others, push boundaries together',
                  },
                  {
                    icon: 'ri-briefcase-line',
                    title: 'Opportunities',
                    text: 'Challenging roles in AI, edge computing, or robotics',
                  },
                ].map((item, index) => (
                  <Reveal key={item.title} delay={index * 80}>
                    <div className="flex items-start rounded-xl p-4 transition-colors hover:bg-white/[0.03]">
                      <i className={`${item.icon} mr-4 mt-0.5 text-2xl text-orange-400`}></i>
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
                        <p className="text-gray-400 leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
