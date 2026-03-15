import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  title: () => faker.lorem?.words?.(3) || 'Sample Book Title',
  author: () => faker.person?.fullName?.() || 'John Doe',
  genre: () => faker.helpers?.arrayElement?.(['Fiction','Mystery','Romance','SciFi','Fantasy','Biography','History','SelfHelp','Business','Health','Cooking','Travel','Art','Music','Sports','Technology','Science','Religion','Philosophy','Poetry']) || 'Fiction',
  category: () => faker.helpers?.arrayElement?.(['Fiction','Non-Fiction','Educational','Entertainment']) || 'Fiction',
  description: () => faker.lorem?.paragraph?.() || 'A compelling story that captivates readers.',
  sentence: () => faker.lorem?.sentence?.() || 'An amazing book.',
  int: (opts) => faker.number?.int?.(opts) || Math.floor(Math.random() * (opts?.max || 1000)),
  rating: () => parseFloat((Math.random() * 2 + 3).toFixed(1)),
  downloads: () => Math.floor(Math.random() * 5000 + 100),
  formats: () => faker.helpers?.arrayElements?.(['pdf','epub'],{min:1,max:2}) || ['pdf'],
  recentDate: () => faker.date?.recent?.(30)?.toISOString?.() || new Date().toISOString(),
  coverImage: () => `https://images.pexels.com/photos/1242348/pexels-photo-1242348.jpeg-book-cover}`
};

const generateBooks = (count = 10) => Array.from({ length: count }, () => ({
  id: fake.uuid(),
  title: fake.title(),
  author: fake.author(),
  genre: fake.genre(),
  category: fake.category(),
  description: fake.description(),
  coverImage: fake.coverImage(),
  rating: fake.rating(),
  downloads: fake.downloads(),
  formats: fake.formats(),
  createdAt: fake.recentDate()
}));

const FeaturedCarousel = lazy(() => import('../components/FeaturedCarousel'));
const RecentBooksSection = lazy(() => import('../components/RecentBooksSection'));
const CategoryList = lazy(() => import('../components/CategoryList'));
const Footer = lazy(() => import('../components/Footer'));

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [featuredBooks] = useState(() => generateBooks(6));
  const [recentBooks] = useState(() => generateBooks(12));
  const [categories] = useState(() => ['Fiction','Mystery','Romance','SciFi','Fantasy','Biography','History','SelfHelp','Business','Health','Cooking','Travel','Art','Music','Sports','Technology','Science','Religion','Philosophy','Poetry']);

  const navLinks = [
    { route: '/', label: 'Home' },
    { route: '/browse', label: 'Browse' },
    { route: '/categories', label: 'Categories' },
    { route: '/about', label: 'About' }
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#050506]' : 'bg-[#f5f7fa]'} font-['Outfit']`}>
      <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} navLinks={navLinks} logoText="free-books-portal" />
      
      <motion.section className="container mx-auto px-4 py-24 md:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent">
            free-books-portal
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            A curated digital library offering free English-language ebooks with direct downloads—no login required.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/browse"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#5E6AD2] to-[#7B4DDB] hover:from-[#7B4DDB] hover:to-[#5E6AD2] text-white px-8 py-4 rounded-2xl font-medium transition-all duration-300 shadow-lg hover:shadow-[#5E6AD2]/30"
            >
              <Icon name="BookOpen" className="w-5 h-5" />
              Browse Books
            </Link>
          </motion.div>
        </motion.div>
      </motion.section>

      <Suspense fallback={<div className="flex justify-center p-8"><Icon name="Loader2" className="w-8 h-8 animate-spin text-[#5E6AD2]" /></div>}>
        <FeaturedCarousel books={featuredBooks} onBookClick={(book) => console.log('Featured book clicked:', book)} />
        <RecentBooksSection books={recentBooks} onBookClick={(book) => console.log('Recent book clicked:', book)} />
        <CategoryList categories={categories} onCategorySelect={(cat) => console.log('Category selected:', cat)} selectedCategory={null} />
        <Footer footerLinks={navLinks} />
      </Suspense>
    </div>
  );
}