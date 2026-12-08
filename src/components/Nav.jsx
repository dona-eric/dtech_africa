// components/Nav.jsx

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
// Logo recadré (sans marges blanches), servi depuis public/
// Logo de la charte graphique : version bleue sur fond clair, version blanche sur fond sombre
const logoBlue = "/logo-blue.png";
const logoWhite = "/logo-white.png";

export default function Nav() {
  const [open, setOpen] = useState(false);
  // L'état initial est lu depuis <html>, où le script de index.html a déjà appliqué le thème
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const location = useLocation();

  useEffect(() => {
    // Fermer le menu mobile lorsque la route change, puis remonter en haut de page,
    // ou descendre jusqu'à l'ancre demandée (ex. /partenaires#candidature).
    setOpen(false);
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Les pages sont chargées à la demande : on attend que l'élément visé existe (2 s maximum)
    let tries = 0;
    const id = setInterval(() => {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target || ++tries > 20) {
        clearInterval(id);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    return () => clearInterval(id);
  }, [location.pathname, location.hash]);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // stockage indisponible (navigation privée) : le choix ne sera pas mémorisé
    }
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'A propos', path: '/about' },
    { name: 'Formations', path: '/formations' },
    { name: 'Projets', path: '/projects' },
    { name: 'Contacts', path: '/contact' },
  ];

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 fixed w-full z-50 transition-colors duration-300">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo de l'entreprise */}
        <Link to="/" className="flex items-center gap-3" aria-label="DTech-Africa, accueil">
          <img src={logoBlue} alt="" width="57" height="48" className="h-12 w-auto dark:hidden" />
          <img src={logoWhite} alt="" width="57" height="48" className="h-12 w-auto hidden dark:block" />
          <span className="font-display font-bold text-xl leading-none text-brand-600 dark:text-white">
            DTech-Africa
          </span>
        </Link>

        {/* Menu de bureau */}
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              aria-current={isActive(link.path) ? 'page' : undefined}
              className={`font-medium transition-colors duration-200 ${
                isActive(link.path)
                  ? 'text-brand-600 dark:text-brand-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        {/* Boutons d'action (mode sombre + menu mobile) */}
        <div className="flex items-center gap-4">
          <button onClick={toggleDark} aria-label={dark ? 'Activer le mode clair' : 'Activer le mode sombre'} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition">
            {dark ? (
              <Sun size={20} className="text-white" />
            ) : (
              <Moon size={20} className="text-gray-700" />
            )}
          </button>
          
          <button className="lg:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition" onClick={() => setOpen(!open)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open}>
            {open ? (
              <X size={24} className="text-gray-700 dark:text-white" />
            ) : (
              <Menu size={24} className="text-gray-700 dark:text-white" />
            )}
          </button>
        </div>

      </div>
      
      {/* Menu mobile (slide-in) */}
      <div className={`lg:hidden fixed top-0 left-0 h-full w-64 bg-white dark:bg-slate-900 shadow-lg transform transition-transform duration-300 ease-in-out ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 flex flex-col gap-4 mt-20">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              aria-current={isActive(link.path) ? 'page' : undefined}
              className={`font-semibold text-lg hover:text-brand-600 dark:hover:text-brand-400 ${
                isActive(link.path) ? 'text-brand-600 dark:text-brand-400' : 'text-gray-700 dark:text-white'
              }`}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}