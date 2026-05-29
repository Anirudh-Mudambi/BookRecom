/**
 * AboutPage – Developer information, project details, and tech stack.
 */

import React from 'react';
import { motion } from 'framer-motion';
import {
  IoPersonOutline, IoCodeSlashOutline, IoServerOutline,
  IoColorPaletteOutline, IoBulbOutline, IoRocketOutline,
} from 'react-icons/io5';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const techStack = [
  {
    category: 'Frontend',
    icon: <IoColorPaletteOutline />,
    color: 'from-primary-500 to-indigo-500',
    items: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Axios', 'React Router'],
  },
  {
    category: 'Backend',
    icon: <IoServerOutline />,
    color: 'from-purple-500 to-fuchsia-500',
    items: ['Python FastAPI', 'Pandas', 'Scikit-learn', 'TF-IDF Vectorizer', 'Cosine Similarity'],
  },
  {
    category: 'Tools & Dev',
    icon: <IoCodeSlashOutline />,
    color: 'from-pink-500 to-rose-500',
    items: ['Vite', 'Node.js', 'Git', 'VS Code', 'REST APIs'],
  },
];

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="pt-24 pb-16 min-h-screen"
    >
      <div className="max-w-4xl mx-auto px-4">

        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0} className="text-center mb-14">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-3">
            About <span className="gradient-text">Developer</span>
          </h1>
          <p className="text-dark-400 max-w-lg mx-auto">
            Meet the developer behind BOOKRECOM and explore the technology stack.
          </p>
        </motion.div>

        {/* Developer Card */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible" custom={1}
          className="glass rounded-2xl p-8 md:p-10 mb-12"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-xl shadow-primary-500/20">
              <IoPersonOutline className="text-white text-4xl" />
            </div>

            <div>
              <h2 className="font-display font-bold text-2xl text-white mb-1">Anirudh M</h2>
              <p className="text-primary-400 font-medium mb-4">Developer &amp; Creator</p>

              <div className="space-y-2 text-sm text-dark-300">
                <p><span className="text-dark-500">Project:</span> BOOKRECOM – AI-Based Library Book Recommendation System</p>
                <p><span className="text-dark-500">Contact:</span> 9740875873</p>
                <p><span className="text-dark-500">Role:</span> Full-Stack Developer</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/5">
            <h3 className="font-display font-semibold text-lg text-white mb-3 flex items-center gap-2">
              <IoBulbOutline className="text-primary-400" /> Project Overview
            </h3>
            <p className="text-dark-300 text-sm leading-relaxed">
              BOOKRECOM is an AI-Based Library Book Recommendation System that leverages
              Content-Based Filtering to suggest books. The system uses TF-IDF (Term Frequency–Inverse
              Document Frequency) Vectorization to convert book metadata into numerical features and
              computes Cosine Similarity to identify and rank the most relevant recommendations.
              This project demonstrates practical applications of Natural Language Processing
              and Machine Learning in a modern, responsive web interface.
            </p>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2} className="mb-12">
          <h2 className="font-display font-bold text-2xl text-white mb-8 text-center flex items-center justify-center gap-2">
            <IoRocketOutline className="text-primary-400" /> Technology Stack
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {techStack.map((group, gi) => (
              <motion.div
                key={group.category}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={gi}
                className="glass rounded-2xl p-6 hover:border-primary-500/30 transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center text-white text-xl mb-4 shadow-lg group-hover:scale-105 transition-transform`}>
                  {group.icon}
                </div>
                <h3 className="font-display font-semibold text-white mb-3">{group.category}</h3>
                <ul className="space-y-2">
                  {group.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-dark-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* How It Works Summary */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible"
          viewport={{ once: true }} custom={3}
          className="glass rounded-2xl p-8 text-center"
        >
          <h3 className="font-display font-semibold text-xl text-white mb-4">
            How the Recommendation Engine Works
          </h3>
          <p className="text-dark-300 text-sm leading-relaxed max-w-2xl mx-auto">
            The system combines book titles, authors, genres, sub-genres, descriptions, and keywords
            into a unified text feature. A TF-IDF Vectorizer transforms this text into numerical vectors,
            and Cosine Similarity measures the angular distance between vectors. Books with high cosine
            similarity scores share common themes, authors, or subjects — making them ideal recommendations.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
