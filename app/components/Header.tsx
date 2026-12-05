'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/future-projects', label: 'Future Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/research', label: 'Research' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname() || '/';

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#05060b]/75 backdrop-blur-xl">
      {/* Gradient hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Terminal brand */}
          <Link
            href="/"
            className="group flex items-baseline gap-1 font-maple text-base sm:text-lg font-semibold whitespace-nowrap"
          >
            <span className="text-orange-400">julius</span>
            <span className="text-gray-500">@</span>
            <span className="text-white transition-colors group-hover:text-orange-300">selfdriven</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-orange-400 animate-cursor"
            />
          </Link>

          {/* Desktop nav — indexed, mono */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link group flex items-baseline gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  isActive(link.href) ? 'active text-orange-400' : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="text-[10px] font-bold text-orange-500/60">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* GitHub chip */}
            <a
              href="https://github.com/FrancKINANI"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-maple text-xs font-semibold text-gray-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-400/60 hover:text-orange-400"
            >
              <i className="ri-github-line text-sm"></i>
              github ↗
            </a>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden cursor-pointer p-2 text-gray-300 transition-colors hover:text-orange-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <i className="ri-close-line text-2xl"></i>
              ) : (
                <i className="ri-menu-line text-2xl"></i>
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="mt-4 flex flex-col gap-1 border-t border-white/5 pt-4">
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-baseline gap-3 rounded-md px-3 py-2.5 font-maple text-sm transition-colors cursor-pointer ${
                  isActive(link.href)
                    ? 'bg-orange-500/10 font-semibold text-orange-400'
                    : 'text-gray-300 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <span className="text-[10px] font-bold text-orange-500/60">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com/FrancKINANI"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-3 rounded-md px-3 py-2.5 font-maple text-sm text-gray-300 transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              <i className="ri-github-line"></i>
              github ↗
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}