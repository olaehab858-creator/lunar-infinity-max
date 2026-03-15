import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function FeaturedCarousel({ books = [], onBookClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered && books.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % books.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isHovered, books.length]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + books.length) % books.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % books.length);
  };

  if (!books.length) return null;

  const currentBook = books[currentIndex];

  return (
    <section 
      className="relative w-full overflow-hidden bg-[#050506] text-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#050506] via-transparent to-[#050506] z-10" />
      
      <div className="container mx-auto px-4 py-16 md:py-24">
        <motion.div 
          className="relative z-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent">
              Featured Books
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Discover our handpicked selection of must-read titles
            </p>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="flex items-center justify-center gap-8 md:gap-12"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <div className="flex-1 max-w-md">
                  <div className="space-y-4">
                    <motion.h3 
                      className="text-2xl md:text-4xl font-bold leading-tight"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                    >
                      {currentBook.title}
                    </motion.h3>
                    
                    <motion.p 
                      className="text-lg text-gray-300"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                    >
                      by {currentBook.author}
                    </motion.p>

                    <motion.p 
                      className="text-gray-400 leading-relaxed"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                    >
                      {currentBook.description}
                    </motion.p>

                    <motion.div 
                      className="flex items-center gap-4 pt-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                    >
                      <button
                        onClick={() => onBookClick(currentBook)}
                        className="bg-gradient-to-r from-[#5E6AD2] to-[#7B4DDB] hover:from-[#7B4DDB] hover:to-[#5E6AD2] text-white px-8 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-[#5E6AD2]/30"
                      >
                        Read Now
                      </button>
                      
                      <div className="flex items-center gap-2 text-gray-300">
                        <Icon name="Star" className="w-5 h-5 text-yellow-400" />
                        <span className="font-medium">{currentBook.rating}</span>
                        <span className="text-sm">({currentBook.downloads} downloads)</span>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="flex gap-2 pt-2"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                    >
                      {currentBook.categories?.map((category, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-gray-200"
                        >
                          {category}
                        </span>
                      ))}
                    </motion.div>
                  </div>
                </div>

                <div className="flex-1 max-w-sm">
                  <motion.div 
                    className="relative group cursor-pointer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    onClick={() => onBookClick(currentBook)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/30 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                    
                    <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 transform group-hover:scale-105 transition-all duration-300">
                      <img
                        src={currentBook.coverImage}
                        alt={currentBook.title}
                        className="w-full h-80 object-cover rounded-xl shadow-2xl"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/400x600/1a1a2e/eaeaea?text=Book+Cover';
                        }}
                      />
                      
                      <div className="absolute top-4 right-4 bg-[#5E6AD2]/90 backdrop-blur-sm rounded-full p-2">
                        <Icon name="BookOpen" className="w-6 h-6 text-white" />
                      </div>
                      
                      <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-300">Format</span>
                          <div className="flex gap-2">
                            {currentBook.formats?.map((format, index) => (
                              <span key={index} className="px-2 py-1 bg-white/20 rounded text-xs">
                                {format}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              onClick={handlePrevious}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 rounded-full p-3 transition-all duration-300 transform hover:scale-110 active:scale-95 z-30"
            >
              <Icon name="ChevronLeft" className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 rounded-full p-3 transition-all duration-300 transform hover:scale-110 active:scale-95 z-30"
            >
              <Icon name="ChevronRight" className="w-6 h-6 text-white" />
            </button>
          </div>

          <div className="flex justify-center mt-8 gap-2">
            {books.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-[#5E6AD2] w-8' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}