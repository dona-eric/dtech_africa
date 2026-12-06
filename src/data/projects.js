// src/data/projects.js
// Projets du portfolio : utilisés par la page Projets et la page d'accueil.
// ⚠️ À vérifier : ne présenter que des projets et des clients réels.

import { Shield, Car, Zap, BookOpen, BrainCircuit, Smartphone, BarChart3 } from 'lucide-react';

export const PROJECTS_DATA = [
  { id: 1, title: 'IA de Détection pour VeritaNews', client: 'VeritaNews', description: 'Un système intelligent pour combattre la désinformation en ligne.', technologies: ['Python', 'BERT', 'FastAPI'], category: 'AI/ML', icon: Shield },
  { id: 2, title: 'App Mobile SafeRoute Bénin', client: 'Ministère des Transports', description: 'Une application pour améliorer la sécurité routière grâce aux alertes communautaires.', technologies: ['React Native', 'Node.js', 'MongoDB'], category: 'Web/Mobile', icon: Car },
  { id: 3, title: 'Dashboard pour Energo-Tech', client: 'Energo-Tech', description: 'Un tableau de bord pour optimiser la gestion des flottes de véhicules électriques.', technologies: ['Python', 'Streamlit', 'Plotly'], category: 'Data Viz', icon: Zap },
  { id: 4, title: 'Plateforme E-learning Smart Academy', client: 'Smart Academy Afrique', description: "Une plateforme d'apprentissage en ligne avec recommandation de cours par IA.", technologies: ['React', 'Node.js', 'TensorFlow.js'], category: 'Web/Mobile', icon: BookOpen },
];

// Apparence de chaque catégorie
export const CATEGORY_STYLE = {
  'AI/ML': { label: 'IA & Machine Learning', icon: BrainCircuit, gradient: 'from-indigo-500 to-blue-600' },
  'Web/Mobile': { label: 'Web & Mobile', icon: Smartphone, gradient: 'from-purple-500 to-fuchsia-600' },
  'Data Viz': { label: 'Data Visualisation', icon: BarChart3, gradient: 'from-emerald-500 to-teal-600' },
};

