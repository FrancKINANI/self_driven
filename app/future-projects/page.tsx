import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { assetSrc } from '@/lib/base-path';

export const metadata: Metadata = {
  title: 'Roadmap',
  description: 'The roadmap now lives on the Projects page, under Planned — ideas that are not built yet.',
  robots: { index: false, follow: true },
};

// The roadmap was folded into /projects/#roadmap. This route stays as a
// static landing page so old links do not 404 in the static export.
export default function FutureProjectsPage() {
  return (
    <main id="main" className="page-shell">
      <div className="site-container">
        <div className="not-found">
          <p className="eyebrow">Moved</p>
          <h1 className="page-title">The roadmap now lives with the projects.</h1>
          <p className="lede">
            Planned ideas are kept separate from built work on the Projects page, under Roadmap.
          </p>
          <p className="meta">If you are not redirected, use the link below.</p>
          <noscript>
            <meta httpEquiv="refresh" content={`0; url=${assetSrc('/projects/#roadmap')}`} />
          </noscript>
          <div className="hero-links">
            <Link href="/projects/#roadmap" className="btn btn-primary">
              Open the roadmap
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href="/projects" className="btn btn-secondary">
              All projects
            </Link>
          </div>
          <script
            dangerouslySetInnerHTML={{
              __html: `window.location.replace(${JSON.stringify(`${assetSrc('/projects/')}#roadmap`).replace(/</g, '\\u003c')});`,
            }}
          />
        </div>
      </div>
    </main>
  );
}
