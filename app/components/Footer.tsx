'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <h3 className="text-2xl font-bold text-orange-400 mb-4 font-pacifico">SelfDriven.ai</h3>
            <p className="text-gray-400 mb-6 max-w-md">
              The discreet personal lab of an ambitious tech autodidact. 
              Exploring AI, robotics, and crypto through hands-on innovation.
            </p>
            <div className="flex gap-4">
              <a href="mailto:hello@selfdriven.ai" className="w-10 h-10 flex items-center justify-center bg-gray-800 hover:bg-orange-500 rounded-full transition-colors cursor-pointer">
                <i className="ri-mail-line text-lg"></i>
              </a>
              <a href="https://github.com/selfdriven-ai" className="w-10 h-10 flex items-center justify-center bg-gray-800 hover:bg-orange-500 rounded-full transition-colors cursor-pointer">
                <i className="ri-github-line text-lg"></i>
              </a>
              <a href="https://linkedin.com/in/selfdriven-ai" className="w-10 h-10 flex items-center justify-center bg-gray-800 hover:bg-orange-500 rounded-full transition-colors cursor-pointer">
                <i className="ri-linkedin-line text-lg"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-2">
              <li><a href="/projects" className="text-gray-400 hover:text-orange-400 transition-colors cursor-pointer">Projects</a></li>
              <li><a href="/blog" className="text-gray-400 hover:text-orange-400 transition-colors cursor-pointer">Blog</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-orange-400 transition-colors cursor-pointer">About</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-orange-400 transition-colors cursor-pointer">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Focus Areas</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-400">AI & Machine Learning</span></li>
              <li><span className="text-gray-400">Robotics & Automation</span></li>
              <li><span className="text-gray-400">Blockchain & Web3</span></li>
              <li><span className="text-gray-400">System Architecture</span></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 SelfDriven.ai. Built with passion for technology and innovation.</p>
        </div>
      </div>
    </footer>
  );
}