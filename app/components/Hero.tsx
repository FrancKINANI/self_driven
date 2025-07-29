'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="pt-24 pb-16 px-6 min-h-screen flex items-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Futuristic%20digital%20laboratory%20with%20holographic%20displays%2C%20neural%20networks%2C%20and%20AI%20circuits%20in%20dark%20cyberpunk%20atmosphere%2C%20high-tech%20workspace%20with%20glowing%20orange%20accents%2C%20minimalist%20modern%20design%20with%20floating%20data%20streams%20and%20geometric%20patterns%2C%20mysterious%20tech%20environment%20perfect%20for%20anonymous%20developer&width=1920&height=1080&seq=hero-bg&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            The Discreet Lab of an
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600"> Ambitious </span>
            Tech Autodidact
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
            Exploring the frontiers of AI, robotics, and crypto through hands-on projects and deep learning. 
            No fluff, just real innovation from a self-driven mind.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link 
              href="/projects" 
              className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-black font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-code-box-line w-5 h-5 flex items-center justify-center mr-2"></i>
              View Projects
            </Link>
            <Link 
              href="/blog" 
              className="inline-flex items-center px-8 py-4 border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-black font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-article-line w-5 h-5 flex items-center justify-center mr-2"></i>
              Read Blog
            </Link>
          </div>
          
          <div className="flex flex-wrap gap-6 text-gray-400">
            <div className="flex items-center">
              <i className="ri-brain-line w-5 h-5 flex items-center justify-center mr-2 text-orange-400"></i>
              <span>AI & Machine Learning</span>
            </div>
            <div className="flex items-center">
              <i className="ri-robot-line w-5 h-5 flex items-center justify-center mr-2 text-orange-400"></i>
              <span>Robotics</span>
            </div>
            <div className="flex items-center">
              <i className="ri-currency-line w-5 h-5 flex items-center justify-center mr-2 text-orange-400"></i>
              <span>Crypto & Web3</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}