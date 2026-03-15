import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function BookCard({ book, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className="group cursor-pointer rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-[0_8px_32px_0_rgba(94,106,210,0.15)] hover:shadow-[0_12px_40px_0_rgba(94,106,210,0.25)] transition-all duration-300"
    >
      <div className="relative overflow-hidden rounded-t-2xl">
        <img
          src={book.coverImage}
          alt={book.title}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/400x600/1a1a2e/eaeaea?text=Book';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-2 bg-indigo-500/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-medium">
            <Icon name="Download" size={14} />
            <span>PDF</span>
          </div>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-white mb-1 line-clamp-2">
          {book.title}
        </h3>
        <p className="text-gray-400 text-sm mb-3">
          by {book.author}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 bg-white/10 px-2 py-1 rounded-full">
            {book.category}
          </span>
          <div className="flex items-center gap-1 text-yellow-400">
            <Icon name="Star" size={14} />
            <span className="text-xs text-gray-300">{book.rating}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}