
'use client';

import Link from 'next/link';

const skills = [
  { category: "AI & Machine Learning", items: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "Transformers"] },
  { category: "Robotics", items: ["ROS2", "C++", "Raspberry Pi", "Arduino", "Computer Vision", "SLAM"] },
  { category: "Blockchain", items: ["Solidity", "Web3.js", "Hardhat", "IPFS", "DeFi Protocols", "Smart Contracts"] },
  { category: "Web Development", items: ["React", "Next.js", "TypeScript", "Node.js", "FastAPI", "PostgreSQL"] },
  { category: "DevOps", items: ["Docker", "AWS", "CI/CD", "Linux", "Git", "Monitoring"] }
];

const journey = [
  {
    year: "2019",
    title: "The Beginning",
    description: "Started with basic Python scripting while working a completely unrelated job. Spent evenings learning algorithms and data structures."
  },
  {
    year: "2020",
    title: "First AI Project",
    description: "Built my first neural network for image classification. Failed spectacularly, but learned the fundamentals of deep learning."
  },
  {
    year: "2021",
    title: "Robotics Discovery",
    description: "Discovered ROS and built my first autonomous robot. Combined AI with physical systems for the first time."
  },
  {
    year: "2022",
    title: "Crypto Deep Dive",
    description: "Entered the Web3 space, learned Solidity, and built several DeFi projects. Lost money, gained knowledge."
  },
  {
    year: "2023",
    title: "Production Systems",
    description: "Deployed first production AI system. Learned the difference between lab experiments and real-world applications."
  },
  {
    year: "2024",
    title: "Current Focus",
    description: "Combining all three domains: AI-powered autonomous systems with blockchain integration. The future is interdisciplinary."
  }
];

export default function AboutPage() {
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
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">About the Lab</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            The story behind SelfDriven.ai and the philosophy of learning through building.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-orange-400">The Philosophy</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                In a world of endless tutorials and bootcamps, I chose a different path: learning by building. 
                No formal computer science degree, no tech company background—just curiosity and the willingness 
                to fail fast and iterate.
              </p>
              <p>
                This lab represents five years of self-directed learning across AI, robotics, and blockchain. 
                Every project here started as a question: "What if I could build...?" followed by months of 
                research, coding, debugging, and refining.
              </p>
              <p>
                The anonymous approach isn't about hiding—it's about focusing. When your work speaks louder 
                than your personal brand, you're free to take risks, experiment, and push boundaries without 
                the pressure of maintaining an image.
              </p>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold mb-6 text-orange-400">Current Focus</h2>
            <div className="bg-gray-800/50 rounded-2xl p-6 mb-6">
              <h3 className="text-xl font-semibold mb-3 text-white">Research Areas</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400"></i>
                  Multi-agent AI systems for autonomous robotics
                </li>
                <li className="flex items-center">
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400"></i>
                  Decentralized AI model training and inference
                </li>
                <li className="flex items-center">
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400"></i>
                  Edge computing for real-time AI applications
                </li>
                <li className="flex items-center">
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400"></i>
                  Blockchain-based reputation systems for autonomous agents
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-800/50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-3 text-white">Learning Methodology</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start">
                  <i className="ri-book-line w-5 h-5 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  <div>
                    <strong>Theory First:</strong> Deep dive into research papers and foundational concepts
                  </div>
                </div>
                <div className="flex items-start">
                  <i className="ri-tools-line w-5 h-5 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  <div>
                    <strong>Build to Learn:</strong> Implement concepts from scratch to understand internals
                  </div>
                </div>
                <div className="flex items-start">
                  <i className="ri-rocket-line w-5 h-5 flex items-center justify-center mr-3 text-orange-400 mt-0.5"></i>
                  <div>
                    <strong>Deploy and Iterate:</strong> Test in production environments, measure, improve
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-12 text-center text-orange-400">Technical Arsenal</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skillGroup, index) => (
              <div key={index} className="bg-gray-800/50 rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-4 text-orange-400">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-12 text-center text-orange-400">The Journey</h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-orange-500/30"></div>
            <div className="space-y-8">
              {journey.map((milestone, index) => (
                <div key={index} className="relative pl-12">
                  <div className="absolute left-2 w-4 h-4 bg-orange-500 rounded-full -translate-x-1/2"></div>
                  <div className="bg-gray-800/50 rounded-2xl p-6">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-2xl font-bold text-orange-400">{milestone.year}</span>
                      <h3 className="text-xl font-semibold text-white">{milestone.title}</h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6 text-orange-400">Let's Build Something</h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Interested in collaboration, have a challenging problem, or just want to discuss the future of tech?
          </p>
          <Link 
            href="/contact" 
            className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-black font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-mail-line w-5 h-5 flex items-center justify-center mr-2"></i>
            Get In Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
