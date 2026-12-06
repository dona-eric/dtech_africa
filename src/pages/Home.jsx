// pages/Home.jsx

import { Link } from "react-router-dom";
import React from 'react';
import { motion } from 'framer-motion';

// Importation des sections comme composants
import HeroSection from '../components/HeroSection';
import ServicesShowcase from '../components/ServicesShowcase';
import AboutSection from '../components/AboutSection';
import ProjectsShowcase from '../components/PortfolioShowcase';
import Testimonials from '../components/Testimonials';
import CtaSection from '../components/CtaSection';

import usePageMeta from '../hooks/usePageMeta';
export default function Home() {
  usePageMeta({ path: '/' });

  return (
    <main className="scroll-smooth bg-white dark:bg-slate-900">
      {/* 1. Section Héros */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-slate-900/50 dark:to-slate-900 -z-10"></div>
        <HeroSection />
      </div>

      {/* 2. Services */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-20 md:py-28 bg-white dark:bg-slate-900"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-200 to-transparent dark:via-indigo-900/30"></div>
        <ServicesShowcase />
      </motion.section>

      {/* 3. À propos / Philosophie */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <AboutSection />
      </motion.section>


      {/* 3. Projets */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-20 md:py-28 bg-slate-50 dark:bg-slate-800/50"
      >
        <div className="absolute inset-0 bg-grid-slate-100 dark:bg-grid-slate-800/50 [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0.6))] dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))] -z-0"></div>
        <div className="relative z-10">
          <ProjectsShowcase />
        </div>
      </motion.section>

      {/* 4. Témoignages */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-20 md:py-28 bg-white dark:bg-slate-900"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-200 to-transparent dark:via-indigo-900/30"></div>
        <Testimonials />
      </motion.section>

      {/* 5. Partenaires */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-20 md:py-28 bg-gradient-to-br from-indigo-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800/80"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-100/50 to-transparent dark:from-indigo-900/10 dark:to-transparent -z-10"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300 rounded-full mb-4">
              Partenariats
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Rejoignez notre réseau de partenaires
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Collaborez avec nous pour créer des solutions innovantes et atteindre de nouveaux sommets
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Visibilité accrue",
                description: "Bénéficiez d'une exposition privilégiée auprès de notre communauté et de nos clients"
              },
              {
                title: "Opportunités commerciales",
                description: "Accédez à des projets innovants et élargissez votre portefeuille clients"
              },
              {
                title: "Réseau professionnel",
                description: "Échangez avec des experts et développez votre réseau professionnel"
              }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + (index * 0.1) }}
                viewport={{ once: true }}
                className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-slate-700/50 hover:border-indigo-200 dark:hover:border-indigo-500/30"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-indigo-50 dark:from-indigo-900/30 dark:to-indigo-900/10 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link 
              to="/partenaires"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Devenir partenaire
              <svg className="w-4 h-4 ml-2 -mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* 6. CTA Final */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-20 md:py-28 bg-gradient-to-br from-indigo-600 to-indigo-700 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/10 to-indigo-600/30 -z-0"></div>
        <div className="relative z-10">
          <CtaSection />
        </div>
      </motion.section>
    </main>
  );
}