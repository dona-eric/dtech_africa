// components/HeroSection.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100 py-20 md:py-32">
      <div className="container mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight"
        >
          Accélérez votre <span className="text-indigo-600 dark:text-indigo-400">innovation</span> <br />avec nos solutions numériques.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8"
        >
          De la conception à la mise en œuvre, nous créons des solutions digitales sur mesure pour propulser votre entreprise vers l'avenir.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link
            to="/contact?sujet=projet"
            className="inline-block px-8 py-4 bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 transition transform hover:scale-105"
          >
            Commencez un projet avec nous
          </Link>
        </motion.div>
      </div>
    </section>
  );
}