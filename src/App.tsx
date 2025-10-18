import { useState, useEffect } from 'react';
import {
  Network,
  Shield,
  Code,
  Mail,
  Linkedin,
  Download,
  ArrowRight,
  Server,
  Lock,
  Terminal,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrollY > 50 ? 'bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
              <Network className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl">Erik Al-Zabar</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-12">
            <button onClick={() => scrollToSection('about')} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">About</button>
            <button onClick={() => scrollToSection('portfolio')} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Portfolio</button>
            <button onClick={() => scrollToSection('skills')} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Skills</button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-all duration-300 hover:scale-105"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A0A0A] border-t border-white/5">
            <div className="px-6 py-8 space-y-6">
              <button onClick={() => scrollToSection('about')} className="block text-lg font-medium text-gray-400 hover:text-white transition-colors">About</button>
              <button onClick={() => scrollToSection('portfolio')} className="block text-lg font-medium text-gray-400 hover:text-white transition-colors">Portfolio</button>
              <button onClick={() => scrollToSection('skills')} className="block text-lg font-medium text-gray-400 hover:text-white transition-colors">Skills</button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-all"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative pt-24 pb-20 px-6">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
        </div>

        <div className="max-w-[1400px] mx-auto relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm mb-8 hover:bg-white/10 transition-colors group cursor-pointer">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-300">Open to work as Software Developer</span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
          </div>

          {/* Greeting */}
          <p className="text-2xl md:text-3xl text-gray-400 mb-4">
            Hello, I'm <span className="text-white font-semibold">Erik</span>.
          </p>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.15] mb-8 tracking-tight max-w-5xl">
            I design and implement{' '}
            <span className="inline-block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 text-transparent bg-clip-text">
              secure network environments
            </span>{' '}
            using technologies like Mikrotik VPN, Sophos Firewall, and Virtual Simulation Labs.
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mb-12 leading-relaxed">
            Welcome to my portfolio — where every project tells a story of{' '}
            <span className="text-blue-400">security</span> and{' '}
            <span className="text-cyan-400">reliability</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-start mb-20">
            <button
              onClick={() => scrollToSection('portfolio')}
              className="group px-8 py-4 bg-white text-black rounded-full font-semibold text-lg hover:bg-gray-200 transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
            >
              Contact Me
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl">
            <div>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">1+</div>
              <div className="text-sm text-gray-400">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">10+</div>
              <div className="text-sm text-gray-400">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">10+</div>
              <div className="text-sm text-gray-400">Certifications</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">100%</div>
              <div className="text-sm text-gray-400">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left Column */}
            <div>
              <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-6">
                About Me
              </div>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                Network Engineer &<br />
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                  Security Specialist
                </span>
              </h2>
              <p className="text-xl text-gray-400 mb-6 leading-relaxed">
                As a dedicated IT professional, I currently serve as a{' '}
                <span className="text-white font-semibold">Program Officer at PT. Combiphar Padalarang</span>,
                where I focus on enhancing network security and infrastructure reliability.
              </p>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                My expertise lies in designing and implementing secure network architectures,
                with a particular focus on VPN technologies, firewall deployment, and comprehensive
                security testing.
              </p>

              {/* Key Skills Tags */}
              <div className="flex flex-wrap gap-3 mb-8">
                {['VPN Configuration', 'Firewall Deployment', 'Network Simulation', 'Wireshark Analysis', 'Server Administration'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>

              <button
                onClick={() => scrollToSection('contact')}
                className="group inline-flex items-center gap-2 text-blue-400 font-semibold hover:gap-4 transition-all"
              >
                Let's work together
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right Column - Feature Cards */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer">
                <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Security First</h3>
                <p className="text-gray-400">Enterprise-grade security implementations</p>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-300 group cursor-pointer">
                <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Network className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Network Design</h3>
                <p className="text-gray-400">Scalable infrastructure solutions</p>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-300 group cursor-pointer">
                <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Server className="w-7 h-7 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Simulation</h3>
                <p className="text-gray-400">VirtualBox & VMware expertise</p>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 hover:border-green-500/50 transition-all duration-300 group cursor-pointer">
                <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Terminal className="w-7 h-7 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Analysis</h3>
                <p className="text-gray-400">Deep packet inspection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-6">
              Portfolio
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Featured <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">Projects</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Showcasing my expertise in network security, infrastructure design, and enterprise solutions
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="group bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all duration-500 hover:scale-105 cursor-pointer">
              <div className="relative h-64 bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-500"></div>
                <Lock className="w-24 h-24 text-white opacity-80 group-hover:scale-110 transition-transform duration-500 relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">
                  VPN Mikrotik–Sophos Security Simulation
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Comprehensive enterprise VPN implementation using IPsec-IKEv2 protocol,
                  integrating Mikrotik and Sophos firewall for secure site-to-site connectivity.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs">Mikrotik</span>
                  <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs">Sophos</span>
                  <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs">IPsec-IKEv2</span>
                </div>
                <button className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:gap-4 transition-all">
                  View Documentation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all duration-500 hover:scale-105 cursor-pointer">
              <div className="relative h-64 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-500"></div>
                <Code className="w-24 h-24 text-white opacity-80 group-hover:scale-110 transition-transform duration-500 relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors">
                  Guest Visit & Leave Request App
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Full-stack application built with OutSystems for managing guest visits and
                  employee leave requests with real-time tracking and approval workflows.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-full text-xs">OutSystems</span>
                  <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-full text-xs">SQL</span>
                  <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-full text-xs">REST API</span>
                </div>
                <button className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-purple-400 hover:gap-4 transition-all">
                  View Project
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl overflow-hidden hover:border-red-500/50 transition-all duration-500 hover:scale-105 cursor-pointer">
              <div className="relative h-64 bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-500"></div>
                <Shield className="w-24 h-24 text-white opacity-80 group-hover:scale-110 transition-transform duration-500 relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-red-400 transition-colors">
                  Network Attack Defense Testing
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Comprehensive security testing suite including Brute Force, DDoS,
                  IKE Aggressive Mode, and CVE exploit tests with detailed mitigation strategies.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full text-xs">Wireshark</span>
                  <span className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full text-xs">Penetration Testing</span>
                  <span className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full text-xs">CVE Analysis</span>
                </div>
                <button className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-red-400 hover:gap-4 transition-all">
                  View Results
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-6">
              Skills & Expertise
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Technical <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">Arsenal</span>
            </h2>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Networking & Security */}
            <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-10 hover:border-blue-500/50 transition-all duration-300">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8">
                <Network className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-8">Networking & Security</h3>
              <div className="space-y-4">
                {['Mikrotik', 'Sophos', 'Cisco', 'VPN (IPsec-IKEv2)', 'Firewall Configuration', 'Wireshark', 'Network Monitoring'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full group-hover:scale-150 transition-transform"></div>
                    <span className="text-gray-300 group-hover:text-white group-hover:translate-x-2 transition-all">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Programming & Tools */}
            <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-10 hover:border-cyan-500/50 transition-all duration-300">
              <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-8">
                <Code className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-8">Programming & Tools</h3>
              <div className="space-y-4">
                {['OutSystems', 'HTML & CSS', 'SQL', 'Python', 'Postman', 'VirtualBox', 'VMware'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full group-hover:scale-150 transition-transform"></div>
                    <span className="text-gray-300 group-hover:text-white group-hover:translate-x-2 transition-all">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-10 hover:border-purple-500/50 transition-all duration-300">
              <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-8">
                <Server className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-8">Soft Skills</h3>
              <div className="space-y-4">
                {['Problem Solving', 'Technical Documentation', 'Team Collaboration', 'Project Management', 'Security Analysis', 'Critical Thinking', 'Communication'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-1.5 h-1.5 bg-purple-400 rounded-full group-hover:scale-150 transition-transform"></div>
                    <span className="text-gray-300 group-hover:text-white group-hover:translate-x-2 transition-all">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-[1000px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-6">
              Get In Touch
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Let's <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">Connect</span>
            </h2>
            <p className="text-xl text-gray-400">
              Open to networking opportunities and collaborative projects
            </p>
          </div>

          {/* Contact Content */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-10">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-3 text-gray-300">Name</label>
                  <input
                    type="text"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-blue-500/50 transition-colors text-white placeholder-gray-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-3 text-gray-300">Email</label>
                  <input
                    type="email"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-blue-500/50 transition-colors text-white placeholder-gray-500"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-3 text-gray-300">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-blue-500/50 transition-colors text-white placeholder-gray-500 resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="group w-full px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  Send Message
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Email</h3>
                    <a href="mailto:erikmuhammad3@gmai.com" className="text-gray-400 hover:text-blue-400 transition-colors">
                      erikmuhammad3@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">LinkedIn</h3>
                    <a
                      href="https://www.linkedin.com/in/erik-muhammad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-blue-400 transition-colors inline-flex items-center gap-2"
                    >
                      linkedin.com/in/erik-muhammad
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/resume.pdf';
                  link.download = 'Erik_Muhammad_Al-Zabar_CV.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="w-full px-8 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 shadow-lg shadow-blue-500/25"
              >
                <Download className="w-5 h-5" />
                Download CV
              </button>

              <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-3xl p-8">
                <p className="text-center text-gray-300 leading-relaxed">
                  Open to networking opportunities and collaborative projects in network security and infrastructure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Network className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold">Erik Muhammad Al-Zabar</div>
                <div className="text-sm text-gray-400">Network Engineer</div>
              </div>
            </div>
            <div className="text-center text-gray-400">
              <p>© 2025 Erik Muhammad Al-Zabar. All rights reserved.</p>
            </div>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/erik-muhammad" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-blue-500/50 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:erik.muhammad@example.com" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-blue-500/50 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
