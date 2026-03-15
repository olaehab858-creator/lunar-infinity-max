import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { faker } from '@faker-js/faker'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import CategoryList from '../components/CategoryList'
import BookGrid from '../components/BookGrid'

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle
  return <LucideIcon {...props} />
}

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  firstName: () => faker.person?.firstName?.() || 'John',
  lastName: () => faker.person?.lastName?.() || 'Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.() || '+1 000 000 0000',
  avatar: () => 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  jobTitle: () => faker.person?.jobTitle?.() || 'Professional',
  productName: () => faker.commerce?.productName?.() || 'Sample Product',
  productDescription: () => faker.commerce?.productDescription?.() || 'A great product for everyday use.',
  price: () => parseFloat(faker.commerce?.price?.() || '29.99'),
  department: () => faker.commerce?.department?.() || 'General',
  sentence: () => faker.lorem?.sentence?.() || 'Lorem ipsum dolor sit amet.',
  paragraph: () => faker.lorem?.paragraph?.() || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  paragraphs: (count = 3) => faker.lorem?.paragraphs?.(count) || 'Lorem ipsum dolor sit amet.',
  companyName: () => faker.company?.name?.() || 'Acme Inc.',
  catchPhrase: () => faker.company?.catchPhrase?.() || 'Innovative solutions for modern problems.',
  street: () => faker.location?.streetAddress?.() || '123 Main Street',
  city: () => faker.location?.city?.() || 'New York',
  state: () => faker.location?.state?.() || 'NY',
  zip: () => faker.location?.zipCode?.() || '10001',
  country: () => faker.location?.country?.() || 'United States',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 1000 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 1000),
  amount: () => faker.finance?.amount?.() || '100.00'
}

const generateMockBooks = (count = 20) => {
  const categories = ['Fiction', 'Mystery', 'Romance', 'SciFi', 'Fantasy', 'Biography', 'History', 'SelfHelp', 'Business', 'Health']
  const formats = ['PDF', 'EPUB']
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.productName(),
    author: fake.fullName(),
    coverImage: `img${fake.department().toLowerCase().replace(/\s+/g, '-')}-book-cover`,
    category: categories[Math.floor(Math.random() * categories.length)],
    description: fake.paragraph(),
    rating: (Math.random() * 2 + 3).toFixed(1),
    downloads: fake.int({ min: 100, max: 5000 }),
    formats
  }))
}

const generateMockCategories = () => {
  const cats = ['Fiction', 'Mystery', 'Romance', 'SciFi', 'Fantasy', 'Biography', 'History', 'SelfHelp', 'Business', 'Health', 'Cooking', 'Travel', 'Art', 'Music', 'Sports']
  return cats
}

export default function Category() {
  const { id } = useParams()
  const [darkMode, setDarkMode] = useState(true)
  const [books] = useState(() => generateMockBooks(40))
  const [categories] = useState(() => generateMockCategories())
  const [selectedCategory, setSelectedCategory] = useState(id || 'Fiction')

  useEffect(() => {
    if (id) setSelectedCategory(id)
  }, [id])

  const filteredBooks = books.filter(book => book.category === selectedCategory)

  const navLinks = [
    { route: '/', label: 'Home' },
    { route: '/browse', label: 'Browse' },
    { route: '/categories', label: 'Categories' },
    { route: '/about', label: 'About' }
  ]

  const footerLinks = [
    { route: '/', label: 'Home' },
    { route: '/browse', label: 'Browse' },
    { route: '/categories', label: 'Categories' },
    { route: '/about', label: 'About' }
  ]

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#050506]' : 'bg-[#f5f7fa]'} font-['Outfit']`}>
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        navLinks={navLinks}
        logoText="free-books-portal"
      />

      <main>
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 py-12 md:py-24"
        >
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              {selectedCategory}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-gray-300 text-lg max-w-2xl mx-auto"
            >
              Explore our curated collection of {filteredBooks.length} books in {selectedCategory}
            </motion.p>
          </div>

          <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-16"
          >
            {filteredBooks.length > 0 ? (
              <BookGrid books={filteredBooks} gridType="default" />
            ) : (
              <div className="text-center py-16">
                <Icon name="BookOpen" size={64} className="mx-auto text-gray-600 mb-4" />
                <p className="text-gray-400 text-lg">No books found in this category</p>
              </div>
            )}
          </motion.div>
        </motion.section>
      </main>

      <Footer footerLinks={footerLinks} />
    </div>
  )
}