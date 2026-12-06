// pages/Projects.jsx
// Page « Projets » : en-tête avec chiffres animés, recherche + filtres, nuage de technologies cliquable,
// grille animée et fiche détaillée de chaque projet dans une fenêtre.

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Shield,
  Car,
  Zap,
  BookOpen,
  ArrowRight,
  Users,
  Search,
  X,
  BrainCircuit,
  Smartphone,
  BarChart3,
  Layers,
  FolderKanban,
  Cpu,
} from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import { fadeUp, CountUp, TiltCard, AnimatedBlobs } from '../components/ui/motion';

/* ------------------------------------------------------------------ */
/* Données                                                             */
/* ------------------------------------------------------------------ */

const PROJECTS_DATA = [
  { id: 1, title: 'IA de Détection pour VeritaNews', client: 'VeritaNews', description: 'Un système intelligent pour combattre la désinformation en ligne.', technologies: ['Python', 'BERT', 'FastAPI'], category: 'AI/ML', icon: Shield },
  { id: 2, title: 'App Mobile SafeRoute Bénin', client: 'Ministère des Transports', description: 'Une application pour améliorer la sécurité routière grâce aux alertes communautaires.', technologies: ['React Native', 'Node.js', 'MongoDB'], category: 'Web/Mobile', icon: Car },
  { id: 3, title: 'Dashboard pour Energo-Tech', client: 'Energo-Tech', description: 'Un tableau de bord pour optimiser la gestion des flottes de véhicules électriques.', technologies: ['Python', 'Streamlit', 'Plotly'], category: 'Data Viz', icon: Zap },
  { id: 4, title: 'Plateforme E-learning Smart Academy', client: 'Smart Academy Afrique', description: "Une plateforme d'apprentissage en ligne avec recommandation de cours par IA.", technologies: ['React', 'Node.js', 'TensorFlow.js'], category: 'Web/Mobile', icon: BookOpen },
];

// Apparence de chaque catégorie
const CATEGORY_STYLE = {
  'AI/ML': { label: 'IA & Machine Learning', icon: BrainCircuit, gradient: 'from-indigo-500 to-blue-600' },
  'Web/Mobile': { label: 'Web & Mobile', icon: Smartphone, gradient: 'from-purple-500 to-fuchsia-600' },
  'Data Viz': { label: 'Data Visualisation', icon: BarChart3, gradient: 'from-emerald-500 to-teal-600' },
};

const CATEGORIES = ['Tous', ...Object.keys(CATEGORY_STYLE)];
const ALL_TECHNOLOGIES = [...new Set(PROJECTS_DATA.flatMap((p) => p.technologies))].sort((a, b) => a.localeCompare(b));

/* ------------------------------------------------------------------ */
/* Composants                                                          */
/* ------------------------------------------------------------------ */

