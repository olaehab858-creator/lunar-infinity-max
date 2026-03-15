import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Header = lazy(() => import('../components/Header'));
const Footer = lazy(() => import('../components/Footer'));
const BookGrid = lazy(() => import('../components/BookGrid'));
const SearchBar = lazy(() => import('../components/SearchBar'));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  title: () => faker.lorem?.words?.(3) || 'Sample Book Title',
  author: () => faker.person?.fullName?.() || 'Jane Doe',
  genre: () => faker.helpers?.arrayElement?.(['Fiction','Non-Fiction','Mystery','Romance','Sci-Fi','Fantasy','Biography','History']) || 'Fiction',
  category: () => faker.helpers?.arrayElement?.(['Classic','Contemporary','Bestseller','Academic','Young Adult']) || 'Contemporary',
  description: () => faker.lorem?.paragraph?.() || 'A compelling read for all ages.',
  rating: () => parseFloat((faker.number?.float?.({ min: 3, max: 5, precision: 0.1 }) || 4.2).toFixed(1)),
  coverImage: () => 'https://images.pexels.com/photos/1989704/pexels-photo-1989704.jpeg',
  formats: () => faker.helpers?.arrayElements?.(['pdf','epub'],{ min: 1, max: 2 }) || ['pdf'],
  downloadLinks: () => ({ pdf: '#', epub: '#' }),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
};

const generateMockBooks = (count = 50) => Array.from({ length: count }, () => ({
  id: fake.uuid(),
  title: fake.title(),
  author: fake.author(),
  genre: fake.genre(),
  category: fake.category(),
  description: fake.description(),
  rating: fake.rating(),
  coverImage: fake.coverImage(),
  formats: fake.formats(),
  downloadLinks: fake.downloadLinks(),
  publishedDate: fake.recentDate(),
}));

const navLinks = [
  { route: '/', label: 'Home' },
  { route: '/browse', label: 'Browse' },
  { route: '/categories', label: 'Categories' },
  { route: '/about', label: 'About' },
];

const footerLinks = [
  { route: '/browse', label: 'Browse Books' },
  { route: '/categories', label: 'Categories' },
  { route: '/about', label: 'About Us' },
  { route: '/contact', label: 'Contact' },
];

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const [allBooks] = useState(() => generateMockBooks(120));
  const [filtered, setFiltered] = useState(allBooks);
  const [darkMode, setDarkMode] = useState(true);

  const query = searchParams.get('q') || '';

  useEffect(() => {
    if (!query.trim()) return setFiltered(allBooks);
    const q = query.toLowerCase();
    setFiltered(
      allBooks.filter(
        b =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.genre.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      )
    );
  }, [query, allBooks]);

  const handleSearch = (val) => {
    const q = val.trim().toLowerCase();
    if (!q) return setFiltered(allBooks);
    setFiltered(
      allBooks.filter(
        b =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.genre.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      )
    );
  };

  return (
    <div className={`min-h-screen font-['Outfit'] ${darkMode ? 'bg-[#050506] text-white' : 'bg-[#f5f7fa] text-gray-900'}`}>
      <Suspense fallback={<div className="h-20" />}>
        <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode(v => !v)} navLinks={navLinks} logoText="free-books-portal" />
      </Suspense>

      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Search Results</h1>
          <p className="text-lg md:text-xl text-gray-400 mb-8">
            {query ? `Showing ${filtered.length} books for "${query}"` : 'Explore our entire collection'}
          </p>
          <Suspense fallback={<div className="h-14" />}>
            <SearchBar onSearch={handleSearch} placeholder="Search by title, author, genre, or category..." />
          </Suspense>
        </motion.div>

        <Suspense fallback={<div className="flex justify-center p-8"><Icon name="Loader" className="w-8 h-8 animate-spin text-[#5E6AD2]" /></div>}>
          {filtered.length ? (
            <BookGrid books={filtered} onBookClick={b => {}} />
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <Icon name="SearchX" className="w-16 h-16 mx-auto mb-4 text-gray-600" />
              <h2 className="text-2xl font-semibold mb-2">No books found</h2>
              <p className="text-gray-400">Try adjusting your search terms or browse all books.</p>
              <Link to="/browse" className="inline-block mt-6 px-6 py-3 rounded-2xl bg-[#5E6AD2] text-white hover:bg-[#4a58c0] transition-colors duration-300">
                Browse All Books
              </Link>
            </motion.div>
          )}
        </Suspense>
      </main>

      <Suspense fallback={<div className="h-64" />}>
        <Footer footerLinks={footerLinks} />
      </Suspense>
    </div>
  );
}