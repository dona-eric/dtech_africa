// pages/NotFound.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Mail } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta({ title: 'Page introuvable', path: '/404', noindex: true });

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 py-24 bg-white dark:bg-slate-900">
      <div className="text-center max-w-lg">
        <p className="text-7xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-4">404</p>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Cette page n'existe pas</h1>
        <p className="text-slate-600 dark:text-slate-300 mb-10">
          Le lien est peut-être erroné ou la page a été déplacée. Revenez à l'accueil ou contactez-nous.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition">
            <Home size={18} /> Retour à l'accueil
          </Link>
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-semibold rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            <Mail size={18} /> Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}
