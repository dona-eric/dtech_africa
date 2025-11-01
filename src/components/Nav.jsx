// src/components/Nav.jsx

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import logo from "../assets/log_dtech.png"; // Utiliser un logo SVG pour la qualité

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Fermer le menu mobile lorsque la route change
    setOpen(false);
  }, [location]);

  const toggleDark = () => {
    setDark(!dark);
    if (!dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Formations', path: '/formations' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
    { name: 'Commencer', path: '/contact', cta: true }
  ];

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 fixed w-full z-50 transition-colors duration-300">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo de l'entreprise */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Dtech Africa"
            className="w-10 h-10 object-contain"
          />
          <span className="font-bold text-xl text-indigo-600 dark:text-indigo-400">
            DTech-Africa
          </span>
        </Link>

        {/* Boutons d'action (mode sombre + menu mobile) */}
        <div className="flex items-center gap-4">
          <button onClick={toggleDark} aria-label="Toggle Dark Mode" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition">
            {dark ? (
              <Sun size={20} className="text-yellow-400" />
            ) : (
              <Moon size={20} className="text-gray-700" />
            )}
          </button>
          
          <button className="lg:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition" onClick={() => setOpen(!open)} aria-label="menu">
            {open ? (
              <X size={24} className="text-gray-700 dark:text-white" />
            ) : (
              <Menu size={24} className="text-gray-700 dark:text-white" />
            )}
          </button>
        </div>

        {/* Menu de bureau */}
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-medium transition-colors duration-200 ${
                link.cta
                  ? 'px-6 py-2 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700'
                  : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
      
      {/* Menu mobile (slide-in) */}
      <div className={`lg:hidden fixed top-0 left-0 h-full w-64 bg-white dark:bg-slate-900 shadow-lg transform transition-transform duration-300 ease-in-out ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 flex flex-col gap-4 mt-20">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="font-semibold text-lg text-gray-700 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400"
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