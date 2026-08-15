// src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Mail, Facebook, MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-gray-300 pt-16 pb-8 px-4 md:px-8">
      <div className="container mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-600 bg-clip-text text-transparent">
                DTech-Africa
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Innovation et excellence technologique au service du développement de l'Afrique. 
              Nous transformons les idées en solutions numériques performantes.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/company/dtech-africa" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition-all duration-300 transform hover:-translate-y-1" aria-label="LinkedIn">
                <Linkedin size={20} className="text-gray-300" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-gray-800 hover:bg-sky-500 transition-all duration-300 transform hover:-translate-y-1" aria-label="Twitter">
                <Twitter size={20} className="text-gray-300" />
              </a>
              <a href="mailto:dtech.afrik@gmail.com" className="p-2 rounded-full bg-gray-800 hover:bg-red-500 transition-all duration-300 transform hover:-translate-y-1" aria-label="Email">
                <Mail size={20} className="text-gray-300" />
              </a>
              <a href="https://www.facebook.com/dtech.afrik" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-gray-800 hover:bg-blue-600 transition-all duration-300 transform hover:-translate-y-1" aria-label="Facebook">
                <Facebook size={20} className="text-gray-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 pb-2 border-b border-gray-700">Liens Rapides</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/services" className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Nos Services
                </Link>
              </li>
              <li>
                <Link to="/formations" className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Formations
                </Link>
              </li>
              <li>
                <Link to="/projects" className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Nos Réalisations
                </Link>
              </li>
              <li>
                <Link to="/blog" className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Contactez-nous
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 pb-2 border-b border-gray-700">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-indigo-400 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-400 text-sm">Atlantique, Abomey-Calavi, Bénin</span>
              </li>
              <li className="flex items-center">
                <a href="mailto:dtech.afrik@gmail.com" className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors">
                  <Mail className="w-5 h-5 text-indigo-400 mr-3 flex-shrink-0" />
                  contact@dtech-africa.com
                </a>
              </li>
              <li className="flex items-center">
                <a href="tel:+22941730240" className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors">
                  <Phone className="w-5 h-5 text-indigo-400 mr-3 flex-shrink-0" />
                  +229 01 41 73 02 40
                </a>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 text-indigo-400 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-400 text-sm">Lun - Ven: 9h00 - 18h00</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 pb-2 border-b border-gray-700">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Abonnez-vous à notre newsletter pour recevoir les dernières actualités et offres spéciales.
            </p>
            <form className="space-y-3">
              <div>
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-white placeholder-gray-500 transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900"
              >
                S'inscrire
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm text-center md:text-left mb-4 md:mb-0">
              © {currentYear} DTech-Africa. Tous droits réservés.
            </p>
            <div className="flex space-x-6">
              <Link to="/mentions-legales" className="text-gray-500 hover:text-indigo-400 text-sm transition-colors">
                Mentions légales
              </Link>
              <Link to="/confidentialite" className="text-gray-500 hover:text-indigo-400 text-sm transition-colors">
                Politique de confidentialité
              </Link>
              <Link to="/cookies" className="text-gray-500 hover:text-indigo-400 text-sm transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}