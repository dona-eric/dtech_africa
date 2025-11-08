// pages/Portfolio.jsx

import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Shield, Car, Zap, Search, BookOpen, ArrowRight, Users, Tag
} from 'lucide-react';

// Données des projets
const PROJECTS_DATA = [
  { id: 1, title: "IA de Détection pour VeritaNews", client: "VeritaNews", description: "Un système intelligent pour combattre la désinformation en ligne.", technologies: ["Python", "BERT", "FastAPI"], category: "AI/ML", link: "#" },
  { id: 2, title: "App Mobile SafeRoute Bénin", client: "Ministère des Transports", description: "Une application pour améliorer la sécurité routière grâce aux alertes communautaires.", technologies: ["React Native", "Node.js", "MongoDB"], category: "Web/Mobile", link: "#" },
  { id: 3, title: "Dashboard pour Energo-Tech", client: "Energo-Tech", description: "Un tableau de bord pour optimiser la gestion des flottes de véhicules électriques.", technologies: ["Python", "Streamlit", "Plotly"], category: "Data Viz", link: "#" },
  { id: 4, title: "Plateforme E-learning Smart Academy", client: "Smart Academy Afrique", description: "Une plateforme d'apprentissage en ligne avec recommandation de cours par IA.", technologies: ["React", "Node.js", "TensorFlow.js"], category: "Web/Mobile", link: "#" },
];

const CATEGORIES = ["Tous", "AI/ML", "Web/Mobile", "Data Viz"];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter(p => 
      (selectedCategory === "Tous" || p.category === selectedCategory) &&
      (p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
       p.technologies.some(t => t.toLowerCase().includes(searchTerm.toLowerCase())))
    );
  }, [selectedCategory, searchTerm]);

  return (
    <div className="bg-white dark:bg-primary-dark text-slate-800 dark:text-slate-200 min-h-screen">
      {/* En-tête */}
      <header className="text-center py-28 px-6 border-b dark:border-slate-800 bg-slate-50 dark:bg-primary">
        <motion.h1 initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-4">
          Projets Stratégiques
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.7 }}
          className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Notre portfolio est le reflet de notre expertise technique et de notre engagement à livrer des solutions à forte valeur ajoutée.
        </motion.p>
      </header>

      {/* Contenu principal */}
      <main className="container mx-auto px-6 py-20">
        {/* Filtres */}
        <div className="flex justify-center items-center gap-6 mb-16 border-b dark:border-slate-800 pb-8">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)}
              className={`text-md font-medium transition-colors pb-2 ${selectedCategory === cat ? 'text-accent dark:text-accent border-b-2 border-accent' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grille des Projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((p, i) => (
              <motion.div key={p.id} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
                className="group bg-white dark:bg-primary rounded-lg border dark:border-slate-800 overflow-hidden transition-all duration-300 hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-2xl">
                <div className="p-8 flex flex-col h-full">
                  <div className="flex-grow">
                    <span className="text-sm font-semibold text-accent">{p.category}</span>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-2 mb-4">{p.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 mb-6">{p.description}</p>
                    <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-6">
                      <Users size={16} className="mr-2"/> {p.client}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {p.technologies.map(t => <span key={t} className="text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded">{t}</span>)}
                    </div>
                  </div>
                  <Link to={p.link} className="inline-flex items-center gap-2 font-semibold text-slate-500 dark:text-slate-400 mt-8 group-hover:text-accent dark:group-hover:text-accent transition-colors">
                    Voir l'étude de cas <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform"/>
                  </Link>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <Search size={48} className="mx-auto text-slate-400 mb-4" />
              <h3 className="text-xl font-bold">Aucun projet trouvé</h3>
              <p className="text-slate-500">Essayez d'ajuster vos filtres.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}