import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Footer = React.lazy(() => import('../components/Footer'));

export default function About() {
  const navLinks = [
    { route: '/', label: 'Home' },
    { route: '/browse', label: 'Browse' },
    { route: '/categories', label: 'Categories' },
    { route: '/about', label: 'About' }
  ];

  const footerLinks = [
    { route: '/', label: 'Home' },
    { route: '/browse', label: 'Browse' },
    { route: '/categories', label: 'Categories' }
  ];

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Outfit']">
      <motion.header
        className="sticky top-0 z-50 bg-[#050506] text-white border-b border-gray-800 backdrop-blur-lg"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold tracking-tight text-[#5E6AD2] hover:opacity-80 transition-opacity duration-300">
            free-books-portal
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link, idx) => (
              <motion.div
                key={link.route}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
              >
                <Link to={link.route} className="text-white hover:text-[#5E6AD2] transition-colors duration-300">
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>
        </div>
      </motion.header>

      <main className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <motion.div
          className="max-w-4xl mx-auto space-y-16"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="text-center space-y-6">
            <motion.h1
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              About free-books-portal
            </motion.h1>
            <motion.p
              className="text-xl text-gray-300 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              A curated digital library offering free English-language ebooks with direct downloads—no login required.
            </motion.p>
          </div>

          <motion.section
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Our Mission</h2>
              <p className="text-gray-300 leading-relaxed">
                We believe knowledge should be freely accessible to everyone. Our mission is to democratize access to quality literature by providing a curated collection of free ebooks across diverse genres and categories.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Every book in our library is carefully selected for its educational, cultural, or entertainment value, ensuring our users discover meaningful content that enriches their lives.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/17295856/pexels-photo-17295856.jpeg"
                alt="Library"
                className="w-full h-64 object-cover rounded-2xl shadow-[0_8px_32px_0_rgba(94,106,210,0.15)]"
                onError={(e) => (e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Library')}
              />
            </div>
          </motion.section>

          <motion.section
            className="space-y-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center">Open Source & Free</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: 'Heart', title: 'Completely Free', desc: 'No hidden costs, subscriptions, or premium tiers. Every book is free to download and read.' },
                { icon: 'Code', title: 'Open Source', desc: 'Built with transparency. Our codebase is open source and community-driven.' },
                { icon: 'Users', title: 'Community Driven', desc: 'Curated by book lovers for book lovers. Community suggestions shape our collection.' }
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + idx * 0.1, duration: 0.6 }}
                >
                  <div className="p-3 bg-[#5E6AD2]/20 rounded-2xl w-fit">
                    <Icon name={item.icon} className="w-6 h-6 text-[#5E6AD2]" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            className="space-y-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center">Data & Sources</h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-6">
              <p className="text-gray-300 leading-relaxed">
                Our collection includes public domain works, creative commons licensed materials, and books generously made available by authors and publishers for free distribution.
              </p>
              <p className="text-gray-300 leading-relaxed">
                We respect intellectual property rights and only include content that is legally available for free distribution. If you're an author or publisher interested in featuring your work, please contact us.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                {['Public Domain', 'Creative Commons', 'Author Donated', 'Publisher Partnerships'].map((tag) => (
                  <span key={tag} className="px-4 py-2 bg-[#5E6AD2]/20 text-[#5E6AD2] rounded-full text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.section>

          <motion.section
            className="space-y-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center">Credits</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="text-xl font-semibold text-white">Technology</h3>
                <p className="text-gray-400">Built with React, Vite, and Tailwind CSS. Hosted on modern cloud infrastructure for fast, reliable access worldwide.</p>
                <div className="flex gap-2">
                  {['React', 'Vite', 'Tailwind', 'Framer Motion'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-white/10 rounded-lg text-xs text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="text-xl font-semibold text-white">Contributors</h3>
                <p className="text-gray-400">Special thanks to the open source community, book lovers, and volunteers who help curate and maintain our collection.</p>
                <div className="flex items-center gap-2 text-[#5E6AD2]">
                  <Icon name="Heart" className="w-5 h-5" />
                  <span className="text-sm">Made with love for readers everywhere</span>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            className="text-center space-y-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">Get in Touch</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Have questions, suggestions, or want to contribute? We'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-[#5E6AD2] to-[#7B4DDB] hover:from-[#7B4DDB] hover:to-[#5E6AD2] text-white px-8 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-[#5E6AD2]/30"
              >
                Contact Us
              </Link>
              <a
                href="https://github.com/free-books-portal"
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3 rounded-2xl font-medium hover:bg-white/20 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <span className="flex items-center gap-2">
                  <Icon name="Github" className="w-5 h-5" />
                  GitHub
                </span>
              </a>
            </div>
          </motion.section>
        </motion.div>
      </main>

      <React.Suspense fallback={<div className="h-64 bg-[#050506]" />}>
        <Footer footerLinks={footerLinks} />
      </React.Suspense>
    </div>
  );
}