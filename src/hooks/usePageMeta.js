// src/hooks/usePageMeta.js
// Met à jour le titre de l'onglet et les balises méta (description, Open Graph, Twitter, canonical)
// à chaque changement de page. Google exécute le JavaScript et lit ces valeurs ;
// les aperçus WhatsApp / LinkedIn / Facebook utilisent les valeurs par défaut de index.html.

import { useEffect } from 'react';
import { SITE_NAME, DEFAULT_DESCRIPTION, getSiteUrl } from '../config/site';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * @param {object} meta
 * @param {string} [meta.title] Titre de la page (sans le nom du site)
 * @param {string} [meta.description] Description courte (≈ 150 caractères)
 * @param {string} [meta.path] Chemin de la page, ex. "/services"
 * @param {boolean} [meta.noindex] true pour exclure la page des moteurs de recherche
 */
export default function usePageMeta({ title, description = DEFAULT_DESCRIPTION, path = '/', noindex = false } = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} - Solutions numériques, Data & IA, Formations`;
    const base = getSiteUrl();
    const url = `${base}${path}`;

    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', `${base}/og-image.jpg`);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setCanonical(url);
  }, [title, description, path, noindex]);
}
