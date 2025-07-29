'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-orange-400 font-pacifico">
            SelfDriven.ai
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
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

          <button
            className="md:hidden w-6 h-6 flex items-center justify-center cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className="ri-menu-line text-xl"></i>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4 pt-4">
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
          </div>
        )}
      </nav>
    </header>
  );
}