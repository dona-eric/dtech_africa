// src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, Facebook, MapPin, Phone, Clock } from 'lucide-react';
import NewsletterForm from './NewsletterForm';

const CONTACT_EMAIL = import.meta.env.VITE_MAIL_TO;
const CONTACT_PHONE = import.meta.env.VITE_PHONE_NUMBER || '';
const CONTACT_ADDRESS = import.meta.env.VITE_ADRESS || 'Abomey-Calavi, Atlantique, Bénin';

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
              <a href={`mailto:${CONTACT_EMAIL}`} className="p-2 rounded-full bg-gray-800 hover:bg-red-500 transition-all duration-300 transform hover:-translate-y-1" aria-label="Email">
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
                <Link to="/insights" className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Insights & Ressources
                </Link>
              </li>
              <li>
                <Link to="/partenaires" className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Devenir partenaire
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
                <span className="text-gray-400 text-sm">{CONTACT_ADDRESS}</span>
              </li>
              <li className="flex items-center">
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors break-all">
                  <Mail className="w-5 h-5 text-indigo-400 mr-3 flex-shrink-0" />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-center">
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="flex items-center text-gray-400 hover:text-indigo-400 transition-colors">
                  <Phone className="w-5 h-5 text-indigo-400 mr-3 flex-shrink-0" />
                  {CONTACT_PHONE}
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
            <NewsletterForm
              className="space-y-3"
              inputClassName="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-white placeholder-gray-500 transition-all"
              buttonClassName="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900"
            />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm text-center md:text-left mb-4 md:mb-0">
              © {currentYear} DTech-Africa. Tous droits réservés.
            </p>
            <p className="text-gray-500 text-sm">
              Conçu et développé par l'équipe DTech-Africa
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}