/**
 * BOOKRECOM – Main App Component
 * Sets up routing, navigation, and page transitions.
 */

import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import BookDetailPage from './pages/BookDetailPage';
import AboutPage from './pages/AboutPage';

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-dark-950">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Animated page transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/book/:bookId" element={<BookDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />

      {/* Scroll-to-top button */}
      <ScrollToTop />
    </div>
  );
}

export default App;
