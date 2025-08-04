'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import SearchBar from '@/components/ui/SearchBar';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-orange-400 font-pacifico">
            SelfDriven.ai
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer">
              Home
            </Link>
            <Link href="/projects" className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer">
              Projects
            </Link>
            <Link href="/blog" className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer">
              Blog
            </Link>
            <Link href="/about" className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer">
              About
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer">
              Contact
            </Link>
          </div>

          {/* Search, Theme Toggle, and Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Desktop Search */}
            <div className="hidden md:block">
              <SearchBar
                className="w-64"
                onResultClick={() => setIsSearchOpen(false)}
              />
            </div>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Mobile Search Toggle */}
            <button
              className="md:hidden p-2 text-gray-300 hover:text-orange-400 transition-colors"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 text-gray-300 hover:text-orange-400 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-800">
            <div className="pt-4">
              <SearchBar
                onResultClick={() => {
                  setIsSearchOpen(false);
                  setIsMenuOpen(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4 pt-4">
              <Link
                href="/"
                className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/projects"
                className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Projects
              </Link>
              <Link
                href="/blog"
                className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
              <Link
                href="/about"
                className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}