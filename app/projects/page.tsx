
'use client';

import Link from 'next/link';

const projects = [
  {
    id: 1,
    title: "Neural Trading Bot",
    description: "An AI-powered cryptocurrency trading bot using deep reinforcement learning to analyze market patterns and execute trades with 73% accuracy rate.",
    tech: ["Python", "TensorFlow", "Binance API", "Docker"],
    impact: "Generated 24% ROI over 6 months",
    image: "https://readdy.ai/api/search-image?query=Advanced%20AI%20trading%20bot%20interface%20with%20cryptocurrency%20charts%2C%20neural%20network%20visualizations%2C%20and%20real-time%20market%20data%20displays%20in%20dark%20blue%20theme%20with%20glowing%20orange%20accents%2C%20futuristic%20financial%20dashboard&width=600&height=400&seq=trading-bot-full&orientation=landscape",
    github: "https://github.com",
    live: "https://trading-bot-demo.com",
    featured: true
  },
  {
    id: 2,
    title: "Autonomous Drone Swarm",
    description: "Multi-agent robotics system where drones collaborate to map unknown environments using distributed SLAM algorithms and edge computing.",
    tech: ["ROS2", "C++", "OpenCV", "Raspberry Pi"],
    impact: "Successfully mapped 500m² warehouse in 12 minutes",
    image: "https://readdy.ai/api/search-image?query=Autonomous%20drone%20swarm%20flying%20in%20formation%20with%20advanced%20sensors%20and%20cameras%2C%20high-tech%20robotics%20laboratory%20environment%20with%20multiple%20drones%2C%20futuristic%20warehouse%20mapping%20system%20with%20orange%20LED%20indicators&width=600&height=400&seq=drone-swarm-full&orientation=landscape",
    github: "https://github.com",
    live: "https://drone-swarm-simulator.com",
    featured: true
  },
  {
    id: 3,
    title: "DeFi Yield Optimizer",
    description: "Smart contract system that automatically optimizes yield farming strategies across multiple protocols, reducing gas costs by 40% through batched transactions.",
    tech: ["Solidity", "Web3.js", "Hardhat", "React"],
    impact: "Managed $50K TVL with 18% APY",
    image: "https://readdy.ai/api/search-image?query=DeFi%20yield%20farming%20dashboard%20with%20smart%20contracts%20visualization%2C%20blockchain%20nodes%2C%20and%20cryptocurrency%20tokens%20flowing%20through%20decentralized%20networks%2C%20dark%20interface%20with%20orange%20highlights%20and%20geometric%20patterns&width=600&height=400&seq=defi-optimizer-full&orientation=landscape",
    github: "https://github.com",
    live: "https://defi-optimizer-app.com",
    featured: true
  },
  {
    id: 4,
    title: "Computer Vision Surveillance",
    description: "Real-time object detection and tracking system using YOLO v8 for security applications, capable of identifying and tracking multiple objects simultaneously.",
    tech: ["Python", "OpenCV", "YOLO", "FastAPI"],
    impact: "99.2% accuracy in object detection",
    image: "https://readdy.ai/api/search-image?query=Computer%20vision%20surveillance%20system%20with%20multiple%20camera%20feeds%2C%20object%20detection%20bounding%20boxes%2C%20real-time%20tracking%20interface%2C%20security%20monitoring%20dashboard%20with%20AI%20analysis%20in%20dark%20theme%20with%20orange%20accents&width=600&height=400&seq=surveillance-system&orientation=landscape",
    github: "https://github.com",
    live: "https://cv-surveillance-demo.com",
    featured: false
  },
  {
    id: 5,
    title: "Blockchain Voting System",
    description: "Decentralized voting platform built on Ethereum ensuring transparency and immutability of election results with zero-knowledge proof verification.",
    tech: ["Solidity", "React", "IPFS", "Metamask"],
    impact: "Tested with 1000+ concurrent voters",
    image: "https://readdy.ai/api/search-image?query=Blockchain%20voting%20system%20interface%20with%20digital%20ballots%2C%20encrypted%20votes%2C%20smart%20contract%20verification%2C%20democratic%20technology%20platform%20with%20secure%20voting%20mechanisms%20in%20cyberpunk%20style&width=600&height=400&seq=voting-blockchain&orientation=landscape",
    github: "https://github.com",
    live: "https://blockchain-vote-demo.com",
    featured: false
  },
  {
    id: 6,
    title: "AI Content Generator",
    description: "Large language model fine-tuned for technical writing, capable of generating documentation, code comments, and technical articles with high accuracy.",
    tech: ["Python", "Transformers", "PyTorch", "FastAPI"],
    impact: "Reduced documentation time by 60%",
    image: "https://readdy.ai/api/search-image?query=AI%20content%20generation%20interface%20with%20natural%20language%20processing%2C%20text%20generation%20models%2C%20technical%20writing%20assistance%2C%20machine%20learning%20dashboard%20with%20orange%20highlights%20and%20neural%20network%20visualizations&width=600&height=400&seq=ai-content-gen&orientation=landscape",
    github: "https://github.com",
    live: "https://ai-content-writer.com",
    featured: false
  }
];

export default function ProjectsPage() {
  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
      <div className="container mx-auto">
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center text-orange-400 hover:text-orange-300 transition-colors cursor-pointer mb-6"
          >
            <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center mr-2"></i>
            Retour à l'accueil
          </Link>
        </div>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Project Gallery</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A collection of real-world implementations spanning AI, robotics, and blockchain. 
            Each project represents months of research, development, and iteration.
          </p>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-orange-400">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <div key={project.id} className="bg-gray-800/80 rounded-2xl overflow-hidden shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1">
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
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-8 text-orange-400">Other Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project) => (
              <div key={project.id} className="bg-gray-800/80 rounded-2xl overflow-hidden shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1">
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
        </div>
      </div>
    </div>
  );
}
