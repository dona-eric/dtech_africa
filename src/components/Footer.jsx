// src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Mail, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 dark:bg-slate-950 text-gray-300 py-10 px-4 md:px-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Section 1: Informations sur l'entreprise */}
        <div>
          <h4 className="text-xl font-bold text-white mb-4">DTech-Africa</h4>
          <p className="text-sm">
            Créer des solutions numériques, innover et former la prochaine génération de leaders technologiques en Afrique.
          </p>
        </div>

        {/* Section 2: Liens de navigation */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Liens Utiles</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/services" className="hover:text-indigo-400 transition-colors">Services</Link></li>
            <li><Link to="/formations" className="hover:text-indigo-400 transition-colors">Formations</Link></li>
            <li><Link to="/portfolio" className="hover:text-indigo-400 transition-colors">Portfolio</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Section 3: Abonnement et réseaux sociaux */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Restons connectés</h4>
          <div className="flex gap-4 mb-6">
            <a href="https://www.linkedin.com/in/dtech-afric" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors">
              <Linkedin size={25} />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-white transition-colors">
              <Twitter size={25} />
            </a>
            <a href="mailto:contact@dtech-africa.com" aria-label="Email" className="hover:text-white transition-colors">
              <Mail size={25} />
            </a>
            <a href="https://www.github.com" target="_blank" rel="noopener noreferrer" aria-label="Github" className="hover:text-white transition-colors">
              <Github size={25} />
            </a>
          </div>
          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Votre email"
              className="w-full px-4 py-2 rounded-lg text-gray-900 border border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="w-full px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
            >
              S’abonner
            </button>
          </form>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-700 text-center text-sm">
        <span>© 2025 DTech-Africa. Tous droits réservés.</span>
      </div>
    </footer>
  );
}