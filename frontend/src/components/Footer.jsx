/**
 * Footer – Professional footer with developer info and links.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/5">
      {/* Gradient glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center font-display font-bold text-white">
                B
              </div>
              <span className="font-display font-bold text-lg">
                <span className="text-white">BOOK</span>
                <span className="gradient-text">RECOM</span>
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed">
              AI-Based Library Book Recommendation System using Content-Based Filtering,
              TF-IDF Vectorization, and Cosine Similarity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { name: 'Home', path: '/' },
                { name: 'Search Books', path: '/search' },
                { name: 'About Developer', path: '/about' },
              ].map(l => (
                <li key={l.path}>
                  <Link to={l.path} className="text-dark-400 hover:text-primary-400 transition">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer Info */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Developer</h4>
            <ul className="space-y-2 text-sm text-dark-400">
              <li>Anirudh M</li>
              <li>Contact: 9740875873</li>
              <li className="pt-1">
                <span className="text-dark-500 text-xs">React · FastAPI · Scikit-learn</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-dark-500">
          <span>© 2026 BOOKRECOM. All rights reserved.</span>
          <span>Developed by Anirudh M | Contact: 9740875873</span>
        </div>
      </div>
    </footer>
  );
}
