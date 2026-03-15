import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function RecentBooksSection({ books = [], onBookClick }) {
  return (
    <section className="container mx-auto px-4 py-12 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-12"
      >
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white font-['Outfit']">
            Recently Added
          </h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Discover the latest additions to our growing collection of free ebooks
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {books.slice(0, 8).map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group cursor-pointer"
              onClick={() => onBookClick?.(book)}
            >
              <div className="relative rounded-2xl overflow-hidden bg-[#111113] shadow-[0_8px_32px_0_rgba(94,106,210,0.15)] backdrop-blur-sm border border-white/10">
                <div className="aspect-[3/4] relative">
                  <img
                    src={book.coverImage || 'https://images.pexels.com/photos/1989704/pexels-photo-1989704.jpeg'}
                    alt={book.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/400x600/1a1a2e/eaeaea?text=Book+Cover';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-full py-2 px-4 bg-[#5E6AD2] text-white rounded-xl font-medium hover:bg-[#4A5AC4] transition-colors duration-300 flex items-center justify-center gap-2">
                      <Icon name="Download" size={16} />
                      Download
                    </button>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-semibold text-white text-lg font-['Outfit'] line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    by {book.author}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-[#5E6AD2] bg-[#5E6AD2]/10 px-2 py-1 rounded-lg">
                      {book.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      {book.format?.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {books.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Icon name="BookOpen" size={64} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-400 text-lg">No recent books available</p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}