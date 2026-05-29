/**
 * BookCard – Animated card component for displaying a book.
 * Shows cover placeholder, title, author, genre, rating, and optional similarity score.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { IoStar, IoBookOutline } from 'react-icons/io5';
import { fetchBookCover } from '../services/api';

/**
 * Generate a deterministic gradient based on the book title for visual variety.
 */
function coverGradient(title = '') {
  const gradients = [
    'from-indigo-600 via-purple-600 to-pink-500',
    'from-blue-600 via-cyan-500 to-teal-400',
    'from-violet-600 via-fuchsia-500 to-rose-400',
    'from-emerald-600 via-teal-500 to-cyan-400',
    'from-amber-500 via-orange-500 to-red-500',
    'from-sky-600 via-blue-500 to-indigo-500',
    'from-rose-500 via-pink-500 to-purple-500',
    'from-teal-500 via-emerald-400 to-lime-400',
  ];
  const idx = title.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % gradients.length;
  return gradients[idx];
}

export default function BookCard({ book, index = 0, showScore = false }) {
  const navigate = useNavigate();
  const [coverUrl, setCoverUrl] = useState(null);

  useEffect(() => {
    let isMounted = true;
    if (book?.title) {
      fetchBookCover(book.title, book.author).then(url => {
        if (isMounted && url) {
          setCoverUrl(url);
        }
      });
    }
    return () => { isMounted = false };
  }, [book.title, book.author]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      onClick={() => navigate(`/book/${book.id}`)}
      className="group cursor-pointer"
    >
      <div className="relative bg-dark-900/60 border border-white/5 rounded-2xl overflow-hidden hover:border-primary-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/10">

        {/* Cover placeholder / Image */}
        <div className={`relative h-48 bg-gradient-to-br ${coverGradient(book.title)} flex items-center justify-center overflow-hidden`}>
          {/* Decorative circles */}
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
          <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/10" />

          {coverUrl ? (
            <motion.img 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              src={coverUrl} 
              alt={book.title} 
              className="absolute inset-0 w-full h-full object-cover shadow-inner group-hover:scale-105 transition-transform duration-500" 
            />
          ) : (
            <IoBookOutline className="text-white/30 text-6xl group-hover:scale-110 transition-transform duration-300" />
          )}

          {/* Similarity score badge */}
          {showScore && book.similarity_score !== undefined && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-dark-950/80 backdrop-blur-sm text-xs font-semibold text-primary-300 border border-primary-500/30">
              {(book.similarity_score * 100).toFixed(1)}% match
            </div>
          )}

          {/* Rating badge */}
          {book.rating > 0 && (
            <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-dark-950/80 backdrop-blur-sm text-xs font-medium text-amber-400">
              <IoStar size={12} />
              {book.rating.toFixed(1)}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4 space-y-2">
          <h3 className="font-display font-semibold text-white text-sm leading-snug line-clamp-2 group-hover:text-primary-300 transition-colors">
            {book.title}
          </h3>
          <p className="text-dark-400 text-xs truncate">{book.author}</p>

          <div className="flex items-center gap-2 flex-wrap">
            {book.genre && (
              <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
                {book.genre}
              </span>
            )}
            {book.sub_genre && (
              <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                {book.sub_genre}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
