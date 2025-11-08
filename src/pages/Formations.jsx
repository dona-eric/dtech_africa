// pages/Formations.jsx

import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  User,
  Clock,
  ArrowRight,
  Zap,
  Shield,
  Layers,
  BarChart2,
  Brain,
  MessageSquareText,
  Rocket
} from "lucide-react";

// Données des formations
const FORMATIONS_DATA = [
  {
    id: 1,
    title: "Masterclass en Machine Learning",
    description: "Devenez un expert en apprentissage automatique, de la théorie à la mise en œuvre de modèles complexes. Apprenez à construire et déployer des solutions d'IA évolutives.",
    skills: ["Python", "Scikit-learn", "TensorFlow", "Modélisation", "Déploiement"],
    target: "Développeurs, Data Scientists juniors, Ingénieurs",
    duration: "4 semaines",
    icon: Brain,
    color: "bg-indigo-600",
  },
  {
    id: 2,
    title: "Développement Full-Stack avec React & Node.js",
    description: "Maîtrisez les deux côtés du développement web moderne. De la conception d'API robustes avec Node.js à la création d'interfaces utilisateur dynamiques avec React.",
    skills: ["React", "Node.js", "APIs RESTful", "MongoDB", "Déploiement Cloud"],
    target: "Développeurs débutants et intermédiaires",
    duration: "6 semaines",
    icon: Code,
    color: "bg-purple-600",
  },
  {
    id: 3,
    title: "Analyse de Données et Visualisation avec Python",
    description: "Apprenez à transformer des données brutes en informations stratégiques. Découvrez les bibliothèques clés pour l'analyse, la manipulation et la visualisation de données complexes.",
    skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Analyse de données"],
    target: "Analystes, chefs de projet, étudiants",
    duration: "3 semaines",
    icon: BarChart2,
    color: "bg-emerald-600",
  },
  {
    id: 4,
    title: "Sécurité et Cybersécurité",
    description: "Protégez vos applications et infrastructures numériques contre les menaces. Ce cours couvre les meilleures pratiques de sécurité, le testing et la gestion des risques.",
    skills: ["OWASP", "Tests d'intrusion", "Sécurité Cloud", "Cryptographie"],
    target: "Administrateurs système, développeurs, ingénieurs IT",
    duration: "5 semaines",
    icon: Shield,
    color: "bg-red-600",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
    }
  },
};

const FormationCard = ({ formation, index }) => (
  <motion.div
    className="bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-2xl p-8 shadow-lg 
               transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    style={{ animationDelay: `${index * 0.1}s` }}
  >
    <div className={`p-3 rounded-xl text-white inline-block mb-4 ${formation.color}`}>
      <formation.icon size={28} />
    </div>
    <h3 className="text-xl font-bold mb-2">{formation.title}</h3>
    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
      {formation.description}
    </p>

    <div className="space-y-3 text-sm">
      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
        <Clock size={16} className="text-indigo-500" />
        <span>Durée : <strong>{formation.duration}</strong></span>
      </div>
      <div className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
        <User size={16} className="text-indigo-500 mt-1" />
        <span>Pour qui ? <strong>{formation.target}</strong></span>
      </div>
    </div>
    
    <div className="mt-6">
      <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2 text-sm">
        Compétences clés :
      </h4>
      <div className="flex flex-wrap gap-2">
        {formation.skills.map((skill) => (
          <span 
            key={skill}
            className="px-3 py-1 bg-gray-100 dark:bg-slate-700 rounded-full text-xs font-medium text-gray-600 dark:text-gray-400 hover:bg-green-200 dark:hover:bg-green-600 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>

  </motion.div>
);

export default function Formations() {
  return (
    <div className="bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Section d'en-tête */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Nos Programmes de Formation
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Développez les compétences techniques de demain grâce à nos formations pratiques animées par des experts.
          </p>
        </div>

        {/* Grille des cartes de formation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FORMATIONS_DATA.map((formation, index) => (
            <FormationCard key={formation.id} formation={formation} index={index} />
          ))}
        </div>

        {/* Section d'appel à l'action */}
        <div className="mt-20">
          <motion.div
            className="bg-indigo-600 dark:bg-indigo-800 rounded-2xl p-8 lg:p-12 text-center text-white"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Prêt à accélérer votre carrière ?
            </h3>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Contactez-nous pour une consultation personnalisée et trouvez le parcours de formation qui vous convient.
            </p>
            <a 
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 font-semibold rounded-full shadow-lg hover:scale-105 transition-transform"
            >
              Contactez-nous
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}