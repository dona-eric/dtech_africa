// src/App.jsx

import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

// Importation des composants de structure
import Nav from './components/Nav';
import Footer from './components/Footer';

// Lazy loading des pages pour une performance optimale
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Formations = lazy(() => import('./pages/Formations'));
const Projects = lazy(() => import('./pages/Projects'));
const Insights = lazy(() => import('./pages/Insights')); // Nouvelle page
const Contact = lazy(() => import('./pages/Contact'));

// Le composant principal de l'application Dtech Africa
export default function App() {
  return (
      <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 dark:bg-slate-900 dark:text-gray-50">
        
        {/* Navigation principale */}
        <Nav />

        {/* Contenu principal, s'étirant pour occuper l'espace restant */}
        <main className="flex-1 pt-20">
          <Suspense fallback={
            <div className="flex justify-center items-center h-screen">
              <div className="text-xl text-indigo-600 dark:text-indigo-400">Chargement...</div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/formations" element={<Formations />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/insights" element={<Insights />} /> {/* Route pour la nouvelle page */}
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home/>} />
            </Routes>
          </Suspense>
        </main>

        {/* Pied de page */}
        <Footer />
        
      </div>
  );
}