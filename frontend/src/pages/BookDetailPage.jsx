/**
 * BookDetailPage – Full book details with similar books recommendations.
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  IoStar, IoBookOutline, IoCalendarOutline,
  IoLanguageOutline, IoPeopleOutline, IoSparkles,
  IoLayersOutline, IoDocumentTextOutline,
} from 'react-icons/io5';
import BookCard from '../components/BookCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { getBookDetails, getRecommendations, fetchBookCover } from '../services/api';

/* ------------------------------------------------------------------ */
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

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

/* ================================================================== */
export default function BookDetailPage() {
  const { bookId } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recsLoading, setRecsLoading] = useState(true);
  const [coverUrl, setCoverUrl] = useState(null);

  useEffect(() => {
    let isMounted = true;
    window.scrollTo({ top: 0 });
    (async () => {
      setLoading(true);
      setRecsLoading(true);
      setCoverUrl(null); // Reset cover
      try {
        const [b, r] = await Promise.all([
          getBookDetails(bookId),
          getRecommendations(bookId, 10),
        ]);
        if (isMounted) {
          setBook(b);
          setRecs(r.recommendations || []);
          // Fetch cover in background
          fetchBookCover(b.title, b.author).then(url => {
            if (isMounted && url) setCoverUrl(url);
          });
        }
      } catch (e) {
        console.error(e);
      } finally {
        if (isMounted) {
          setLoading(false);
          setRecsLoading(false);
        }
      }
    })();
    return () => { isMounted = false };
  }, [bookId]);

  if (loading) {
    return (
      <div className="pt-28 pb-16 max-w-7xl mx-auto px-4">
        <LoadingSkeleton count={1} />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="pt-28 pb-16 max-w-4xl mx-auto px-4 text-center">
        <IoBookOutline className="mx-auto text-6xl text-dark-600 mb-4" />
        <h2 className="font-display text-2xl font-bold text-dark-400 mb-2">Book not found</h2>
        <p className="text-dark-500 mb-6">The book you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate('/search')}
          className="px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-500 transition"
        >
          Back to Search
        </button>
      </div>
    );
  }

  /* Metadata badges */
  const metaItems = [
    { icon: <IoPeopleOutline />, label: 'Author', value: book.author },
    { icon: <IoLayersOutline />, label: 'Genre', value: `${book.genre}${book.sub_genre ? ' / ' + book.sub_genre : ''}` },
    { icon: <IoCalendarOutline />, label: 'Published', value: book.year || '—' },
    { icon: <IoLanguageOutline />, label: 'Language', value: book.language || '—' },
    { icon: <IoDocumentTextOutline />, label: 'Pages', value: book.pages || '—' },
    { icon: <IoStar />, label: 'Rating', value: book.rating ? `${book.rating.toFixed(1)} / 5` : '—' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 pb-16"
    >
      {/* Hero banner */}
      <div className={`relative h-64 md:h-80 bg-gradient-to-br ${coverGradient(book.title)} overflow-hidden`}>
        {coverUrl && (
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 mix-blend-overlay"
            style={{ backgroundImage: `url(${coverUrl})` }}
          />
        )}
        <div className="absolute inset-0 bg-dark-950/60 backdrop-blur-sm" />
        <div className="absolute -top-10 -right-10 w-60 h-60 rounded-full bg-white/5" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-white/5" />
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 -mt-24 relative z-10">
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible" custom={0}
          className="glass rounded-2xl p-6 md:p-10"
        >
          {/* Title & badges */}
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            {/* Mini cover */}
            <div className={`w-28 h-40 md:w-40 md:h-56 rounded-xl bg-gradient-to-br ${coverGradient(book.title)} flex items-center justify-center flex-shrink-0 shadow-xl overflow-hidden relative`}>
              {coverUrl ? (
                <motion.img 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  src={coverUrl} 
                  alt={book.title} 
                  className="absolute inset-0 w-full h-full object-cover" 
                />
              ) : (
                <IoBookOutline className="text-white/40 text-4xl md:text-6xl" />
              )}
            </div>

            <div className="flex-1">
              <h1 className="font-display font-bold text-2xl md:text-3xl text-white mb-2">
                {book.title}
              </h1>
              <p className="text-primary-400 font-medium mb-4">{book.author}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {book.genre && (
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary-500/15 text-primary-300 border border-primary-500/20">
                    {book.genre}
                  </span>
                )}
                {book.sub_genre && (
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/20">
                    {book.sub_genre}
                  </span>
                )}
                {book.availability && (
                  <span className={`px-3 py-1 text-xs font-medium rounded-full
                    ${book.availability === 'Available'
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/20'
                      : 'bg-amber-500/15 text-amber-300 border border-amber-500/20'}`}>
                    {book.availability}
                  </span>
                )}
                {book.age_group && (
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/20">
                    {book.age_group}
                  </span>
                )}
              </div>

              {/* Metadata grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {metaItems.map(m => (
                  <div key={m.label} className="flex items-center gap-2 text-sm">
                    <span className="text-primary-400">{m.icon}</span>
                    <div>
                      <p className="text-dark-500 text-xs">{m.label}</p>
                      <p className="text-white font-medium">{m.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          {book.description && (
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1} className="mt-8">
              <h3 className="font-display font-semibold text-lg text-white mb-3">Description</h3>
              <p className="text-dark-300 text-sm leading-relaxed">{book.description}</p>
            </motion.div>
          )}

          {/* Keywords */}
          {book.keywords && (
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2} className="mt-6">
              <h3 className="font-display font-semibold text-sm text-dark-400 mb-2">Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {book.keywords.split(',').map(kw => kw.trim()).filter(Boolean).map(kw => (
                  <span key={kw} className="px-2.5 py-1 text-xs rounded-lg bg-white/5 text-dark-400 border border-white/5">
                    {kw}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Similar Books */}
        <motion.section
          variants={fadeUp} initial="hidden" animate="visible" custom={3}
          className="mt-14"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white">
              <IoSparkles size={20} />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-white">Similar Books</h2>
              <p className="text-dark-400 text-sm">AI-powered recommendations based on content similarity</p>
            </div>
          </div>

          {recsLoading ? (
            <LoadingSkeleton count={5} />
          ) : recs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {recs.map((r, i) => (
                <BookCard key={r.id} book={r} index={i} showScore />
              ))}
            </div>
          ) : (
            <p className="text-dark-500 text-sm">No similar books found.</p>
          )}
        </motion.section>
      </div>
    </motion.div>
  );
}
