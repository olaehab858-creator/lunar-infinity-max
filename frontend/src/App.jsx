import { Routes, Route } from 'react-router-dom';
import BookDetail from './pages/BookDetail';
import SearchResults from './pages/SearchResults';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Category from './pages/Category';
import About from './pages/About';

function App() {
  return (
      <Routes>
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/categories/:id" element={<Category />} />
        <Route path="/about" element={<About />} />
      </Routes>
  );
}

export default App;
