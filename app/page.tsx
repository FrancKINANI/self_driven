import type { Metadata } from 'next';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import FeaturedProjects from './components/FeaturedProjects';
import BlogPreview from './components/BlogPreview';
import Contact from './components/Contact';

export const metadata: Metadata = {
  description: "Building intelligent systems from models to production. Engineering evidence across local AI, edge computer vision, agent systems, and reproducible agent tooling — real projects, real commit history.",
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