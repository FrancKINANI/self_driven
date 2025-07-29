
'use client';

import { useState } from 'react';
import Link from 'next/link';

const collaborationTypes = [
  {
    title: "Technical Collaboration",
    description: "Joint research projects, open-source contributions, or technical consultation",
    icon: "ri-team-line"
  },
  {
    title: "Mentorship & Learning",
    description: "Sharing knowledge with fellow autodidacts, discussing learning strategies",
    icon: "ri-graduation-cap-line"
  },
  {
    title: "Project Opportunities",
    description: "Freelance development, technical advisory, or innovative project partnerships",
    icon: "ri-briefcase-line"
  },
  {
    title: "Research Discussion",
    description: "Academic discussions about AI, robotics, or blockchain technologies",
    icon: "ri-research-line"
  }
];

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com",
    icon: "ri-github-line",
    description: "Open source contributions and project repositories"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com",
    icon: "ri-linkedin-line",
    description: "Professional network and career discussions"
  },
  {
    name: "Dev.to",
    url: "https://dev.to",
    icon: "ri-code-line",
    description: "Technical articles and community engagement"
  },
  {
    name: "IndieHackers",
    url: "https://indiehackers.com",
    icon: "ri-lightbulb-line",
    description: "Startup journey and indie project updates"
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    collaborationType: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setSubmitStatus('Message sent! I\'ll get back to you within 48 hours.');
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '', collaborationType: '' });
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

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
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Let's Connect</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Always open to discussing innovative projects, sharing knowledge, 
            or collaborating on the next breakthrough in AI, robotics, or Web3.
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
                    <h3 className="text-lg font-semibold mb-2">{type.title}</h3>
                    <p className="text-gray-400">{type.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold mb-8 text-orange-400">Find Me Online</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {socialLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.url}
                  className="flex items-center space-x-4 bg-gray-800/50 rounded-2xl p-4 hover:bg-gray-800/70 transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-orange-500/20 rounded-lg">
                    <i className={`${link.icon} text-orange-400`}></i>
                  </div>
                  <div>
                    <h3 className="font-semibold">{link.name}</h3>
                    <p className="text-sm text-gray-400">{link.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="bg-gray-800/50 rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-8 text-orange-400">Send a Message</h2>
              
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="collaborationType" className="block text-sm font-medium mb-2">Collaboration Type</label>
                  <select
                    id="collaborationType"
                    name="collaborationType"
                    value={formData.collaborationType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-sm pr-8"
                  >
                    <option value="">Select collaboration type</option>
                    <option value="technical">Technical Collaboration</option>
                    <option value="mentorship">Mentorship & Learning</option>
                    <option value="project">Project Opportunities</option>
                    <option value="research">Research Discussion</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-sm"
                    placeholder="What would you like to discuss?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    maxLength={500}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-sm resize-none"
                    placeholder="Tell me about your project or idea..."
                  ></textarea>
                  <div className="text-right text-sm text-gray-400 mt-1">
                    {formData.message.length}/500 characters
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center px-8 py-4 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-500/50 text-black font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-line w-5 h-5 flex items-center justify-center mr-2 animate-spin"></i>
                      Sending...
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-line w-5 h-5 flex items-center justify-center mr-2"></i>
                      Send Message
                    </>
                  )}
                </button>

                {submitStatus && (
                  <div className="mt-4 p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
                    <p className="text-green-400">{submitStatus}</p>
                  </div>
                )}
              </form>
            </div>

            <div className="mt-8 bg-gray-800/30 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <i className="ri-time-line w-5 h-5 flex items-center justify-center mr-2 text-orange-400"></i>
                Response Time
              </h3>
              <p className="text-gray-300 mb-3">
                I typically respond within 24-48 hours. For urgent technical discussions, 
                feel free to reach out via LinkedIn.
              </p>
              <p className="text-sm text-gray-400">
                Note: I'm currently based in UTC timezone and most active during standard business hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
