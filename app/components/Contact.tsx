'use client';

export default function Contact() {
  return (
    <section className="py-20 px-6 bg-gray-800/50">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Let's Connect</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Interested in collaboration, have questions about my projects, or want to discuss the future of tech? 
            I'm always open to meaningful conversations.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <a 
              href="mailto:hello@selfdriven.ai" 
              className="group bg-gray-900/80 p-8 rounded-2xl hover:bg-gray-900 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-orange-500/20 rounded-full mx-auto mb-4 group-hover:bg-orange-500/30 transition-colors">
                <i className="ri-mail-line text-2xl text-orange-400"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-400">hello@selfdriven.ai</p>
            </a>
            
            <a 
              href="https://github.com/selfdriven-ai" 
              className="group bg-gray-900/80 p-8 rounded-2xl hover:bg-gray-900 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-orange-500/20 rounded-full mx-auto mb-4 group-hover:bg-orange-500/30 transition-colors">
                <i className="ri-github-line text-2xl text-orange-400"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">GitHub</h3>
              <p className="text-gray-400">@selfdriven-ai</p>
            </a>
            
            <a 
              href="https://linkedin.com/in/selfdriven-ai" 
              className="group bg-gray-900/80 p-8 rounded-2xl hover:bg-gray-900 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-orange-500/20 rounded-full mx-auto mb-4 group-hover:bg-orange-500/30 transition-colors">
                <i className="ri-linkedin-line text-2xl text-orange-400"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">LinkedIn</h3>
              <p className="text-gray-400">@selfdriven-ai</p>
            </a>
          </div>
          
          <div className="bg-gray-900/80 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4 text-orange-400">What I'm Looking For</h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="flex items-start">
                <i className="ri-team-line w-6 h-6 flex items-center justify-center text-orange-400 mr-3 mt-1"></i>
                <div>
                  <h4 className="font-semibold mb-2">Collaboration Opportunities</h4>
                  <p className="text-gray-400">Open-source projects, hackathons, or innovative ventures in AI/Web3</p>
                </div>
              </div>
              <div className="flex items-start">
                <i className="ri-question-line w-6 h-6 flex items-center justify-center text-orange-400 mr-3 mt-1"></i>
                <div>
                  <h4 className="font-semibold mb-2">Technical Discussions</h4>
                  <p className="text-gray-400">Deep dives into algorithms, system design, or emerging technologies</p>
                </div>
              </div>
              <div className="flex items-start">
                <i className="ri-lightbulb-line w-6 h-6 flex items-center justify-center text-orange-400 mr-3 mt-1"></i>
                <div>
                  <h4 className="font-semibold mb-2">Knowledge Exchange</h4>
                  <p className="text-gray-400">Share insights, learn from others, and push boundaries together</p>
                </div>
              </div>
              <div className="flex items-start">
                <i className="ri-briefcase-line w-6 h-6 flex items-center justify-center text-orange-400 mr-3 mt-1"></i>
                <div>
                  <h4 className="font-semibold mb-2">Remote Opportunities</h4>
                  <p className="text-gray-400">Challenging roles in AI, blockchain, or cutting-edge tech companies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}