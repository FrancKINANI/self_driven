'use client';

const collaborationTypes = [
	{
		title: 'Technical Collaboration',
		description: 'Joint research projects, open-source contributions, or technical consultation',
		icon: 'ri-team-line',
	},
	{
		title: 'Mentorship & Learning',
		description: 'Sharing knowledge with fellow self-taught builders, discussing learning strategies',
		icon: 'ri-graduation-cap-line',
	},
	{
		title: 'Project Opportunities',
		description: 'Freelance development, technical advisory, or innovative project partnerships',
		icon: 'ri-briefcase-line',
	},
	{
		title: 'Research Discussion',
		description: 'Academic discussions about AI, edge computing, or robotics technologies',
		icon: 'ri-search-line',
	},
];

export default function ContactPage() {
	return (
		<div className="min-h-screen px-6 pt-28 pb-16">
			<div className="container mx-auto">
				<div className="text-center mb-16">
					<p className="fade-in-up mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
						say hi
					</p>
					<h1 className="fade-in-up text-4xl md:text-6xl font-extrabold tracking-tight mb-6" style={{ animationDelay: '80ms' }}>
						Let's connect
						<span className="text-gradient block">and build something.</span>
					</h1>
					<p className="fade-in-up text-xl text-gray-400 max-w-3xl mx-auto" style={{ animationDelay: '160ms' }}>
						Always open to discussing innovative projects, sharing knowledge,
						or collaborating on the next breakthrough in AI, edge computing, or robotics.
					</p>
				</div>

				<div className="grid lg:grid-cols-2 gap-16">
					<div>
						<h2 className="text-3xl font-bold mb-8 text-orange-400">Collaboration Areas</h2>
						<div className="space-y-6 mb-12">
							{collaborationTypes.map((type, index) => (
								<div key={index} className="flex items-start space-x-4 bg-gray-800/50 rounded-2xl p-6">
									<div className="w-12 h-12 flex items-center justify-center bg-orange-500/20 rounded-xl">
										<i className={`${type.icon} text-orange-400 text-xl`}></i>
									</div>
									<div>
										<h3 className="text-lg font-semibold mb-2 text-white">{type.title}</h3>
										<p className="text-gray-400">{type.description}</p>
									</div>
								</div>
							))}
						</div>
					</div>

					<div>
						<div className="bg-gray-800/50 rounded-2xl p-8">
							<h2 className="text-3xl font-bold mb-8 text-orange-400">Find Me Online</h2>
							<p className="text-gray-300 leading-relaxed mb-8">
								The best way to reach me is through GitHub — open an issue or discussion
								on any project, or send me a message.
							</p>

							<a
								href="https://github.com/FrancKINANI"
								target="_blank"
								rel="noopener noreferrer"
								className="group flex items-center space-x-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/50 hover:bg-white/[0.05] cursor-pointer mb-8"
							>
								<div className="w-12 h-12 flex items-center justify-center bg-orange-500/20 rounded-xl">
									<i className="ri-github-line text-2xl text-orange-400"></i>
								</div>
								<div>
									<h3 className="font-semibold text-white text-lg">GitHub</h3>
									<p className="text-gray-400">github.com/FrancKINANI — projects, code and discussions</p>
								</div>
							</a>

							<div className="bg-gray-800/30 rounded-2xl p-6">
								<h3 className="text-xl font-semibold mb-4 flex items-center text-white">
									<i className="ri-time-line w-5 h-5 flex items-center justify-center mr-2 text-orange-400"></i>
									Response Time
								</h3>
								<p className="text-gray-300">
									I typically respond within a few days. For anything urgent, GitHub discussions
									are the fastest channel to reach me.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
