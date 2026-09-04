import Link from 'next/link';
import { getAllBlogPosts } from '@/lib/content-loader';
import ContentCard from '@/components/ui/ContentCard';
import Reveal from '@/components/ui/Reveal';

export default async function BlogPreview() {
  const articles = await getAllBlogPosts();
  const latest = articles.slice(0, 3);

  return (
    <section className="relative py-24 px-6">
      <div className="container mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <p className="mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
              field notes
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Stories from
              <span className="text-gradient block">the build.</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mt-6">
              Written after the fact, from the commit history — the failures included.
            </p>
          </div>
        </Reveal>

        {latest.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latest.map((article, index) => (
              <Reveal key={article.id} delay={index * 100}>
                <ContentCard content={article} type="blog" />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No articles published yet.</p>
          </div>
        )}

        <Reveal delay={120}>
          <div className="text-center mt-14">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-orange-400/60 hover:bg-white/[0.06] hover:-translate-y-0.5"
            >
              Read all field notes
              <i className="ri-arrow-right-line transition-transform duration-300 group-hover:translate-x-1"></i>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
