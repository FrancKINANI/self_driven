
'use client';

import Link from 'next/link';

const projects = [
  {
    id: 1,
    title: "Neural Trading Bot",
    description: "An AI-powered cryptocurrency trading bot using deep reinforcement learning to analyze market patterns and execute trades with 73% accuracy rate.",
    tech: ["Python", "TensorFlow", "Binance API", "Docker"],
    impact: "Generated 24% ROI over 6 months",
    image: "https://readdy.ai/api/search-image?query=Advanced%20AI%20trading%20bot%20interface%20with%20cryptocurrency%20charts%2C%20neural%20network%20visualizations%2C%20and%20real-time%20market%20data%20displays%20in%20dark%20blue%20theme%20with%20glowing%20orange%20accents%2C%20futuristic%20financial%20dashboard&width=600&height=400&seq=trading-bot&orientation=landscape",
    github: "https://github.com",
    live: "https://trading-bot-demo.com"
  },
  {
    id: 2,
    title: "Autonomous Drone Swarm",
    description: "Multi-agent robotics system where drones collaborate to map unknown environments using distributed SLAM algorithms and edge computing.",
    tech: ["ROS2", "C++", "OpenCV", "Raspberry Pi"],
    impact: "Successfully mapped 500m² warehouse in 12 minutes",
    image: "https://readdy.ai/api/search-image?query=Autonomous%20drone%20swarm%20flying%20in%20formation%20with%20advanced%20sensors%20and%20cameras%2C%20high-tech%20robotics%20laboratory%20environment%20with%20multiple%20drones%2C%20futuristic%20warehouse%20mapping%20system%20with%20orange%20LED%20indicators&width=600&height=400&seq=drone-swarm&orientation=landscape",
    github: "https://github.com",
    live: "https://drone-swarm-simulator.com"
  },
  {
    id: 3,
    title: "DeFi Yield Optimizer",
    description: "Smart contract system that automatically optimizes yield farming strategies across multiple protocols, reducing gas costs by 40% through batched transactions.",
    tech: ["Solidity", "Web3.js", "Hardhat", "React"],
    impact: "Managed $50K TVL with 18% APY",
    image: "https://readdy.ai/api/search-image?query=DeFi%20yield%20farming%20dashboard%20with%20smart%20contracts%20visualization%2C%20blockchain%20nodes%2C%20and%20cryptocurrency%20tokens%20flowing%20through%20decentralized%20networks%2C%20dark%20interface%20with%20orange%20highlights%20and%20geometric%20patterns&width=600&height=400&seq=defi-optimizer&orientation=landscape",
    github: "https://github.com",
    live: "https://defi-optimizer-app.com"
  }
];

export default function FeaturedProjects() {
  return (
    <section className="py-20 px-6 bg-gray-800/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real implementations, not just concepts. Each project tackles complex problems with innovative solutions.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-gray-900/80 rounded-2xl overflow-hidden shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1">
              <div className="h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-white">{project.title}</h3>
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tech.map((tech, index) => (
                      <span key={index} className="px-2 py-1 bg-orange-500/20 text-orange-400 text-sm rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center text-green-400 text-sm">
                    <i className="ri-trophy-line w-4 h-4 flex items-center justify-center mr-2"></i>
                    <span>{project.impact}</span>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <a 
                    href={project.github} 
                    className="flex items-center px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap text-white"
                  >
                    <i className="ri-github-line w-4 h-4 flex items-center justify-center mr-2"></i>
                    Code
                  </a>
                  <a 
                    href={project.live} 
                    className="flex items-center px-4 py-2 bg-orange-500 hover:bg-orange-600 text-black rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-external-link-line w-4 h-4 flex items-center justify-center mr-2"></i>
                    Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            href="/projects" 
            className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-black font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            View All Projects
            <i className="ri-arrow-right-line w-5 h-5 flex items-center justify-center ml-2"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
