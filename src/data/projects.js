// src/data/projects.js
// Projets du portfolio : utilisés par la page Projets et la page d'accueil.
// ⚠️ À vérifier : ne présenter que des projets et des clients réels.

export const PROJECTS_DATA = [
  { id: 1, title: 'IA de Détection pour VeritaNews', client: 'VeritaNews', description: 'Un système intelligent pour combattre la désinformation en ligne.', technologies: ['Python', 'BERT', 'FastAPI'], category: 'AI/ML' },
  { id: 2, title: 'App Mobile SafeRoute Bénin', client: 'Ministère des Transports', description: 'Une application pour améliorer la sécurité routière grâce aux alertes communautaires.', technologies: ['React Native', 'Node.js', 'MongoDB'], category: 'Web/Mobile' },
  { id: 3, title: 'Dashboard pour Energo-Tech', client: 'Energo-Tech', description: 'Un tableau de bord pour optimiser la gestion des flottes de véhicules électriques.', technologies: ['Python', 'Streamlit', 'Plotly'], category: 'Data Viz' },
  { id: 4, title: 'Plateforme E-learning Smart Academy', client: 'Smart Academy Afrique', description: "Une plateforme d'apprentissage en ligne avec recommandation de cours par IA.", technologies: ['React', 'Node.js', 'TensorFlow.js'], category: 'Web/Mobile' },
];

// Apparence de chaque catégorie
export const CATEGORY_STYLE = {
  'AI/ML': { label: 'IA & Machine Learning', gradient: 'from-brand-500 to-brand-600' },
  'Web/Mobile': { label: 'Web & Mobile', gradient: 'from-brand-700 to-brand-900' },
  'Data Viz': { label: 'Data Visualisation', gradient: 'from-brand-600 to-slate-950' },
};

