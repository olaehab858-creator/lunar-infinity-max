import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ darkMode, onToggleDarkMode, navLinks, logoText }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const bgColor = darkMode ? 'bg-[#050506]' : 'bg-[#f5f7fa]';
  const textColor = darkMode ? 'text-white' : 'text-gray-900';
  const borderColor = darkMode ? 'border-gray-800' : 'border-gray-200';
  const accentColor = darkMode ? 'text-[#5E6AD2]' : 'text-[#5E6AD2]';

  return (
    <motion.header
      className={`sticky top-0 z-50 ${bgColor} ${textColor} border-b ${borderColor} backdrop-blur-lg`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className={`text-2xl font-bold tracking-tight ${accentColor} hover:opacity-80 transition-opacity duration-300`}
        >
          {logoText}
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link, idx) => (
            <motion.div
              key={link.route}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
            >
              <Link
                to={link.route}
                className={`${textColor} hover:${accentColor} transition-colors duration-300`}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={onToggleDarkMode}
            className={`p-2 rounded-2xl ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'} transition-colors duration-300`}
            aria-label="Toggle dark mode"
          >
            <Icon name={darkMode ? 'Sun' : 'Moon'} className={`w-5 h-5 ${darkMode ? 'text-yellow-300' : 'text-gray-700'}`} />
          </button>

          <button
            className="md:hidden p-2 rounded-2xl hover:bg-gray-800 transition-colors duration-300"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <Icon name={menuOpen ? 'X' : 'Menu'} className="w-6 h-6" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          className={`md:hidden ${darkMode ? 'bg-[#050506]/95' : 'bg-[#f5f7fa]/95'} backdrop-blur-lg border-t ${borderColor}`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <nav className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.route}
                to={link.route}
                className={`${textColor} hover:${accentColor} transition-colors duration-300`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}