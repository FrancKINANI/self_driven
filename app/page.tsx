import type { Metadata } from 'next';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import BlogPreview from './components/BlogPreview';
import Contact from './components/Contact';

export const metadata: Metadata = {
  description:
    "Julius is a machine learning and AI engineering student building and evaluating systems around models — local RAG, sourced knowledge engines, edge computer vision, and agent infrastructure.",
};

export default function Home() {
  return (
    <main id="main" className="page-shell">
      <Hero />
      <FeaturedProjects />
      <BlogPreview />
      <Contact />
    </main>
  );
}
