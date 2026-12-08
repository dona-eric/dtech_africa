// src/data/services.js
// Les 4 services de DTech-Africa : utilisés par la page Services et la page d'accueil.

export const SERVICES = [
  {
    id: 'developpement',
    short: 'Développement',
    title: 'Développement sur mesure',
    tagline: 'Des applications web et mobiles pensées pour vos utilisateurs.',
    description:
      "Création d'applications web et mobiles performantes, conçues pour répondre précisément à vos besoins : de la vitrine en ligne à l'outil métier qui fait tourner votre activité.",
    points: [
      'Sites vitrines et boutiques en ligne',
      'Applications web métier et plateformes',
      'Applications mobiles Android & iOS',
      'APIs, intégrations et paiements en ligne',
    ],
    tech: ['React', 'Node.js', 'React Native', 'FastAPI', 'MongoDB'],
    gradient: 'from-brand-500 to-brand-600',
    accent: 'text-brand-600 dark:text-brand-400',
    visual: 'dev',
  },
  {
    id: 'data-ia',
    short: 'Data & IA',
    title: 'Science des données & IA',
    tagline: 'Vos données deviennent des décisions.',
    description:
      "Transformation de vos données en informations stratégiques grâce à l'IA et au Machine Learning : suivez vos indicateurs, anticipez et automatisez.",
    points: [
      'Tableaux de bord et Business Intelligence',
      'Modèles prédictifs et Machine Learning',
      'Chatbots et assistants intelligents',
      'Collecte, nettoyage et analyse de données',
    ],
    tech: ['Python', 'Scikit-learn', 'TensorFlow', 'Power BI', 'SQL'],
    gradient: 'from-brand-700 to-brand-900',
    accent: 'text-brand-600 dark:text-brand-400',
    visual: 'data',
  },
  {
    id: 'cybersecurite',
    short: 'Cybersécurité',
    title: 'Cybersécurité & audit',
    tagline: 'Protégez ce que vous avez construit.',
    description:
      'Protection de vos actifs numériques avec des audits de sécurité et des stratégies de défense robustes, adaptées à la taille de votre organisation.',
    points: [
      'Audit de sécurité de vos applications',
      "Tests d'intrusion et analyse de vulnérabilités",
      'Plan de correction priorisé',
      'Sensibilisation de vos équipes',
    ],
    tech: ['OWASP', "Tests d'intrusion", 'Sécurité cloud', 'Cryptographie'],
    gradient: 'from-slate-700 to-slate-950',
    accent: 'text-brand-600 dark:text-brand-400',
    visual: 'security',
  },
  {
    id: 'cloud-devops',
    short: 'Cloud & DevOps',
    title: 'Architecture cloud & DevOps',
    tagline: 'Une infrastructure fiable qui grandit avec vous.',
    description:
      "Conception d'infrastructures cloud évolutives et automatisation de vos déploiements, pour des services disponibles, rapides et faciles à faire évoluer.",
    points: [
      'Hébergement et migration vers le cloud',
      'Automatisation des déploiements (CI/CD)',
      'Conteneurisation de vos applications',
      'Supervision, sauvegardes et haute disponibilité',
    ],
    tech: ['Linux', 'Docker', 'Nginx', 'CI/CD', 'Cloud'],
    gradient: 'from-brand-500 to-brand-800',
    accent: 'text-brand-600 dark:text-brand-400',
    visual: 'cloud',
  },
];
