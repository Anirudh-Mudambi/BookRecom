/**
 * HomePage – Landing page with Hero, Statistics, Featured Books,
 * and Recommendation Workflow sections.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  IoSearch, IoBookOutline, IoPeopleOutline,
  IoGridOutline, IoArrowForward, IoSparkles,
} from 'react-icons/io5';
import BookCard from '../components/BookCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { getStats, getFeaturedBooks } from '../services/api';

/* ------------------------------------------------------------------ */
/* Animation variants                                                  */
/* ------------------------------------------------------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ------------------------------------------------------------------ */
/* Workflow steps                                                      */
/* ------------------------------------------------------------------ */
const workflowSteps = [
  { label: 'Dataset', icon: '📊', desc: 'Load raw book data' },
  { label: 'Data Cleaning', icon: '🧹', desc: 'Handle missing values' },
  { label: 'TF-IDF Processing', icon: '🔤', desc: 'Vectorise text features' },
  { label: 'Cosine Similarity', icon: '📐', desc: 'Compute similarity matrix' },
  { label: 'Content-Based Filtering', icon: '🎯', desc: 'Rank by relevance' },
  { label: 'Book Recommendations', icon: '📚', desc: 'Serve top-N results' },
];

/* ================================================================== */
export default function HomePage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const [s, f] = await Promise.all([getStats(), getFeaturedBooks(12)]);
        setStats(s);
        setFeatured(f);
      } catch (e) {
        console.error('Failed to load home data', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  /* ---------------------------------------------------------------- */
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ============================================================
          HERO SECTION
          ============================================================ */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden animated-gradient">
        {/* Decorative orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary-600/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-purple-600/20 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary-500/5 blur-[200px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          {/* Badge */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light text-xs font-medium text-primary-300 mb-8"
          >
            <IoSparkles /> AI-Powered Recommendations
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={fadeUp} initial="hidden" animate="visible" custom={1}
            className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-6"
          >
            <span className="text-white">BOOK</span>
            <span className="gradient-text">RECOM</span>
          </motion.h1>

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={2}
            className="text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto mb-4 font-light"
          >
            AI-Based Library Book Recommendation System — Discover your next great
            read using Content-Based Filtering, TF-IDF Vectorization &amp; Cosine Similarity.
          </motion.p>

          {/* Developer info */}
          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={2.5}
            className="text-xs text-dark-500 mb-10"
          >
            Developed by <span className="text-dark-400 font-medium">Anirudh M</span> &nbsp;|&nbsp; Contact: 9740875873
          </motion.p>

          {/* Search bar */}
          <motion.form
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
            onSubmit={handleSearch}
            className="relative max-w-xl mx-auto mb-8"
          >
            <div className="flex items-center glass rounded-2xl overflow-hidden pr-2 focus-within:ring-2 focus-within:ring-primary-500/40 transition">
              <IoSearch className="ml-5 text-dark-400 text-lg flex-shrink-0" />
              <input
                type="text"
                placeholder="Search by title, author, genre…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent px-4 py-4 text-sm text-white placeholder-dark-500 outline-none"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-purple-600 text-white text-sm font-semibold hover:from-primary-500 hover:to-purple-500 transition-all shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40"
              >
                Search
              </button>
            </div>
          </motion.form>

          {/* CTA */}
          <motion.button
            variants={fadeUp} initial="hidden" animate="visible" custom={4}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/search')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-white hover:bg-white/10 transition"
          >
            Explore Library <IoArrowForward />
          </motion.button>
        </div>
      </section>

      {/* ============================================================
          STATISTICS SECTION
          ============================================================ */}
      <section className="relative -mt-16 z-20 max-w-5xl mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {[
            { label: 'Total Books', value: stats?.total_books ?? '—', icon: <IoBookOutline />, color: 'from-primary-600 to-indigo-600' },
            { label: 'Total Authors', value: stats?.total_authors ?? '—', icon: <IoPeopleOutline />, color: 'from-purple-600 to-fuchsia-600' },
            { label: 'Total Genres', value: stats?.total_genres ?? '—', icon: <IoGridOutline />, color: 'from-pink-600 to-rose-600' },
          ].map((card, i) => (
            <motion.div
              key={card.label}
              variants={fadeUp}
              custom={i}
              className="glass rounded-2xl p-6 flex items-center gap-5 hover:border-primary-500/30 transition-all group"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-105 transition-transform`}>
                {card.icon}
              </div>
              <div>
                <p className="font-display font-bold text-3xl text-white">{card.value}</p>
                <p className="text-dark-400 text-sm">{card.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ============================================================
          FEATURED BOOKS
          ============================================================ */}
      <section className="max-w-7xl mx-auto px-4 mt-24">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-3">
            Featured <span className="gradient-text">Books</span>
          </h2>
          <p className="text-dark-400 max-w-lg mx-auto">
            Hand-picked popular titles from our collection — click any card to see AI-powered recommendations.
          </p>
        </motion.div>

        {loading ? (
          <LoadingSkeleton count={8} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featured.map((book, i) => (
              <BookCard key={book.id} book={book} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* ============================================================
          RECOMMENDATION WORKFLOW
          ============================================================ */}
      <section className="max-w-5xl mx-auto px-4 mt-28 mb-12">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-3">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-dark-400 max-w-lg mx-auto">
            Our AI pipeline transforms raw data into personalised book recommendations in six steps.
          </p>
        </motion.div>

        <div className="relative flex flex-col items-center gap-2">
          {workflowSteps.map((step, i) => (
            <React.Fragment key={step.label}>
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="glass rounded-2xl px-6 py-4 w-full max-w-md flex items-center gap-4 hover:border-primary-500/30 hover:glow transition-all"
              >
                <span className="text-3xl">{step.icon}</span>
                <div>
                  <h4 className="font-display font-semibold text-white text-sm">{step.label}</h4>
                  <p className="text-dark-400 text-xs">{step.desc}</p>
                </div>
              </motion.div>

              {/* Arrow connector */}
              {i < workflowSteps.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 + 0.1, duration: 0.3 }}
                  className="w-0.5 h-6 bg-gradient-to-b from-primary-500 to-purple-500 rounded-full origin-top"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