// Visuel d'en-tête d'une carte : dégradé de la catégorie, motif et grande icône du projet
function ProjectCover({ project, large = false }) {
  const style = CATEGORY_STYLE[project.category];
  const Icon = project.icon;
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${style.gradient} ${large ? 'h-56' : 'h-44'}`}>
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]" aria-hidden="true" />
      <Icon
        className={`absolute text-white/20 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6 ${large ? '-right-6 -bottom-8 w-56 h-56' : '-right-4 -bottom-6 w-40 h-40'}`}
        aria-hidden="true"
      />
      <div className="absolute top-5 left-5 w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm text-white flex items-center justify-center">
        <Icon size={28} />
      </div>
      <span className="absolute top-5 right-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">
        <style.icon size={14} /> {style.label}
      </span>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="group relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-800 shadow-2xl"
          >
            <ProjectCover project={project} large />
            <button
              onClick={onClose}
              aria-label="Fermer"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition sm:hidden"
            >
              <X size={20} />
            </button>
            <div className="p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{project.title}</h2>
                <button
                  onClick={onClose}
                  aria-label="Fermer"
                  className="hidden sm:inline-flex flex-shrink-0 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                >
                  <X size={22} />
                </button>
              </div>
              <p className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-6">
                <Users size={18} /> Client : <strong className="text-slate-700 dark:text-slate-200">{project.client}</strong>
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-8">{project.description}</p>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Technologies utilisées</h3>
              <div className="flex flex-wrap gap-2 mb-10">
                {project.technologies.map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.07 }}
                    className="px-3 py-1.5 text-sm font-mono rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
              <div className="rounded-2xl p-6 bg-indigo-50 dark:bg-indigo-900/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="font-semibold text-slate-900 dark:text-white text-center sm:text-left">Vous avez un projet similaire ?</p>
                <Link
                  to="/contact?sujet=projet"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
                >
                  Parlons-en <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Projects() {
  usePageMeta({
    title: 'Nos projets',
    description: 'Découvrez les projets réalisés par DTech-Africa en IA, data visualisation, développement web et mobile.',
    path: '/projects',
  });

  const reduce = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');
  const [openProject, setOpenProject] = useState(null);
  const closeProject = useCallback(() => setOpenProject(null), []);

  const filteredProjects = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return PROJECTS_DATA.filter(
      (p) =>
        (selectedCategory === 'Tous' || p.category === selectedCategory) &&
        (!q ||
          p.title.toLowerCase().includes(q) ||
          p.client.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q)))
    );
  }, [selectedCategory, searchTerm]);

  const resetFilters = () => {
    setSelectedCategory('Tous');
    setSearchTerm('');
  };

  const stats = [
    { value: PROJECTS_DATA.length, label: 'projets présentés', icon: FolderKanban },
    { value: CATEGORIES.length - 1, label: "domaines d'expertise", icon: Layers },
    { value: ALL_TECHNOLOGIES.length, label: 'technologies utilisées', icon: Cpu },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      {/* ===== En-tête ===== */}
      <section className="relative overflow-hidden">
        <AnimatedBlobs colors={['bg-indigo-400/20 dark:bg-indigo-500/10', 'bg-teal-400/20 dark:bg-teal-500/10']} />
        <div className="container mx-auto px-6 pt-16 pb-16 md:pt-24 md:pb-20 relative text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full mb-6"
          >
            <FolderKanban size={14} /> Portfolio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6"
          >
            Des projets qui ont un{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 dark:from-indigo-400 dark:via-purple-400 dark:to-teal-400 bg-clip-text text-transparent">
              impact réel
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-12"
          >
            Notre portfolio est le reflet de notre expertise technique et de notre engagement à livrer des solutions à forte valeur ajoutée.
          </motion.p>
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="rounded-2xl p-4 sm:p-6 bg-white/70 dark:bg-slate-800/70 backdrop-blur border border-slate-200 dark:border-slate-700"
              >
                <s.icon className="mx-auto mb-2 text-indigo-500" size={22} />
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                  <CountUp value={s.value} duration={1.2} />
                </div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Recherche, filtres et grille ===== */}
      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-6">
            {/* Filtres par catégorie */}
            <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      active ? 'text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter"
                        className="absolute inset-0 rounded-full bg-indigo-600 shadow-md"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{cat === 'Tous' ? 'Tous' : CATEGORY_STYLE[cat].label}</span>
                  </button>
                );
              })}
            </div>

            {/* Recherche */}
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <label htmlFor="project-search" className="sr-only">Rechercher un projet</label>
              <input
                id="project-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Projet, client ou technologie..."
                className="w-full pl-12 pr-10 py-3 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  aria-label="Effacer la recherche"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Nuage de technologies : un clic filtre les projets */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {ALL_TECHNOLOGIES.map((t) => {
              const active = searchTerm.toLowerCase() === t.toLowerCase();
              return (
                <motion.button
                  key={t}
                  onClick={() => setSearchTerm(active ? '' : t)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-pressed={active}
                  className={`px-3 py-1 text-xs font-mono rounded-md border transition-colors ${
                    active
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300'
                  }`}
                >
                  {t}
                </motion.button>
              );
            })}
          </div>

          {/* Grille */}
          <motion.div layout={!reduce} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((p) => (
                <motion.div
                  key={p.id}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35 }}
                >
                  <TiltCard max={5} className="group h-full">
                    <button
                      type="button"
                      onClick={() => setOpenProject(p)}
                      className="w-full h-full text-left flex flex-col bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-shadow overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/40"
                    >
                      <ProjectCover project={p} />
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {p.title}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-300 mb-4">{p.description}</p>
                        <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-5">
                          <Users size={16} /> {p.client}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {p.technologies.map((t) => (
                            <span key={t} className="text-xs font-mono bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded">
                              {t}
                            </span>
                          ))}
                        </div>
                        <span className="mt-auto inline-flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400">
                          Voir le projet <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </button>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Aucun résultat */}
          <AnimatePresence>
            {filteredProjects.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center py-16"
              >
                <motion.div
                  animate={reduce ? undefined : { rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1 }}
                  className="inline-block mb-4"
                >
                  <Search size={48} className="text-slate-400" />
                </motion.div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Aucun projet trouvé</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6">Essayez un autre mot-clé ou une autre catégorie.</p>
                <button onClick={resetFilters} className="px-5 py-2.5 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
                  Réinitialiser les filtres
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ===== Appel à l'action ===== */}
      <section className="pb-24 md:pb-32">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl p-10 sm:p-14 text-center text-white bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 shadow-2xl"
          >
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Votre projet pourrait être le prochain</h2>
              <p className="text-indigo-100 max-w-2xl mx-auto mb-8 text-lg">
                Racontez-nous votre idée : nous vous aidons à la transformer en une solution concrète et durable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact?sujet=projet"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-indigo-700 font-semibold rounded-full shadow-lg hover:bg-indigo-50 transition transform hover:scale-105"
                >
                  Démarrer un projet <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition"
                >
                  Découvrir nos services
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <ProjectModal project={openProject} onClose={closeProject} />
    </div>
  );
}
