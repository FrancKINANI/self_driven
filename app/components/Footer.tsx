import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { assetSrc } from '@/lib/base-path';

const links = [
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Notes' },
  { href: '/research', label: 'Research index' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-top">
          <div>
            <Link href="/" className="brand" aria-label="Julius SelfDriven — home">
              <span>Julius</span>
              <span className="brand-sep" aria-hidden="true">
                ·
              </span>
              <span className="brand-muted">SelfDriven</span>
            </Link>
            <p className="muted" style={{ marginTop: '0.5rem', maxWidth: '34rem', fontSize: '0.88rem' }}>
              Building and evaluating AI systems under constraints. Case studies, notes and honest
              limits — the code lives on GitHub.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <a href={assetSrc('/rss.xml')} target="_blank" rel="noopener noreferrer">
              RSS
            </a>
            <a
              href="https://github.com/FrancKINANI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <Icon name="github" size={14} />
              GitHub
            </a>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Julius · SelfDriven</p>
          <p>Static site exported with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
