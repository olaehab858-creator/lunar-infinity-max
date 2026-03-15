import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BookDetailInfo from '../components/BookDetailInfo';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  productName: () => faker.commerce?.productName?.() || 'Sample Book',
  productDescription: () => faker.commerce?.productDescription?.() || 'A great book for reading.',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 200, max: 600 }) => faker.number?.int?.(options) || 300,
  sentence: () => faker.lorem?.sentence?.() || 'Lorem ipsum dolor sit amet.',
  paragraphs: (count = 3) => faker.lorem?.paragraphs?.(count) || 'Lorem ipsum dolor sit amet.',
};

const generateMockBook = (id) => ({
  id,
  title: fake.productName(),
  author: fake.fullName(),
  coverImage: 'https://images.pexels.com/photos/1989704/pexels-photo-1989704.jpeg',
  genre: ['Fiction', 'Mystery', 'Romance', 'SciFi', 'Fantasy'][fake.int({ min: 0, max: 4 })],
  category: ['Novel', 'Short Story', 'Essay'][fake.int({ min: 0, max: 2 })],
  description: fake.paragraphs(4),
  formats: [
    { type: 'PDF', size: `${fake.int({ min: 1, max: 5 })} MB` },
    { type: 'EPUB', size: `${fake.int({ min: 1, max: 4 })} MB` }
  ],
  publishedYear: fake.int({ min: 2010, max: 2023 }),
  pages: fake.int({ min: 150, max: 500 }),
  language: 'English',
  fileSize: `${fake.int({ min: 1, max: 5 })} MB`,
  downloadCount: fake.int({ min: 1000, max: 50000 }),
  rating: (Math.random() * 2 + 3).toFixed(1),
});

const DownloadButton = ({ format, url, onClick }) => (
  <motion.button
    onClick={onClick}
    className="group relative w-full bg-gradient-to-r from-[#5E6AD2] to-[#7B4DDB] hover:from-[#7B4DDB] hover:to-[#5E6AD2] text-white font-semibold py-4 px-6 rounded-2xl shadow-lg shadow-[#5E6AD2]/20 hover:shadow-xl hover:shadow-[#5E6AD2]/30 transition-all duration-300 active:scale-95"
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    <div className="flex items-center justify-center gap-3">
      <Icon name={format === 'PDF' ? 'FileText' : 'BookOpen'} className="w-5 h-5" />
      <span>Download {format}</span>
      <Icon name="Download" className="w-4 h-4" />
    </div>
  </motion.button>
);

export default function BookDetail() {
  const { id } = useParams();
  const book = generateMockBook(id);

  const handleDownload = (format) => {
    const link = document.createElement('a');
    link.href = book.formats.find(f => f.type === format.toUpperCase())?.url || '#';
    link.download = `${book.title}.${format.toLowerCase()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Outfit']">
      <Header darkMode={true} onToggleDarkMode={() => {}} navLinks={navLinks} logoText="free-books-portal" />
      
      <main>
        <BookDetailInfo book={book} />
        
        <section className="container mx-auto px-4 md:px-6 pb-12 md:pb-24">
          <motion.div
            className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {book.formats?.map((format, index) => (
              <DownloadButton
                key={index}
                format={format.type}
                url={format.url}
                onClick={() => handleDownload(format.type)}
              />
            ))}
          </motion.div>
        </section>
      </main>

      <Footer footerLinks={footerLinks} />
    </div>
  );
}