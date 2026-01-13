import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Menu, 
  X, 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Code, 
  Cpu, 
  Globe, 
  Database, 
  Terminal, 
  MessageSquare, 
  Briefcase, 
  GraduationCap, 
  User, 
  Send,
  ExternalLink,
  ChevronRight,
  MapPin
} from 'lucide-react';

// --- Data ---

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

const skills = [
  { name: 'Java', level: 85, icon: <Code className="w-6 h-6" />, category: 'Programming Languages' },
  { name: 'Python', level: 80, icon: <Terminal className="w-6 h-6" />, category: 'Programming Languages' },
  { name: 'C', level: 75, icon: <Cpu className="w-6 h-6" />, category: 'Programming Languages' },
  { name: 'Web Development', level: 90, icon: <Globe className="w-6 h-6" />, category: 'Development Skills' },
  { name: 'Problem Solving', level: 85, icon: <Database className="w-6 h-6" />, category: 'Soft Skills' },
  { name: 'Communication', level: 90, icon: <MessageSquare className="w-6 h-6" />, category: 'Soft Skills' },
];

const experience = [
  {
    role: 'Web Development Intern',
    company: 'Prodigy Infotech',
    period: 'Internship',
    description: 'Gained hands-on experience in building responsive web interfaces and implementing modern web standards.',
  },
  {
    role: 'Web Development Intern',
    company: 'Interpe',
    period: 'Internship',
    description: 'Collaborated on web projects, focusing on frontend development and user experience optimization.',
  }
];

const projects = [
  {
    title: 'AGRI Assistant AI',
    description: 'An AI-powered web application designed to assist farmers with smart agricultural insights and crop recommendations.',
    tech: ['Python', 'AI/ML', 'React', 'Flask'],
    icon: <Globe className="w-10 h-10 text-accent" />
  },
  {
    title: 'Collab Campus',
    description: 'A collaborative platform for students enabling academic interaction, resource sharing, and teamwork on campus.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    icon: <User className="w-10 h-10 text-accent" />
  },
  {
    title: 'AI Meeting Buddy',
    description: 'An AI-based application to support and enhance online meetings with automated summaries and action items.',
    tech: ['Python', 'NLP', 'WebRTC', 'React'],
    icon: <MessageSquare className="w-10 h-10 text-accent" />
  }
];

const services = [
  {
    title: 'Web Development',
    description: 'Building responsive, fast, and accessible websites tailored to your specific needs.',
    icon: <Globe className="w-8 h-8" />
  },
  {
    title: 'Front-end Development',
    description: 'Creating engaging user interfaces using modern frameworks like React and Tailwind CSS.',
    icon: <Code className="w-8 h-8" />
  },
  {
    title: 'Student Full-stack Projects',
    description: 'Developing end-to-end web solutions for academic and learning purposes.',
    icon: <Database className="w-8 h-8" />
  }
];

