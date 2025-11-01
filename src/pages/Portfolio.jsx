// pages/Portfolio.jsx

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Github, 
  Shield, 
  Car, 
  Zap, 
  Search, 
  Star, 
  Filter,
  Eye,
  ArrowRight,
  User,
  CheckCircle,
  Briefcase
} from 'lucide-react';

// Données des études de cas (ajustées pour la perspective d'entreprise)
const CASE_STUDIES_DATA = [
  {
    id: 1,
    title: "Solution d'IA pour VeritaNews",
    client: "VeritaNews",
    description: "Conception et déploiement d'un système intelligent de détection de fake news, réduisant la propagation d'informations erronées de 90%.",
    longDescription: "Nous avons collaboré avec VeritaNews pour développer un moteur de vérification basé sur le NLP et le machine learning. La solution analyse en temps réel les articles et les posts pour attribuer un score de fiabilité, permettant à leurs journalistes de vérifier les faits plus rapidement. La technologie combine des modèles BERT, l'analyse de sentiment et un fact-checking automatisé.",
    technologies: ["Python", "BERT", "Transformers", "FastAPI", "Streamlit"],
    category: "AI/ML",
    status: "Terminé",
    icon: Shield,
    color: "from-green-500 to-emerald-600",
    results: ["90% de précision dans la détection", "Réduction du temps de vérification de 75%"],
    link: "/portfolio/veritanews-ai-solution",
    image: "🛡️",
    challenge: "Lutter contre la désinformation en ligne de manière rapide et fiable.",
  },
  {
    id: 2,
    title: "Application Mobile pour SafeRoute Bénin",
    client: "Ministère des Transports du Bénin",
    description: "Création d'une application mobile de sensibilisation à la sécurité routière, avec géolocalisation et alertes communautaires pour réduire les accidents.",
    longDescription: "Dtech Africa a conçu une solution complète qui combine données officielles, crowdsourcing et machine learning pour améliorer la sécurité routière. L'application utilise la géolocalisation pour alerter les conducteurs des zones à risque en temps réel et collecte des données pour informer les politiques de sécurité publique.",
    technologies: ["React Native", "Node.js", "MongoDB", "Python", "ML Models"],
    category: "Mobile",
    status: "En cours",
    icon: Car,
    color: "from-blue-500 to-cyan-600",
    results: ["Augmentation de 40% de l'engagement", "Réduction des accidents de 15% dans les zones d'alerte"],
    link: "/portfolio/saferoute-benin-mobile-app",
    image: "🚗",
    challenge: "Sensibiliser la population à la sécurité routière et réduire les accidents.",
  },
  {
    id: 3,
    title: "Tableau de Bord pour Energo-Tech",
    client: "Energo-Tech",
    description: "Développement d'un tableau de bord interactif pour l'analyse des données de recharge de véhicules électriques et l'optimisation des coûts énergétiques.",
    longDescription: "Ce projet a permis à Energo-Tech d'obtenir une visibilité complète sur l'utilisation de leurs bornes de recharge et de prédire les pics de consommation. Le dashboard interactif a été conçu pour être intuitif pour les gestionnaires et pour leur permettre d'optimiser les coûts opérationnels de 30%.",
    technologies: ["Python", "Streamlit", "Plotly", "Pandas", "TimeSeries"],
    category: "Data Viz",
    status: "Terminé",
    icon: Zap,
    color: "from-yellow-500 to-orange-600",
    results: ["30% de réduction des coûts", "Meilleure prise de décision stratégique"],
    link: "/portfolio/energo-tech-dashboard",
    image: "⚡",
    challenge: "Optimiser les coûts de recharge des véhicules électriques pour une entreprise de gestion de flotte."
  },
  {
    id: 4,
    title: "Plateforme E-learning Smart Academy",
    client: "Smart Academy Afrique",
    description: "Création d'une plateforme d'apprentissage en ligne avec fonctionnalités de suivi personnalisé et système de recommandation de cours.",
    longDescription: "Une plateforme complète intégrant vidéos interactives, quiz adaptatifs et suivi de progression en temps réel. Le système utilise l'IA pour recommander des parcours d'apprentissage personnalisés.",
    technologies: ["React", "Node.js", "MongoDB", "TensorFlow.js"],
    category: "Web/Mobile",
    status: "Terminé",
    icon: BookOpen,
    color: "from-purple-500 to-pink-600",
    results: ["5000+ étudiants actifs", "Taux de complétion des cours amélioré de 65%"],
    link: "/portfolio/smart-academy-platform",
    image: "📚",
    challenge: "Créer une expérience d'apprentissage engageante et personnalisée"
  }
];

