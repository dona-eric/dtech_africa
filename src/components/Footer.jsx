// components/Footer.jsx
// Pied de page aux couleurs de la charte : aplat bleu roi, logo blanc et vague,
// comme sur les supports imprimés de l'entreprise.

import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, Facebook, MapPin, Phone, Clock } from 'lucide-react';
import NewsletterForm from './NewsletterForm';
import { NetworkMotif, Wave } from './ui/motion';

const CONTACT_EMAIL = import.meta.env.VITE_MAIL_TO;
const CONTACT_PHONE = import.meta.env.VITE_PHONE_NUMBER || '';
const CONTACT_ADDRESS = import.meta.env.VITE_ADRESS || 'Abomey-Calavi, Atlantique, Bénin';

const QUICK_LINKS = [
  { to: '/services', label: 'Nos Services' },
  { to: '/formations', label: 'Formations' },
  { to: '/projects', label: 'Nos Réalisations' },
  { to: '/insights', label: 'Insights & Ressources' },
  { to: '/partenaires', label: 'Devenir partenaire' },
  { to: '/contact', label: 'Contactez-nous' },
];

const socialClass =
  'p-2 rounded-full bg-white/10 text-white hover:bg-white hover:text-brand-600 transition-all duration-300 transform hover:-translate-y-1';
const headingClass = 'text-lg font-semibold text-white mb-6 pb-2 border-b border-white/20';
const linkClass = 'flex items-center text-brand-100 hover:text-white transition-colors';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative text-brand-100">
      {/* Vague de la charte graphique */}
      <Wave className="h-12 md:h-20 text-brand-600 -mb-px" />

      <div className="relative overflow-hidden bg-brand-600 pt-10 pb-8 px-4 md:px-8">
        <NetworkMotif className="absolute -right-10 -bottom-16 w-80 h-80 text-white/10" />

        <div className="container mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
            {/* Marque */}
            <div className="space-y-5">
              <Link to="/" className="inline-block" aria-label="DTech-Africa, accueil">
                {/* La charte impose une taille minimale de 120 px pour le logo */}
                <img src="/logo-white.png" alt="Logo DTech-Africa" width="143" height="120" className="h-[120px] w-auto" />
              </Link>
              <div>
                <p className="font-display font-bold text-2xl text-white leading-tight">DTech-Africa</p>
                <p className="font-ui font-semibold text-sm text-brand-100">Digital Technology of Africa</p>
              </div>
              <p className="text-sm leading-relaxed">
                Nous bâtissons l'avenir numérique de l'Afrique par l'IA, le logiciel et la formation.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.linkedin.com/company/dtech-africa" target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className={socialClass} aria-label="Email">
                  <Mail size={20} />
                </a>
                <a href="https://www.facebook.com/dtech.afrik" target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="Facebook">
                  <Facebook size={20} />
                </a>
              </div>
            </div>

            {/* Liens rapides */}
            <div>
              <h3 className={headingClass}>Liens Rapides</h3>
              <ul className="space-y-3">
                {QUICK_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={`${linkClass} group`}>
                      <span className="w-1.5 h-1.5 bg-white rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coordonnées */}
            <div>
              <h3 className={headingClass}>Contact</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-white mt-0.5 mr-3 flex-shrink-0" />
                  <span>{CONTACT_ADDRESS}</span>
                </li>
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} break-all`}>
                    <Mail className="w-5 h-5 text-white mr-3 flex-shrink-0" />
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className={linkClass}>
                    <Phone className="w-5 h-5 text-white mr-3 flex-shrink-0" />
                    {CONTACT_PHONE}
                  </a>
                </li>
                <li className="flex items-start">
                  <Clock className="w-5 h-5 text-white mt-0.5 mr-3 flex-shrink-0" />
                  <span>Lun - Ven: 9h00 - 18h00</span>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className={headingClass}>Newsletter</h3>
              <p className="text-sm mb-4">
                Abonnez-vous à notre newsletter pour recevoir les dernières actualités et offres spéciales.
              </p>
              <NewsletterForm
                className="space-y-3"
                onColor
                inputClassName="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white text-sm text-white placeholder-brand-200 transition-all"
                buttonClassName="w-full bg-white text-brand-700 hover:bg-brand-50 font-bold py-3 px-6 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white focus:ring-offset-brand-600"
              />
            </div>
          </div>

          <div className="pt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-brand-100">
              <p className="text-center md:text-left mb-4 md:mb-0">
                © {currentYear} DTech-Africa. Tous droits réservés.
              </p>
              <p>Conçu et développé par l'équipe DTech-Africa</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