// --- Components ---

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12 text-center fade-in-up">
    <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4 inline-block relative after:content-[''] after:absolute after:w-1/2 after:h-1 after:bg-accent after:bottom-[-10px] after:left-1/4 after:rounded-full">
      {title}
    </h2>
    {subtitle && <p className="text-slate-400 mt-4 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="text-2xl font-bold text-slate-100 tracking-tight hover:text-accent transition-colors cursor-pointer"
          >
            Kaviarasu<span className="text-accent">.</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-slate-300 hover:text-accent font-medium transition-colors text-sm uppercase tracking-wider cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden text-slate-100 hover:text-accent">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-secondary border-b border-slate-700 shadow-xl py-6 px-6 flex flex-col space-y-4 fade-in-up">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-slate-300 hover:text-accent font-medium text-lg py-2 border-b border-slate-800"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="order-2 md:order-1 fade-in-up">
            <span className="text-accent font-medium tracking-wide mb-2 block">Hello, I'm</span>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-100 mb-6 leading-tight">
              Kaviarasu M
            </h1>
            <h2 className="text-xl md:text-2xl text-slate-400 mb-6 font-light">
              B.E Computer Science Engineering Student | <span className="text-slate-200 font-semibold">Web Developer</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-lg leading-relaxed">
              Passionate about building intelligent web solutions and solving real-world problems using technology.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#projects" 
                onClick={(e) => handleNavClick(e, '#projects')}
                className="px-8 py-3 bg-accent text-primary font-bold rounded-lg hover:bg-accentHover transition-all transform hover:-translate-y-1 shadow-lg shadow-accent/20 cursor-pointer"
              >
                View Portfolio
              </a>
              <a 
                href="#contact" 
                onClick={(e) => handleNavClick(e, '#contact')}
                className="px-8 py-3 border border-slate-600 text-slate-300 font-medium rounded-lg hover:border-accent hover:text-accent transition-all cursor-pointer"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center fade-in-up delay-200">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-secondary shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-slate-800 animate-pulse group-hover:hidden"></div>
              <img 
                src="https://secondary-blush-1cpr0yyexd.edgeone.app/IMG_20260113_204306.jpg" 
                alt="Kaviarasu M" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500 hidden md:block">
           <div className="w-6 h-10 border-2 border-slate-500 rounded-full flex justify-center pt-2">
             <div className="w-1 h-2 bg-slate-500 rounded-full"></div>
           </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="About Me" subtitle="Getting to know my journey" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-primary p-8 rounded-2xl border border-slate-800 shadow-xl fade-in-up">
              <p className="text-slate-300 leading-relaxed mb-6 text-lg">
                I am a dedicated and disciplined learner with a passion for software development and problem-solving. 
                My focus is on building practical web and AI-based applications that make a real-world impact.
              </p>
              <p className="text-slate-300 leading-relaxed text-lg">
                I constantly strive to update my technical skills and apply them to create innovative solutions.
              </p>
            </div>
            
            <div className="space-y-6 fade-in-up delay-100">
               <div className="flex items-start space-x-4">
                 <div className="p-3 bg-accent/10 rounded-lg text-accent mt-1">
                   <GraduationCap size={24} />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-slate-100">Education</h3>
                   <p className="text-slate-300 mt-1">B.E – Computer Science Engineering</p>
                   <p className="text-slate-500 text-sm">2024 – 2028</p>
                 </div>
               </div>

               <div className="flex items-start space-x-4">
                 <div className="p-3 bg-accent/10 rounded-lg text-accent mt-1">
                   <Briefcase size={24} />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-slate-100">Career Goal</h3>
                   <p className="text-slate-300 mt-1">
                     To become a proficient Full Stack Developer and AI Engineer, contributing to scalable and intelligent software systems.
                   </p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-primary relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="Technical Skills" subtitle="My proficiency in various technologies" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className="bg-secondary p-6 rounded-xl border border-slate-800 hover:border-accent/50 transition-all hover:shadow-[0_0_15px_rgba(34,211,238,0.1)] group fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="p-3 bg-slate-900 rounded-lg text-accent group-hover:text-white group-hover:bg-accent transition-colors">
                    {skill.icon}
                  </div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{skill.category}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-200 mb-4">{skill.name}</h3>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-accent h-2 rounded-full transition-all duration-1000 ease-out" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="Experience" subtitle="My professional journey" />
          
          <div className="space-y-8 max-w-4xl mx-auto relative before:content-[''] before:absolute before:left-0 md:before:left-1/2 before:top-0 before:h-full before:w-0.5 before:bg-slate-700">
            {experience.map((job, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} fade-in-up`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-secondary z-10 mt-6"></div>
                
                {/* Content */}
                <div className="md:w-1/2 ml-8 md:ml-0">
                  <div className={`bg-primary p-6 rounded-xl border border-slate-800 shadow-md hover:border-accent/30 transition-all ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <span className="text-accent text-sm font-bold tracking-wide mb-1 block">{job.period}</span>
                    <h3 className="text-xl font-bold text-slate-100">{job.role}</h3>
                    <h4 className="text-lg text-slate-400 mb-4">{job.company}</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {job.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="Projects" subtitle="Showcasing my latest work" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="bg-secondary rounded-xl overflow-hidden border border-slate-800 hover:border-accent/50 transition-all group fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="p-8">
                  <div className="mb-6">{project.icon}</div>
                  <h3 className="text-2xl font-bold text-slate-100 mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-slate-400 mb-6 text-sm leading-relaxed h-20">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button className="flex items-center text-accent font-semibold text-sm hover:underline">
                    View Details <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="Services" subtitle="What I can offer" />
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-primary p-8 rounded-xl border border-slate-800 hover:-translate-y-2 transition-transform duration-300 text-center fade-in-up">
                <div className="inline-block p-4 bg-slate-800 rounded-full text-accent mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-100 mb-4">{service.title}</h3>
                <p className="text-slate-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-primary relative">
        <div className="max-w-5xl mx-auto px-6">
          <SectionTitle title="Get In Touch" subtitle="Let's build something together" />
          
          <div className="grid md:grid-cols-2 gap-12 bg-secondary rounded-2xl p-8 md:p-12 shadow-2xl border border-slate-800">
            {/* Contact Info */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-slate-100">Contact Information</h3>
              <p className="text-slate-400">
                I'm currently open to internship opportunities and freelance projects. Feel free to reach out!
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4 text-slate-300 hover:text-accent transition-colors">
                  <div className="p-3 bg-primary rounded-lg text-accent">
                    <Mail size={20} />
                  </div>
                  <span>kaviarsukaiarasu374@gmail.com</span>
                </div>
                
                <div className="flex items-center space-x-4 text-slate-300 hover:text-accent transition-colors">
                  <div className="p-3 bg-primary rounded-lg text-accent">
                    <Phone size={20} />
                  </div>
                  <span>+91 9344897511</span>
                </div>

                <div className="flex items-center space-x-4 text-slate-300 hover:text-accent transition-colors">
                   <div className="p-3 bg-primary rounded-lg text-accent">
                    <MapPin size={20} />
                   </div>
                   <span>India</span>
                </div>
              </div>

              <div className="pt-8 flex space-x-4">
                <a 
                  href="https://github.com/kaviarasu467" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-primary rounded-lg text-slate-400 hover:text-white hover:bg-accent transition-all"
                >
                  <Github size={24} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/kaviarasu--m" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-primary rounded-lg text-slate-400 hover:text-white hover:bg-accent transition-all"
                >
                  <Linkedin size={24} />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-primary border border-slate-700 rounded-lg focus:outline-none focus:border-accent text-slate-200 placeholder-slate-600 transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 bg-primary border border-slate-700 rounded-lg focus:outline-none focus:border-accent text-slate-200 placeholder-slate-600 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 bg-primary border border-slate-700 rounded-lg focus:outline-none focus:border-accent text-slate-200 placeholder-slate-600 transition-colors resize-none"
                  placeholder="How can I help you?"
                ></textarea>
              </div>
              <button className="w-full py-3 bg-accent text-primary font-bold rounded-lg hover:bg-accentHover transition-colors flex items-center justify-center space-x-2">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-500">
            © {new Date().getFullYear()} Kaviarasu M. All rights reserved.
          </p>
          <p className="text-slate-600 text-sm mt-2">
            Built with React & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);