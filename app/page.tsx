import type { Metadata } from 'next';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import FeaturedProjects from './components/FeaturedProjects';
import BlogPreview from './components/BlogPreview';
import Contact from './components/Contact';

export const metadata: Metadata = {
  description: "Self-driven developer building AI, edge, and robotics projects. Explore real projects, open repositories, and the journey of learning complex systems independently.",
};

export default function Home() {
  return (
    <div className="min-h-screen text-white">
      <main>
        <Hero />
        <Marquee />
        <FeaturedProjects />
        <BlogPreview />
        <Contact />
      </main>
    </div>
  );
}