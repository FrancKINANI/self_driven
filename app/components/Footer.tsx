'use client';

import Link from 'next/link';

const links = [
  { href: '/projects', label: 'Projects' },
  { href: '/future-projects', label: 'Future Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/research', label: 'Research' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-white/[0.02] px-6 py-8">
      {/* Gradient hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

      <div className="container mx-auto">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Terminal brand */}
          <Link
            href="/"
            className="group flex w-fit items-baseline gap-1 font-maple text-sm font-semibold whitespace-nowrap"
          >
            <span className="text-orange-400">julius</span>
            <span className="text-gray-500">@</span>
            <span className="text-white transition-colors group-hover:text-orange-300">selfdriven</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-orange-400 animate-cursor"
            />
          </Link>

          {/* Inline nav */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-maple text-xs font-semibold uppercase tracking-[0.16em] text-gray-400 transition-colors hover:text-orange-300 cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* GitHub */}
          <a
            href="https://github.com/FrancKINANI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-maple text-xs font-semibold text-gray-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-400/60 hover:text-orange-400"
          >
            <i className="ri-github-line text-sm"></i>
            github ↗
          </a>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col gap-2 border-t border-white/5 pt-4 font-maple text-[11px] text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} julius@selfdriven — built in public</p>
          <p className="flex items-center gap-1.5">
            <i className="ri-heart-3-fill animate-pulse text-rose-500"></i>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
            always building something
          </p>
        </div>
      </div>
    </footer>
  );
}