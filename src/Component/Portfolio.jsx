import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code, Server, Database, Cloud, Award, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Intersection Observer for scroll animations
      const sections = ['experience', 'skills', 'projects'];
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          const isInView = rect.top < window.innerHeight * 0.75;
          setIsVisible(prev => ({ ...prev, [section]: isInView }));
        }
      });
    };
    
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const skills = {
    languages: ['Java', 'JavaScript', 'SQL', 'HTML', 'CSS', 'React'],
    frameworks: ['Spring Boot', 'Hibernate', 'JPA', 'REST API', 'Spring Security', 'Spring MVC'],
    tools: ['Docker', 'Podman', 'Git', 'Jenkins', 'Maven', 'Gradle', 'JMeter', 'Jira', 'JBOSS/WildFly'],
    databases: ['MySQL', 'PostgreSQL', 'HikariCP'],
    cloud: ['AWS EC2', 'S3', 'VPC', 'RDS', 'EKS', 'Linux'],
    concepts: ['Microservices', 'OOP', 'Design Patterns', 'CI/CD', 'RESTful APIs', 'RBAC']
  };

  const experiences = [
    {
      title: 'Software Engineer – Java Developer',
      company: 'Tata Consultancy Services',
      location: 'Kolkata',
      period: 'Sep 2024 – Present',
      achievements: [
        'Designed and optimized REST APIs, improving product accessibility by 40%',
        'Resolved 100+ production issues, enhancing system stability',
        'Improved API response times by 30% through PostgreSQL optimization',
        'Reduced system downtime by 40%, benefiting 50,000+ users'
      ]
    },
    {
      title: 'Junior Software Engineer (Java)',
      company: 'Career Alfa Education Services',
      location: 'Remote',
      period: 'July 2023 – Aug 2024',
      achievements: [
        'Developed web services using Java EE and Spring MVC',
        'Implemented authentication and data encryption modules',
        'Optimized SQL queries and stored procedures',
        'Collaborated with QA and DevOps for cloud deployments'
      ]
    }
  ];

  const project = {
    name: 'Tayyari',
    subtitle: 'Full-Stack Exam & Learning Platform',
    tech: ['Java', 'Spring Boot', 'Next.js', 'Docker', 'PostgreSQL', 'AWS'],
    highlights: [
      'Architected scalable microservices platform supporting 1000+ concurrent users',
      'Implemented JWT authentication with Spring Security and RBAC',
      'Optimized PostgreSQL queries, reducing dashboard load time by 40%',
      'Built responsive frontend with Next.js and Redux',
      'Established CI/CD pipelines, cutting deployment time by 60%',
      'Integrated AWS services (EC2, S3, RDS) with secure data handling'
    ],
    liveDemo: '#'
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Sibte Ali
            </h1>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'experience', 'skills', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize hover:text-cyan-400 transition-colors ${activeSection === section ? 'text-cyan-400' : 'text-white'}`}
                >
                  {section}
                </button>
              ))}
            </div>
            {/* Mobile menu button */}
            <button className="md:hidden text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center">
          <div className="mb-6">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-4xl font-bold">
              sibte ali
            </div>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
            Software Engineer
          </h2>
          <p className="text-xl md:text-2xl text-slate-300 mb-8">
            Java & Spring Boot Specialist | Microservices Architecture
          </p>
          <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
            Results-driven engineer with 2+ years of experience building scalable, high-performance systems. 
            Specialized in Java, Spring Boot, and cloud technologies.
          </p>
          <div className="flex justify-center space-x-6 mb-12">
            <a href="https://github.com/sibte-ali" target="_blank" rel="noopener noreferrer" 
               className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50 animate-[fadeInUp_0.6s_ease-out_0.2s_both]">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/ali-sibte" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50 animate-[fadeInUp_0.6s_ease-out_0.4s_both]">
              <Linkedin size={24} />
            </a>
            <a href="mailto:sibte243ali@gmail.com"
               className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50 animate-[fadeInUp_0.6s_ease-out_0.6s_both]">
              <Mail size={24} />
            </a>
            <a href="tel:+916209609274"
               className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50 animate-[fadeInUp_0.6s_ease-out_0.8s_both]">
              <Phone size={24} />
            </a>
          </div>
          <button 
            onClick={() => scrollToSection('about')}
            className="animate-bounce text-cyan-400"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center">About Me</h3>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-700">
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              I'm a passionate Software Engineer with expertise in designing and scaling Java & Spring Boot microservices. 
              With over 2 years of professional experience, I specialize in building secure, high-performance REST APIs 
              and implementing robust CI/CD pipelines.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Currently working at Tata Consultancy Services, I've successfully improved product accessibility by 40%, 
              resolved 100+ production issues, and reduced system downtime significantly, impacting 50,000+ users.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                <Briefcase className="mx-auto mb-2 text-cyan-400" size={32} />
                <div className="text-2xl font-bold text-cyan-400">2+</div>
                <div className="text-slate-400">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                <Code className="mx-auto mb-2 text-cyan-400" size={32} />
                <div className="text-2xl font-bold text-cyan-400">100+</div>
                <div className="text-slate-400">Issues Resolved</div>
              </div>
              <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                <Award className="mx-auto mb-2 text-cyan-400" size={32} />
                <div className="text-2xl font-bold text-cyan-400">40%</div>
                <div className="text-slate-400">Performance Boost</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-5xl mx-auto w-full">
          <h3 className="text-4xl font-bold mb-12 text-center">Experience</h3>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-cyan-500/20 group ${
                  isVisible.experience ? 'animate-[slideInRight_0.6s_ease-out_both]' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div className="relative">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <h4 className="text-2xl font-bold text-cyan-400 mb-2 group-hover:translate-x-2 transition-transform duration-300">{exp.title}</h4>
                    <p className="text-xl text-slate-300 group-hover:text-white transition-colors duration-300">{exp.company}</p>
                    <p className="text-slate-400">{exp.location}</p>
                  </div>
                  <span className="text-slate-400 mt-2 md:mt-0 px-4 py-2 bg-slate-700/50 rounded-full text-sm group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-all duration-300">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-3 mt-6">
                  {exp.achievements.map((achievement, i) => (
                    <li 
                      key={i} 
                      className="flex items-start group/item hover:translate-x-2 transition-transform duration-300"
                    >
                      <span className="text-cyan-400 mr-3 mt-1 group-hover/item:scale-125 transition-transform duration-300">▹</span>
                      <span className="text-slate-300 group-hover/item:text-white transition-colors duration-300">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-5xl mx-auto w-full">
          <h3 className="text-4xl font-bold mb-12 text-center">Technical Skills</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-slate-700">
                <div className="flex items-center mb-4">
                  {category === 'languages' && <Code className="text-cyan-400 mr-3" size={24} />}
                  {category === 'frameworks' && <Server className="text-cyan-400 mr-3" size={24} />}
                  {category === 'databases' && <Database className="text-cyan-400 mr-3" size={24} />}
                  {category === 'cloud' && <Cloud className="text-cyan-400 mr-3" size={24} />}
                  {(category === 'tools' || category === 'concepts') && <Code className="text-cyan-400 mr-3" size={24} />}
                  <h4 className="text-xl font-bold capitalize">{category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-700 rounded-full text-sm text-slate-300 hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <h3 className="text-4xl font-bold mb-12 text-center">Featured Project</h3>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-700">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-3xl font-bold text-cyan-400 mb-2">{project.name}</h4>
                <p className="text-xl text-slate-300 mb-4">{project.subtitle}</p>
              </div>
              <a 
                href={project.liveDemo} 
                className="p-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg transition-all duration-300 hover:scale-110 hover:rotate-12 hover:shadow-lg hover:shadow-cyan-500/50 group"
              >
                <ExternalLink size={20} className="group-hover:animate-pulse" />
              </a>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech, i) => (
                <span key={i} className="px-3 py-1 bg-slate-700 rounded-full text-sm text-cyan-400">
                  {tech}
                </span>
              ))}
            </div>
            <ul className="space-y-3">
              {project.highlights.map((highlight, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-cyan-400 mr-3 mt-1">▹</span>
                  <span className="text-slate-300">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Certifications */}
          <div className="mt-12 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-700">
            <h4 className="text-2xl font-bold mb-6 flex items-center">
              <Award className="text-cyan-400 mr-3" size={28} />
              Certifications & Achievements
            </h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-cyan-400 mr-3 mt-1">🏆</span>
                <span className="text-slate-300">Best Team Member of the Quarter - TCS</span>
              </div>
              <div className="flex items-start">
                <span className="text-cyan-400 mr-3 mt-1">✓</span>
                <span className="text-slate-300">AWS Certified Solutions Architect</span>
              </div>
              <div className="flex items-start">
                <span className="text-cyan-400 mr-3 mt-1">✓</span>
                <span className="text-slate-300">Microsoft AI Engineer (AI-102)</span>
              </div>
              <div className="flex items-start">
                <span className="text-cyan-400 mr-3 mt-1">✓</span>
                <span className="text-slate-300">Spring Boot Microservices - Udemy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center w-full">
          <h3 className="text-4xl font-bold mb-8">Get In Touch</h3>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, 
            feel free to reach out!
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <a href="mailto:sibte243ali@gmail.com" 
               className="flex items-center justify-center p-6 bg-slate-800/50 rounded-xl hover:bg-slate-700/50 transition-all duration-300 border border-slate-700 hover:border-cyan-500/50 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 group">
              <Mail className="mr-3 text-cyan-400 group-hover:animate-bounce" size={24} />
              <span className="group-hover:text-cyan-400 transition-colors">sibte243ali@gmail.com</span>
            </a>
            <a href="tel:+916209609274"
               className="flex items-center justify-center p-6 bg-slate-800/50 rounded-xl hover:bg-slate-700/50 transition-all duration-300 border border-slate-700 hover:border-cyan-500/50 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 group">
              <Phone className="mr-3 text-cyan-400 group-hover:animate-bounce" size={24} />
              <span className="group-hover:text-cyan-400 transition-colors">+91 6209609274</span>
            </a>
            <a href="https://linkedin.com/in/ali-sibte" target="_blank" rel="noopener noreferrer"
               className="flex items-center justify-center p-6 bg-slate-800/50 rounded-xl hover:bg-slate-700/50 transition-all duration-300 border border-slate-700 hover:border-cyan-500/50 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 group">
              <Linkedin className="mr-3 text-cyan-400 group-hover:animate-bounce" size={24} />
              <span className="group-hover:text-cyan-400 transition-colors">LinkedIn Profile</span>
            </a>
            <a href="https://github.com/sibte-ali" target="_blank" rel="noopener noreferrer"
               className="flex items-center justify-center p-6 bg-slate-800/50 rounded-xl hover:bg-slate-700/50 transition-all duration-300 border border-slate-700 hover:border-cyan-500/50 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 group">
              <Github className="mr-3 text-cyan-400 group-hover:animate-bounce" size={24} />
              <span className="group-hover:text-cyan-400 transition-colors">GitHub Profile</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/50 py-8 text-center border-t border-slate-800">
        <p className="text-slate-400">
          © 2026 Sibte Ali. Built with React & Tailwind CSS.
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;