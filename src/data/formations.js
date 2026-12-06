// src/data/formations.js
// Catalogue des formations : utilisé par la page Formations et la page d'accueil.

import { Brain, Code, BarChart2, Shield } from 'lucide-react';

// Données des formations
export const FORMATIONS_DATA = [
  {
    id: 1,
    title: "Masterclass en Machine Learning & IA",
    category: "Data & IA",
    badge: "Intensif",
    description: "Devenez un expert en apprentissage automatique, de la théorie à la mise en œuvre de modèles complexes. Apprenez à construire et déployer des solutions d'IA évolutives.",
    skills: ["Python", "Scikit-learn", "TensorFlow", "Modélisation", "Déploiement API"],
    target: "Développeurs, Data Scientists juniors, Ingénieurs",
    duration: "4 semaines",
    modalite: "En ligne & Présentiel",
    icon: Brain,
    color: "bg-indigo-600",
    gradient: "from-indigo-500 to-blue-600",
    badgeColor: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300"
  },
  {
    id: 2,
    title: "Développement Full-Stack avec React & Node.js",
    category: "Développement Web",
    badge: "Populaire",
    description: "Maîtrisez les deux côtés du développement web moderne. De la conception d'API robustes avec Node.js à la création d'interfaces utilisateur dynamiques avec React.",
    skills: ["React", "Node.js", "APIs RESTful", "MongoDB", "Déploiement Cloud"],
    target: "Développeurs débutants et intermédiaires",
    duration: "6 semaines",
    modalite: "En ligne & Présentiel",
    icon: Code,
    color: "bg-purple-600",
    gradient: "from-purple-500 to-fuchsia-600",
    badgeColor: "bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-300"
  },
  {
    id: 3,
    title: "Analyse de Données & Business Intelligence",
    category: "Data & IA",
    badge: "Recommandé",
    description: "Apprenez à transformer des données brutes en informations stratégiques. Découvrez les bibliothèques clés pour l'analyse, la manipulation et la visualisation de données complexes.",
    skills: ["Python", "Pandas", "Power BI", "SQL", "Analyse de données"],
    target: "Analystes, chefs de projet, étudiants",
    duration: "3 semaines",
    modalite: "En ligne & Présentiel",
    icon: BarChart2,
    color: "bg-emerald-600",
    gradient: "from-emerald-500 to-teal-600",
    badgeColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300"
  },
  {
    id: 4,
    title: "Cybersécurité & Sécurité des Applications",
    category: "Cybersécurité",
    badge: "Nouveau",
    description: "Protégez vos applications et infrastructures numériques contre les menaces. Ce cours couvre les meilleures pratiques de sécurité, le testing et la gestion des risques.",
    skills: ["OWASP", "Tests d'intrusion", "Sécurité Cloud", "Cryptographie"],
    target: "Administrateurs système, développeurs, ingénieurs IT",
    duration: "5 semaines",
    modalite: "En ligne",
    icon: Shield,
    color: "bg-rose-600",
    gradient: "from-rose-500 to-orange-500",
    badgeColor: "bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300"
  },
];
