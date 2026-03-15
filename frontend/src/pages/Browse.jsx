import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';
import CategoryList from '../components/CategoryList';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  title: () => faker.lorem?.words?.(3) || 'Sample Book Title',
  author: () => faker.person?.fullName?.() || 'John Doe',
  genre: () => faker.helpers?.arrayElement?.(['Fiction','Mystery','Romance','SciFi','Fantasy','Biography','History','SelfHelp','Business','Health','Cooking','Travel','Art','Music','Sports','Technology','Science','Religion','Philosophy','Poetry']) || 'Fiction',
  category: () => faker.helpers?.arrayElement?.(['Fiction','Non-Fiction','Educational','Reference']) || 'Fiction',
  description: () => faker.lorem?.paragraph?.() || 'A compelling read for all ages.',
  rating: () => parseFloat(faker.finance?.amount?.({ min: 3, max: 5, dec: 1 }) || '4.0'),
};

const generateMockBooks = (count = 24) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.title(),
    author: fake.author(),
    genre: fake.genre(),
    category: fake.category(),
    description: fake.description(),
    rating: fake.rating(),
    coverImage: `img${fake.genre().toLowerCase()}-book-cover`,
    formats: ['pdf','epub'],
    download_links: { pdf: '#', epub: '#' }
  }));
};

const categories = ['Fiction','Mystery','Romance','SciFi','Fantasy','Biography','History','SelfHelp','Business','Health','Cooking','Travel','Art','Music','Sports','Technology','Science','Religion','Philosophy','Poetry'];

const navLinks = [
  { route: '/', label: 'Home' },
  { route: '/browse', label: 'Browse' },
  { route: '/categories', label: 'Categories' },
  { route: '/about', label: 'About' }
];

const footerLinks = [
  { route: '/', label: 'Home' },
  { route: '/browse', label: 'Browse' },
  { route: '/categories', label: 'Categories' },
  { route: '/about', label: 'About' }
];

export default function Browse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState(() => generateMockBooks(24));
  const [filteredBooks, setFilteredBooks] = useState(books);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    let filtered = books;
    if (searchQuery) {
      filtered = filtered.filter(b => 
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.genre.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCategory) {
      filtered = filtered.filter(b => b.genre === selectedCategory);
    }
    setFilteredBooks(filtered);
  }, [searchQuery, selectedCategory, books]);

  useEffect(() => {
    const params = {};
    if (searchQuery) params.q = searchQuery;
    if (selectedCategory) params.category = selectedCategory;
    setSearchParams(params);
  }, [searchQuery, selectedCategory, setSearchParams]);

  const handleSearch = (query) => setSearchQuery(query);
  const handleCategorySelect = (category) => setSelectedCategory(category === selectedCategory ? '' : category);
  const toggleDarkMode = () => setDarkMode(d => !d);

  return (
    <div className={`min-h-screen font-['Outfit'] ${darkMode ? 'bg-[#050506] text-white' : 'bg-[#f5f7fa] text-gray-900'}`}>
      <Header darkMode={darkMode} onToggleDarkMode={toggleDarkMode} navLinks={navLinks} logoText="free-books-portal" />
      
      <main className="container mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Browse All Books</h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">Discover thousands of free ebooks across every genre</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="mb-12">
          <SearchBar onSearch={handleSearch} placeholder="Search by title, author, or genre..." />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="mb-12">
          <CategoryList categories={categories} onCategorySelect={handleCategorySelect} selectedCategory={selectedCategory} />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">{selectedCategory || 'All'} Books</h2>
            <span className="text-gray-400">{filteredBooks.length} results</span>
          </div>
          <BookGrid books={filteredBooks} />
        </motion.div>
      </main>

      <Footer footerLinks={footerLinks} />
    </div>
  );
}