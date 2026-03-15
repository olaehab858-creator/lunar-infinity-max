import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function BookGrid({ books = [], onBookClick, gridType = 'default' }) {
  const gridCols = gridType === 'compact' ? 'grid-cols-2 md:grid-cols-4 lg:grid-cols-6' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4';
  const cardPadding = gridType === 'compact' ? 'p-3' : 'p-4 md:p-6';
  const imageHeight = gridType === 'compact' ? 'h-32' : 'h-48 md:h-64';

  return (
    <motion.div
      className={`grid ${gridCols} gap-6 md:gap-8`}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
    >
      {books.map((book) => (
        <motion.div
          key={book.id}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          className="group cursor-pointer"
          onClick={() => onBookClick?.(book)}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-gradient-to-br from-[#111113] to-[#050506] rounded-2xl overflow-hidden shadow-[0_8px_32px_0_rgba(94,106,210,0.15)] hover:shadow-[0_12px_48px_0_rgba(94,106,210,0.25)] transition-all duration-300">
            <div className={`relative ${imageHeight} overflow-hidden`}>
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/400x600/1a1a2e/eaeaea?text=Book+Cover';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <Icon name="Download" className="w-4 h-4" />
                    <span className="text-xs font-medium">PDF</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="BookOpen" className="w-4 h-4" />
                    <span className="text-xs font-medium">EPUB</span>
                  </div>
                </div>
              </div>
            </div>
            <div className={cardPadding}>
              <h3 className="font-['Outfit'] text-white font-semibold text-base md:text-lg mb-1 line-clamp-2 group-hover:text-[#5E6AD2] transition-colors duration-300">
                {book.title}
              </h3>
              <p className="text-gray-400 text-sm mb-2 line-clamp-1">{book.author}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Icon name="Star" className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-white text-sm font-medium">{book.rating}</span>
                </div>
                <span className="text-gray-500 text-xs">{book.category}</span>
              </div>
              {gridType !== 'compact' && (
                <p className="text-gray-400 text-xs mt-3 line-clamp-2">
                  {book.description}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}