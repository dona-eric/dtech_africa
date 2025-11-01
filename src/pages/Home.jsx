// pages/Home.jsx

import React from 'react';
import { motion } from 'framer-motion';

// Importation des sections comme composants
import HeroSection from '../components/HeroSection';
import ServicesShowcase from '../components/ServicesShowcase';
import ProjectsShowcase from '../components/PortfolioShowcase';
import Testimonials from '../components/Testimonials';
import CtaSection from '../components/CtaSection';

export default function Home() {
  return (
    <main className="scroll-smooth">
      {/* 1. Section Héros: Mettre en avant la mission et le CTA */}
      <HeroSection />

      {/* 2. Vitrine des Services: Présenter les offres principales */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 md:py-24 bg-white dark:bg-slate-900"
      >
        <ServicesShowcase />
      </motion.section>

      {/* 3. Vitrine des Projets: Montrer le portfolio */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="py-16 md:py-24 bg-gray-50 dark:bg-slate-800"
      >
        <ProjectsShowcase />
      </motion.section>

      {/* 4. Témoignages: Bâtir la confiance */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="py-16 md:py-24 bg-white dark:bg-slate-900"
      >
        <Testimonials />
      </motion.section>

      {/* 5. Appel à l'action final: Inciter au contact */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        viewport={{ once: true }}
        className="py-16 md:py-24 bg-indigo-600"
      >
        <CtaSection />
      </motion.section>
    </main>
  );
}