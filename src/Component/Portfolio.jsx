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
              <img src="data:image/jpeg;base64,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" alt="Sibte Ali"  style={{ borderRadius: '50%', width: '100%', height: '100%', objectFit: 'cover' }} />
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