'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Icon from '@/components/ui/Icon';
import ThemeToggle from '@/components/ui/ThemeToggle';

const links = [
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Notes' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname() || '/';

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header">
      <div className="site-container">
        <nav className="header-inner" aria-label="Primary">
          <Link href="/" className="brand" aria-label="Julius SelfDriven — home">
            <span>Julius</span>
            <span className="brand-sep" aria-hidden="true">
              ·
            </span>
            <span className="brand-muted">SelfDriven</span>
          </Link>

          <div className="primary-nav">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={isActive(link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="header-actions">
            <ThemeToggle />
            <a
              href="https://github.com/FrancKINANI"
              target="_blank"
              rel="noopener noreferrer"
              className="header-github"
              aria-label="GitHub profile — FrancKINANI"
            >
              <Icon name="github" size={16} />
              GitHub
            </a>
            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
            >
              <Icon name={isMenuOpen ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </nav>

        {isMenuOpen && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={isActive(link.href) ? 'page' : undefined}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com/FrancKINANI"
              target="_blank"
              rel="noopener noreferrer"
              className="header-github"
              onClick={() => setIsMenuOpen(false)}
            >
              <Icon name="github" size={16} />
              GitHub — FrancKINANI
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
