# DTech-Africa — site vitrine

Site de **DTech-Africa** : solutions numériques sur mesure (web, mobile, data & IA, cybersécurité, cloud), formations tech et partenariats, au Bénin et en Afrique.

Site statique (React + Vite) : pas de serveur applicatif, les formulaires passent par EmailJS.

---

## Technologies

- **React 18** + **React Router 7** (routes chargées à la demande)
- **Vite 5** (build) et **Tailwind CSS 3** (styles, thème clair/sombre)
- **Framer Motion** (animations, respect du réglage « réduire les animations »)
- **lucide-react** (icônes)
- **EmailJS** (envoi des formulaires) et **Google reCAPTCHA v2** (anti-spam)

---

## Pages

| Route | Page | Fichier |
|---|---|---|
| `/` | Accueil | `src/pages/Home.jsx` |
| `/services` | Services | `src/pages/Services.jsx` |
| `/formations` | Catalogue et inscription | `src/pages/Formations.jsx` |
| `/projects` | Réalisations | `src/pages/Projects.jsx` |
| `/about` | À propos, équipe | `src/pages/About.jsx` |
| `/partenaires` | Devenir partenaire | `src/pages/Partners.jsx` |
| `/insights` | Articles, newsletter | `src/pages/Insights.jsx` |
| `/contact` | Contact (`?sujet=projet`, `formation`… présélectionne le sujet) | `src/pages/Contact.jsx` |
| autre | Page 404 | `src/pages/NotFound.jsx` |

---

## Structure

```
public/                 favicons, og-image.jpg, site.webmanifest, .htaccess (Apache)
src/
  App.jsx               routes
  pages/                une page par route
  components/           Nav, Footer, NewsletterForm, ProjectCover
  components/ui/        animations partagées (fadeUp, SectionHeader, CountUp, TiltCard…)
  data/                 contenu partagé : services.js, projects.js, formations.js
  config/site.js        nom du site, description par défaut, adresse du site
  hooks/usePageMeta.js  titre et balises SEO de chaque page
  SERVICES/             mail-service.js (envoi via EmailJS)
  assets/               photos de l'équipe
nginx.conf              configuration pour un serveur Nginx
vite.config.js          build + génération de robots.txt / sitemap.xml
```

---

## Installation

```bash
git clone git@github.com:dona-eric/dtech_africa.git
cd dtech_africa
npm install
cp .env.example .env     # puis remplir les valeurs
npm run dev              # http://localhost:5173
```

### Variables d'environnement (`.env`)

Le détail est dans `.env.example`. Toutes les variables `VITE_*` finissent dans le code envoyé au navigateur : n'y mettez jamais de secret.

| Variable | Rôle |
|---|---|
| `VITE_SITE_URL` | Adresse publique du site, sans `/` final (ex. `https://www.dtech-africa.com`). Indispensable en production : URL canonique, aperçus de partage, `sitemap.xml`. |
| `VITE_PUBLIC_KEY`, `VITE_SERVICE_ID`, `VITE_TEMPLATE_ID` | EmailJS |
| `VITE_RECAPTCHA_SITE_KEY` | Clé de site reCAPTCHA v2 |
| `VITE_MAIL_TO`, `VITE_MAIL_FROM_NAME`, `VITE_PHONE_NUMBER`, `VITE_ADRESS` | Coordonnées affichées (Contact, footer, lien WhatsApp) |

---

## Modifier le contenu

- **Services, projets, formations** : fichiers de `src/data/`. Une modification apparaît partout (accueil et page dédiée).
- **Équipe, chiffres clés** : tableaux en haut de `src/pages/About.jsx`. Photos dans `src/assets/` (600 px de large minimum).
- **Coordonnées** : fichier `.env`.
- **Couleurs** : classes Tailwind dans les composants ; config dans `tailwind.config.cjs`.
- **Nouvelle page** : l'ajouter dans `src/App.jsx`, appeler `usePageMeta` dans la page, et l'ajouter à `SITEMAP_PAGES` dans `vite.config.js`.

---

## Mise en ligne

```bash
npm run build    # produit le dossier dist/
```

Le build génère `robots.txt` et, si `VITE_SITE_URL` est rempli, `sitemap.xml` et les balises SEO. Sans cette variable, un avertissement s'affiche.

Déposer le contenu de `dist/` chez l'hébergeur :

- **Apache** (hébergement mutualisé) : `public/.htaccess` est copié dans `dist/` ; il redirige toutes les routes vers `index.html` et règle le cache.
- **Nginx** : voir `nginx.conf` (adapter le chemin `root`).
- **Vercel / Netlify** : commande `npm run build`, dossier `dist`, et ajouter une règle de réécriture de toutes les routes vers `/index.html`.

Après la mise en ligne :

1. EmailJS : n'autoriser que le domaine du site.
2. reCAPTCHA : ajouter le domaine dans la console Google.
3. Tester l'envoi des formulaires (contact, inscription formation, partenariat, newsletter).
4. Google Search Console : déclarer le site et envoyer `https://<domaine>/sitemap.xml`.

---

## Équipe

- **Eric KOULODJI** : Data Scientist & Ingénieur Machine Learning
- **Raymond A. ODOUNHITAN** : Développeur Web Full-Stack & DevSecOps

## Licence

© DTech-Africa. Tous droits réservés.
Code source propriétaire et confidentiel : toute copie, modification ou diffusion sans l'autorisation écrite de DTech-Africa est interdite.
