// src/data/formations.js
// Catalogue des formations : utilisé par la page Formations et la page d'accueil.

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
    color: "bg-brand-600",
    gradient: "from-brand-500 to-brand-600"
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
    color: "bg-brand-600",
    gradient: "from-brand-700 to-brand-900"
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
    color: "bg-brand-600",
    gradient: "from-brand-600 to-slate-950"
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
    color: "bg-brand-600",
    gradient: "from-slate-700 to-slate-950"
  },
];
