'use client';

import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import BlogPreview from './components/BlogPreview';
import Contact from './components/Contact';
import Header from './components/Header';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main>
        <Hero />
        <FeaturedProjects />
        <BlogPreview />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}