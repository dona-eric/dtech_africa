// src/config/site.js
// Informations centrales du site, utilisées pour le SEO (titres, méta, partage social).
// L'adresse du site se règle avec la variable VITE_SITE_URL du fichier .env (ex. https://www.dtech-africa.com).
// Si elle est absente, on utilise l'adresse sur laquelle le site est consulté.

export const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, '');
export const SITE_NAME = 'DTech-Africa';
export const DEFAULT_DESCRIPTION =
  "DTech-Africa conçoit des solutions numériques sur mesure (web, mobile, data & IA, cloud) et forme les talents tech au Bénin et en Afrique.";

// Adresse de base effective : celle configurée, sinon celle du navigateur
export const getSiteUrl = () => SITE_URL || window.location.origin;
