import Link from 'next/link';
import Icon from '@/components/ui/Icon';

export default function NotFound() {
  return (
    <main id="main" className="page-shell">
      <div className="site-container">
        <div className="not-found">
          <p className="eyebrow">404 — page not found</p>
          <h1 className="page-title">This page does not exist.</h1>
          <p className="lede">
            The address may have changed, or the page was never here. The projects and notes are
            still one click away.
          </p>
          <div className="hero-links">
            <Link href="/" className="btn btn-primary">
              <Icon name="arrow-left" size={15} />
              Back to home
            </Link>
            <Link href="/projects" className="btn btn-secondary">
              Projects
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
