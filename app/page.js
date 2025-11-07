'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Twitter, Linkedin, Mail, ArrowRight, Users, Code, Star, Zap, Heart, Sparkles } from 'lucide-react';

export default function CommunityPortfolio() {
  const [activeTab, setActiveTab] = useState('projects');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const communityMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Frontend Developer',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      skills: ['React', 'TypeScript', 'Tailwind'],
      projects: 12,
      bio: 'Passionate about creating beautiful and functional user interfaces.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Full Stack Developer',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      skills: ['Next.js', 'Node.js', 'MongoDB'],
      projects: 8,
      bio: 'Love building scalable applications from frontend to backend.',
      color: 'from-blue-500 to-teal-500'
    },
    {
      id: 3,
      name: 'Emma Davis',
      role: 'UI/UX Designer',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      skills: ['Figma', 'Adobe XD', 'Prototyping'],
      projects: 15,
      bio: 'Transforming ideas into intuitive and engaging user experiences.',
      color: 'from-pink-500 to-red-500'
    },
    {
      id: 4,
      name: 'Alex Rodriguez',
      role: 'Backend Developer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      skills: ['Python', 'Django', 'PostgreSQL'],
      projects: 10,
      bio: 'Building robust and efficient server-side architectures.',
      color: 'from-green-500 to-blue-500'
    }
  ];

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A modern e-commerce solution with real-time inventory management and seamless checkout experience.',
      tech: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind'],
      contributors: [1, 2],
      status: 'Completed',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management with real-time updates, team collaboration, and progress tracking.',
      tech: ['React', 'Socket.io', 'Node.js', 'PostgreSQL'],
      contributors: [1, 3, 4],
      status: 'In Progress',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop',
      gradient: 'from-blue-500 to-teal-500'
    },
    {
      id: 3,
      title: 'Community Dashboard',
      description: 'Analytics dashboard for community metrics with real-time data visualization and reporting.',
      tech: ['Vue.js', 'D3.js', 'Firebase', 'Chart.js'],
      contributors: [2, 4],
      status: 'Planning',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      gradient: 'from-green-500 to-blue-500'
    }
  ];

  const stats = [
    { label: 'Total Members', value: '50+', icon: Users, color: 'text-purple-400' },
    { label: 'Projects Completed', value: '25+', icon: Code, color: 'text-pink-400' },
    { label: 'Active Contributors', value: '35+', icon: Zap, color: 'text-blue-400' },
    { label: 'Community Rating', value: '4.8/5', icon: Star, color: 'text-yellow-400' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 w-full z-50 glass-effect"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center cursor-pointer"
            >
              <div className="text-2xl font-bold text-white flex items-center gap-2">
                <Sparkles className="text-yellow-400" size={24} />
                DevCollective
              </div>
            </motion.div>
            
            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {['home', 'projects', 'members', 'contact'].map((item) => (
                  <motion.button
                    key={item}
                    whileHover={{ scale: 1.1, color: "#fbbf24" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollToSection(item)}
                    className="text-white hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium capitalize transition-colors duration-300 text-shadow"
                  >
                    {item}
                  </motion.button>
                ))}
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(251, 191, 36, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-6 py-2 rounded-xl font-bold hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 border-glow"
                >
                  Join Now 🚀
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-effect-dark border-t border-white/20"
            >
              <div className="px-4 py-4 space-y-4">
                {['home', 'projects', 'members', 'contact'].map((item) => (
                  <motion.button
                    key={item}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left text-white hover:text-yellow-300 py-2 font-medium capitalize text-shadow"
                  >
                    {item}
                  </motion.button>
                ))}
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 py-3 rounded-xl font-bold text-shadow"
                >
                  Join Now 🚀
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 100 + 50,
                height: Math.random() * 100 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: `linear-gradient(135deg, 
                  hsl(${Math.random() * 360}, 70%, 60%), 
                  hsl(${Math.random() * 360}, 70%, 40%))`,
                opacity: 0.1
              }}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-8 border border-white/20"
            >
              <Sparkles className="text-yellow-400" size={20} />
              <span className="text-sm font-semibold">Welcome to Our Creative Community</span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6 text-shadow"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Build Amazing
              <span className="block bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Together
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto text-shadow"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Join our vibrant community of developers and designers creating the next generation of digital experiences with passion and innovation.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(251, 191, 36, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-8 py-4 rounded-xl font-bold hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 flex items-center gap-2 border-glow text-shadow"
              >
                <Heart className="text-red-500" size={20} />
                Join Our Community
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(139, 92, 246, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('projects')}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold hover:from-purple-400 hover:to-pink-400 transition-all duration-300 border border-white/20 text-shadow"
              >
                View Projects
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center p-6 rounded-2xl glass-effect border border-white/20 card-hover"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-xl bg-white/10">
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-2 text-shadow">{stat.value}</div>
                <div className="text-gray-200 text-shadow">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects & Members Section */}
      <section id="projects" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-purple-900/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-shadow">
              Our <span className="bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">Collective Work</span>
            </h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto text-shadow">
              Discover the amazing projects and talented individuals that make our community special.
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex justify-center mb-12">
            <div className="glass-effect rounded-2xl p-2 border border-white/20">
              {['projects', 'members'].map((tab) => (
                <motion.button
                  key={tab}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 capitalize text-shadow ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'text-white hover:text-yellow-300'
                  }`}
                >
                  {tab}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Projects Tab */}
          <AnimatePresence mode="wait">
            {activeTab === 'projects' && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                {projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-effect rounded-2xl border border-white/20 card-hover overflow-hidden group"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold text-shadow ${
                          project.status === 'Completed' ? 'bg-green-500/90 text-white' :
                          project.status === 'In Progress' ? 'bg-yellow-500/90 text-white' :
                          'bg-blue-500/90 text-white'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <div className={`absolute bottom-4 left-4 w-12 h-1 bg-gradient-to-r ${project.gradient} rounded-full`}></div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-3 text-shadow">{project.title}</h3>
                      <p className="text-gray-200 mb-4 line-clamp-2 text-shadow">{project.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="bg-white/10 text-white px-3 py-1 rounded-full text-sm border border-white/20 text-shadow"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex -space-x-2">
                          {project.contributors.map((contributorId) => {
                            const member = communityMembers.find(m => m.id === contributorId);
                            return member ? (
                              <img
                                key={member.id}
                                className="w-8 h-8 rounded-full border-2 border-purple-500"
                                src={member.avatar}
                                alt={member.name}
                              />
                            ) : null;
                          })}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="text-yellow-300 hover:text-yellow-200 font-bold flex items-center gap-1 text-shadow"
                        >
                          View Details
                          <ArrowRight size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Members Tab */}
            {activeTab === 'members' && (
              <motion.div
                key="members"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {communityMembers.map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-effect rounded-2xl border border-white/20 card-hover p-6 text-center group"
                  >
                    <div className="relative inline-block mb-4">
                      <div className={`absolute inset-0 bg-gradient-to-r ${member.color} rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity duration-300`}></div>
                      <img
                        className="w-24 h-24 rounded-full mx-auto border-4 border-white/20 shadow-lg group-hover:scale-110 transition-transform duration-300 relative z-10"
                        src={member.avatar}
                        alt={member.name}
                      />
                      <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-400 rounded-full border-2 border-white/20 z-20"></div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-white mb-1 text-shadow">{member.name}</h3>
                    <p className={`bg-gradient-to-r ${member.color} bg-clip-text text-transparent font-semibold mb-3`}>{member.role}</p>
                    <p className="text-gray-200 text-sm mb-4 line-clamp-2 text-shadow">{member.bio}</p>
                    
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                      {member.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="bg-white/10 text-white px-3 py-1 rounded-full text-xs font-medium border border-white/20 text-shadow"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex justify-center space-x-3">
                      {[Github, Twitter, Linkedin].map((Icon, iconIndex) => (
                        <motion.button 
                          key={iconIndex}
                          whileHover={{ scale: 1.2, y: -2 }} 
                          whileTap={{ scale: 0.9 }}
                          className="text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20"
                        >
                          <Icon size={16} />
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/90 to-pink-600/90"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-8 border border-white/20"
            >
              <Sparkles className="text-yellow-400" size={20} />
              <span className="text-white font-semibold text-sm">Limited Time Offer</span>
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white text-shadow">
              Ready to Join Our <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Awesome</span> Community?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto text-shadow">
              Become part of our growing family of developers and designers. Collaborate on exciting projects, learn new skills, and grow together in a supportive environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(251, 191, 36, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-8 py-4 rounded-xl font-bold hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 flex items-center gap-2 border-glow text-shadow"
              >
                <Mail size={20} />
                Sign Up Now - It's Free!
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(139, 92, 246, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold hover:from-purple-400 hover:to-pink-400 transition-all duration-300 border border-white/20 text-shadow"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/90 backdrop-blur-sm text-white py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Sparkles className="text-yellow-400" size={20} />
                DevCollective
              </h3>
              <p className="text-gray-300 text-shadow">
                Building amazing things together as a community of passionate developers and designers.
              </p>
            </motion.div>
            
            {[
              {
                title: 'Quick Links',
                links: ['Home', 'Projects', 'Members', 'About']
              },
              {
                title: 'Connect',
                links: ['GitHub', 'Twitter', 'LinkedIn', 'Discord']
              },
              {
                title: 'Contact',
                links: ['hello@devcollective.com', '+1 (555) 123-4567', 'Join Our Slack']
              }
            ].map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <h4 className="font-bold mb-4 text-yellow-300 text-shadow">{section.title}</h4>
                <ul className="space-y-2 text-gray-300">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="hover:text-yellow-300 transition-colors duration-300 text-shadow">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border-t border-white/10 mt-8 pt-8 text-center text-gray-300"
          >
            <p className="text-shadow">
              &copy; 2024 DevCollective. All rights reserved. Built with ❤️ by our amazing community.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}