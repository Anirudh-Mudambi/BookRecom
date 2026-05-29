/**
 * SearchPage – Full search & genre filtering page with autocomplete,
 * recommendations display, and genre sidebar.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IoSearch, IoClose, IoFilter, IoChevronDown,
  IoSparkles, IoBookOutline,
} from 'react-icons/io5';
import BookCard from '../components/BookCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import {
  searchBooks, getSuggestions, filterBooks,
  getStats, getRecommendations,
} from '../services/api';

/* ------------------------------------------------------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/* ================================================================== */
export default function SearchPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const recsRef = useRef(null);

  /* State */
  const [query, setQuery] = useState(params.get('q') || '');
  const [results, setResults] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [genres, setGenres] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [genreOpen, setGenreOpen] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [recsLoading, setRecsLoading] = useState(false);
  const [recsFor, setRecsFor] = useState('');
  const [noResults, setNoResults] = useState(false);

  const suggestTimer = useRef(null);

  /* Fetch genre list on mount */
  useEffect(() => {
    getStats().then(s => setGenres(s.genres || [])).catch(() => {});
  }, []);

  /* Auto-search from URL query param */
  useEffect(() => {
    const q = params.get('q');
    if (q) { setQuery(q); doSearch(q); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  /* Search */
  const doSearch = useCallback(async (q) => {
    if (!q.trim()) return;
    setLoading(true);
    setNoResults(false);
    setRecommendations([]);
    try {
      const data = await searchBooks(q, 40);
      setResults(data.results || []);
      setNoResults((data.results || []).length === 0);
    } catch { setResults([]); setNoResults(true); }
    finally { setLoading(false); }
  }, []);

  /* Genre filter */
  const applyGenreFilter = useCallback(async (selected) => {
    setLoading(true);
    setNoResults(false);
    setRecommendations([]);
    try {
      const data = await filterBooks(selected, 60);
      setResults(data.results || []);
      setNoResults((data.results || []).length === 0);
    } catch { setResults([]); }
    finally { setLoading(false); }
  }, []);

  /* Suggestions */
  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(suggestTimer.current);
    if (val.length >= 2) {
      suggestTimer.current = setTimeout(async () => {
        try {
          const data = await getSuggestions(val);
          setSuggestions(data || []);
          setShowSuggestions(true);
        } catch { setSuggestions([]); }
      }, 250);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    setSelectedGenres([]);
    doSearch(query);
  };

  const pickSuggestion = (s) => {
    setQuery(s.title);
    setShowSuggestions(false);
    doSearch(s.title);
  };

  const clearSearch = () => {
    setQuery(''); setResults([]); setSuggestions([]);
    setShowSuggestions(false); setNoResults(false);
    setRecommendations([]);
  };

  /* Genre toggle */
  const toggleGenre = (g) => {
    const next = selectedGenres.includes(g)
      ? selectedGenres.filter(x => x !== g)
      : [...selectedGenres, g];
    setSelectedGenres(next);
    if (next.length) applyGenreFilter(next);
    else { setResults([]); setNoResults(false); }
  };

  const clearGenres = () => { setSelectedGenres([]); setResults([]); setNoResults(false); };

  /* Get recommendations for a book */
  const fetchRecs = async (book) => {
    setRecsLoading(true);
    setRecsFor(book.title);
    try {
      const data = await getRecommendations(book.id, 10);
      setRecommendations(data.recommendations || []);
    } catch { setRecommendations([]); }
    finally { setRecsLoading(false); }
    // Smooth-scroll to recommendations
    setTimeout(() => recsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
  };

  /* ---------------------------------------------------------------- */
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="pt-24 pb-16 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="text-center mb-10">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-3">
            Search &amp; <span className="gradient-text">Discover</span>
          </h1>
          <p className="text-dark-400 max-w-lg mx-auto text-sm">
            Search by title, author, genre, or keyword — then get AI-powered recommendations.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.form
          variants={fadeUp} initial="hidden" animate="visible"
          onSubmit={handleSubmit}
          className="relative max-w-2xl mx-auto mb-10"
        >
          <div className="flex items-center glass rounded-2xl overflow-hidden pr-2 focus-within:ring-2 focus-within:ring-primary-500/40 transition">
            <IoSearch className="ml-5 text-dark-400 text-lg flex-shrink-0" />
            <input
              type="text"
              placeholder="Search books, authors, genres…"
              value={query}
              onChange={handleInputChange}
              onFocus={() => suggestions.length && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              className="flex-1 bg-transparent px-4 py-4 text-sm text-white placeholder-dark-500 outline-none"
            />
            {query && (
              <button type="button" onClick={clearSearch} className="p-2 text-dark-500 hover:text-white transition">
                <IoClose size={18} />
              </button>
            )}
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-purple-600 text-white text-sm font-semibold hover:from-primary-500 hover:to-purple-500 transition-all"
            >
              Search
            </button>
          </div>

          {/* Suggestions dropdown */}
          <AnimatePresence>
            {showSuggestions && suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute top-full left-0 right-0 mt-2 glass rounded-xl overflow-hidden z-40"
              >
                {suggestions.map(s => (
                  <button
                    key={s.id}
                    type="button"
                    onMouseDown={() => pickSuggestion(s)}
                    className="w-full text-left px-5 py-3 hover:bg-white/5 transition flex items-center gap-3"
                  >
                    <IoBookOutline className="text-primary-400 flex-shrink-0" />
                    <div>
                      <p className="text-white text-sm font-medium">{s.title}</p>
                      <p className="text-dark-500 text-xs">{s.author}</p>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>

        {/* Genre Filter */}
        <div className="max-w-2xl mx-auto mb-10">
          <button
            onClick={() => setGenreOpen(!genreOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl glass-light text-sm text-dark-300 hover:text-white transition"
          >
            <IoFilter /> Filter by Genre
            <IoChevronDown className={`transition-transform ${genreOpen ? 'rotate-180' : ''}`} />
            {selectedGenres.length > 0 && (
              <span className="ml-1 px-2 py-0.5 rounded-full bg-primary-600 text-white text-xs">
                {selectedGenres.length}
              </span>
            )}
          </button>

          <AnimatePresence>
            {genreOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 glass rounded-xl p-4 overflow-hidden"
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-dark-300">Select genres</p>
                  {selectedGenres.length > 0 && (
                    <button onClick={clearGenres} className="text-xs text-primary-400 hover:text-primary-300 transition">
                      Clear all
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {genres.map(g => {
                    const active = selectedGenres.includes(g);
                    return (
                      <button
                        key={g}
                        onClick={() => toggleGenre(g)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                          ${active
                            ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
                            : 'bg-white/5 text-dark-400 hover:text-white hover:bg-white/10 border border-white/5'}`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results */}
        {loading ? (
          <LoadingSkeleton count={8} />
        ) : noResults ? (
          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="text-center py-20">
            <IoBookOutline className="mx-auto text-5xl text-dark-600 mb-4" />
            <h3 className="font-display font-semibold text-xl text-dark-400 mb-2">No books found</h3>
            <p className="text-dark-500 text-sm">Try a different search term or adjust your filters.</p>
          </motion.div>
        ) : results.length > 0 ? (
          <>
            <p className="text-dark-500 text-sm mb-6">{results.length} result{results.length !== 1 && 's'} found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {results.map((book, i) => (
                <div key={book.id} className="relative group">
                  <BookCard book={book} index={i} />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => { e.stopPropagation(); fetchRecs(book); }}
                    className="absolute top-3 right-3 z-10 p-2 rounded-full bg-dark-950/80 backdrop-blur-sm text-primary-400 hover:text-white hover:bg-primary-600 transition opacity-0 group-hover:opacity-100"
                    title="Get recommendations"
                  >
                    <IoSparkles size={16} />
                  </motion.button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="text-center py-20">
            <IoSearch className="mx-auto text-5xl text-dark-700 mb-4" />
            <h3 className="font-display font-semibold text-xl text-dark-500 mb-2">Start searching</h3>
            <p className="text-dark-600 text-sm">Enter a search term or select genres to discover books.</p>
          </motion.div>
        )}

        {/* Recommendations Section */}
        <div ref={recsRef}>
          {(recsLoading || recommendations.length > 0) && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-16 pt-12 border-t border-white/5"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white">
                  <IoSparkles size={20} />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl text-white">
                    AI Recommendations
                  </h2>
                  {recsFor && (
                    <p className="text-dark-400 text-sm">
                      Similar to <span className="text-primary-400 font-medium">"{recsFor}"</span>
                    </p>
                  )}
                </div>
              </div>

              {recsLoading ? (
                <LoadingSkeleton count={4} />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {recommendations.map((book, i) => (
                    <BookCard key={book.id} book={book} index={i} showScore />
                  ))}
                </div>
              )}
            </motion.section>
          )}
        </div>
      </div>
    </motion.div>
  );
}
