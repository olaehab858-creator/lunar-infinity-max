import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const categoryIcons = {
  Fiction: 'BookOpen',
  Mystery: 'Search',
  Romance: 'Heart',
  SciFi: 'Rocket',
  Fantasy: 'Sparkles',
  Biography: 'User',
  History: 'Clock',
  SelfHelp: 'Lightbulb',
  Business: 'Briefcase',
  Health: 'HeartPulse',
  Cooking: 'Utensils',
  Travel: 'MapPin',
  Art: 'Palette',
  Music: 'Music',
  Sports: 'Trophy',
  Technology: 'Cpu',
  Science: 'FlaskConical',
  Religion: 'Cross',
  Philosophy: 'Brain',
  Poetry: 'Feather',
};

export default function CategoryList({ categories, onCategorySelect, selectedCategory }) {
  return (
    <section className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-8"
      >
        <div className="text-center space-y-2">
          <h2 className="text-3xl md:text-5xl font-bold text-white font-['Outfit']">
            Browse by Category
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Discover your next favorite book from our curated collection across diverse genres
          </p>
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6"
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
          {categories.map((category, index) => {
            const isSelected = selectedCategory === category;
            const iconName = categoryIcons[category] || 'Book';
            
            return (
              <motion.button
                key={category}
                onClick={() => onCategorySelect(category)}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  group relative overflow-hidden rounded-2xl p-6 text-left
                  transition-all duration-300
                  ${isSelected 
                    ? 'bg-[#5E6AD2] text-white shadow-[0_0_20px_0_#5E6AD2]' 
                    : 'bg-white/5 text-white hover:bg-white/10'
                  }
                  backdrop-blur-sm border border-white/10
                `}
              >
                <div className="flex flex-col items-start space-y-3">
                  <div className={`
                    p-3 rounded-2xl transition-colors duration-300
                    ${isSelected ? 'bg-white/20' : 'bg-white/5 group-hover:bg-white/10'}
                  `}>
                    <Icon 
                      name={iconName} 
                      className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-gray-300'}`}
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="font-semibold text-lg font-['Outfit']">
                      {category}
                    </h3>
                    <p className="text-sm opacity-70">
                      {Math.floor(Math.random() * 500 + 100)} books
                    </p>
                  </div>
                </div>

                <div className={`
                  absolute inset-0 opacity-0 group-hover:opacity-100
                  transition-opacity duration-300
                  bg-gradient-to-br from-[#5E6AD2]/20 to-transparent
                `} />
              </motion.button>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}