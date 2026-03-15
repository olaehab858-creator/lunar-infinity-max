import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function BookDetailInfo({ book }) {
  const {
    title,
    author,
    description,
    genre,
    category,
    coverImage,
    formats = [],
    publishedYear,
    pages,
    language,
    fileSize,
    downloadCount
  } = book || {};

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <motion.section
      className="container mx-auto px-4 md:px-6 py-12 md:py-24"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          <motion.div
            className="lg:col-span-1"
            variants={itemVariants}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
              <img
                src={coverImage || "https://images.pexels.com/photos/5825575/pexels-photo-5825575.jpeg"}
                alt={title}
                className="relative w-full h-auto rounded-2xl shadow-[0_20px_50px_-10px_rgba(94,106,210,0.3)] group-hover:shadow-[0_30px_60px_-15px_rgba(94,106,210,0.4)] transition-all duration-500 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/600x900/1a1a2e/eaeaea?text=Book+Cover';
                }}
              />
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-2 space-y-6 md:space-y-8"
            variants={itemVariants}
          >
            <div className="space-y-3 md:space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 font-light">
                by {author}
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-indigo-500/10 backdrop-blur-sm border border-indigo-500/20 rounded-2xl text-indigo-300 text-sm font-medium">
                  {genre}
                </span>
                <span className="px-4 py-2 bg-gray-500/10 backdrop-blur-sm border border-gray-500/20 rounded-2xl text-gray-300 text-sm font-medium">
                  {category}
                </span>
              </div>
            </div>

            <motion.div
              className="prose prose-invert prose-lg max-w-none"
              variants={itemVariants}
            >
              <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                {description}
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
              variants={itemVariants}
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Year</div>
                <div className="text-white font-semibold">{publishedYear}</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Pages</div>
                <div className="text-white font-semibold">{pages}</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Language</div>
                <div className="text-white font-semibold">{language}</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Downloads</div>
                <div className="text-white font-semibold">{downloadCount?.toLocaleString()}</div>
              </div>
            </motion.div>

            {formats?.length > 0 && (
              <motion.div variants={itemVariants}>
                <h3 className="text-lg font-semibold text-white mb-4">Available Formats</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {formats.map((format, index) => (
                    <motion.button
                      key={index}
                      className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-left hover:bg-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300 active:scale-95"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Icon
                            name={format.type === 'PDF' ? 'FileText' : 'BookOpen'}
                            className="w-5 h-5 text-indigo-400"
                          />
                          <div>
                            <div className="text-white font-medium">{format.type}</div>
                            <div className="text-xs text-gray-400">{format.size || fileSize}</div>
                          </div>
                        </div>
                        <Icon
                          name="Download"
                          className="w-4 h-4 text-gray-400 group-hover:text-indigo-400 transition-colors"
                        />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-6"
              variants={itemVariants}
            >
              <motion.button
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:shadow-indigo-600/30 transition-all duration-300 active:scale-95"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center justify-center gap-3">
                  <Icon name="Download" className="w-5 h-5" />
                  <span>Download Book</span>
                </div>
              </motion.button>
              <motion.button
                className="flex-1 bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-6 rounded-2xl border border-white/20 hover:border-white/30 transition-all duration-300 active:scale-95"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center justify-center gap-3">
                  <Icon name="Bookmark" className="w-5 h-5" />
                  <span>Save for Later</span>
                </div>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}