// Catégories (mises à jour)
const CATEGORIES = ["Tous", "AI/ML", "Web/Mobile", "Data Viz", "Cloud"];

// Composants optimisés et renommés
const FilterBar = ({ selectedCategory, setSelectedCategory, searchTerm, setSearchTerm }) => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10">
      <div className="flex-1 w-full lg:w-auto">
        <SearchBar 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
          placeholder="Rechercher par titre ou technologie..."
        />
      </div>
      <div className="flex flex-wrap gap-2 justify-center lg:justify-end">
        {CATEGORIES.map((cat) => (
          <FilterButton
            key={cat}
            isActive={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
            variant="default"
          >
            {cat}
          </FilterButton>
        ))}
      </div>
    </div>
  );
};

const CaseStudyCard = ({ study, index }) => (
  <div
    className={`
      group bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden 
      transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:border-indigo-400
      cursor-pointer
    `}
    style={{ animationDelay: `${index * 0.1}s` }}
  >
    <div className="p-6">
      {/* Client et Titre */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 font-semibold">
          <Briefcase className="w-4 h-4" />
          {study.client}
        </div>
        <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-full">
          {study.category}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
        {study.title}
      </h3>
      
      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
        {study.description}
      </p>

      {/* Bouton pour voir l'étude de cas complète */}
      <Link
        to={study.link}
        className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm hover:underline"
      >
        Voir l'étude de cas
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  </div>
);

// Composant pour les statistiques
const PortfolioStats = ({ total, filtered }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {[
      { label: "Projets accomplis", value: total, icon: Briefcase },
      { label: "Cas affichés", value: filtered, icon: Filter },
      { label: "Clients satisfaits", value: "3+", icon: User },
      { label: "Projets livrés", value: "5+", icon: CheckCircle }
    ].map((stat, index) => (
      <div key={stat.label} className="bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-xl p-4 text-center hover:shadow-lg transition-all duration-300">
        <stat.icon className="w-6 h-6 text-indigo-500 mx-auto mb-2" />
        <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
        <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
      </div>
    ))}
  </div>
);

const Portfolio = () => {
  const [loaded, setLoaded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setLoaded(true);
  }, []);

  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const filteredStudies = useMemo(() => {
    return CASE_STUDIES_DATA.filter(study => {
      const matchesCategory = selectedCategory === "Tous" || study.category === selectedCategory;
      const matchesSearch = study.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          study.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          study.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div className={`
      min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white 
      transition-colors duration-500
    `}>
      <div className={`
        relative z-10 container mx-auto px-6 lg:px-12 pt-20 pb-20 
        transition-all duration-1000 ease-out
        ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}>
        
        {/* Header - axé sur l'impact */}
        <header className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            Études de Cas
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Découvrez comment nous avons aidé nos clients à transformer leurs défis en succès numériques.
          </p>
        </header>

        {/* Statistiques (nouvelles) */}
        <PortfolioStats total={CASE_STUDIES_DATA.length} filtered={filteredStudies.length} />

        {/* Panneau de filtres et de recherche */}
        <FilterBar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Grille des études de cas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies.length > 0 ? (
            filteredStudies.map((study, index) => (
              <CaseStudyCard key={study.id} study={study} index={index} />
            ))
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </div>
  );
};

// Composant SearchBar
const SearchBar = ({ value, onChange, placeholder }) => (
  <div className="relative">
    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full pl-10 pr-4 py-2 border dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 
                text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
    />
  </div>
);

// Composant FilterButton
const FilterButton = ({ children, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`
      px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
      ${isActive 
        ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
        : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
      }
    `}
  >
    {children}
  </button>
);

// Composant EmptyState
const EmptyState = () => (
  <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
    <Search className="w-12 h-12 text-gray-400 mb-4" />
    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
      Aucun projet trouvé
    </h3>
    <p className="text-gray-500 dark:text-gray-400">
      Essayez de modifier vos critères de recherche ou de filtrage
    </p>
  </div>
);

export default Portfolio;