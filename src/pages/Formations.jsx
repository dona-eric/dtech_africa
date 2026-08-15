// pages/Formations.jsx

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  User,
  Clock,
  ArrowRight,
  Shield,
  BarChart2,
  Brain,
  CheckCircle2,
  X,
  Send,
  HelpCircle,
  ChevronDown,
  Award,
  Laptop,
  Sparkles,
  Layers,
  BookOpen
} from "lucide-react";

// Données des formations
const FORMATIONS_DATA = [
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
    badgeColor: "bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300"
  },
];

// Piliers de la méthode DTech
const PILIERS = [
  {
    icon: Laptop,
    title: "100% Pratique & Projets Réels",
    desc: "Pas de cours théoriques ennuyeux. Vous construisez des projets concrets adaptés au marché africain et international."
  },
  {
    icon: User,
    title: "Formateurs & Mentors Experts",
    desc: "Un accompagnement individuel par des Data Scientists et Ingenieurs Logiciel en activité dans l'industrie."
  },
  {
    icon: Layers,
    title: "Format Hybride & Souple",
    desc: "Suivez vos cours en ligne ou en présentiel avec des horaires adaptés aux étudiants et professionnels."
  },
  {
    icon: Award,
    title: "Attestation & Insertion",
    desc: "Recevez une certification reconnue et intégrez notre réseau de talents pour des opportunités."
  }
];

// FAQ
const FAQ_ITEMS = [
  {
    question: "Comment s'inscrire et quelles sont les modalités de paiement ?",
    answer: "Vous pouvez vous inscrire directement via le bouton 'S'inscrire' sur la formation choisie. Nous acceptons les paiements par Mobile Money (MTN, Moov) et virement bancaire. Des facilités de paiement en tranches sont également disponibles."
  },
  {
    question: "Les formations sont-elles adaptées aux débutants ?",
    answer: "Oui ! Nos programmes sont structurés par niveaux. Certains modules démarrent par les fondamentaux avant d'aborder des projets avancés."
  },
  {
    question: "Obtient-on une attestation / certificat à la fin ?",
    answer: "Absolument. Chaque participant qui valide les projets pratiques de fin de parcours reçoit une attestation de formation certifiée par DTech-Africa."
  },
  {
    question: "Comment se déroulent les cours en ligne et en présentiel ?",
    answer: "Les cours combinent des sessions en direct (webinaires interactifs), des exercices pratiques sur notre plateforme, et des ateliers de mentorat individuel."
  }
];

const CATEGORIES = ["Toutes", "Data & IA", "Développement Web", "Cybersécurité"];

export default function Formations() {
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [selectedFormation, setSelectedFormation] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    modalite: "En ligne",
    message: ""
  });

  const filteredFormations = selectedCategory === "Toutes"
    ? FORMATIONS_DATA
    : FORMATIONS_DATA.filter(f => f.category === selectedCategory);

  const handleEnrollClick = (formation) => {
    setSelectedFormation(formation);
    setSubmitted(false);
  };

  const handleCloseModal = () => {
    setSelectedFormation(null);
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Auto reset after 3s
      setTimeout(() => {
        handleCloseModal();
      }, 2500);
    }, 500);
  };

  return (
    <div className="bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white min-h-screen py-12 lg:py-20">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* En-tête de la page */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full mb-4">
            Bootcamps & Formations DTech-Africa
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Nos Programmes de Formation
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Acquérez les compétences numériques les plus recherchées grâce à des parcours 100% pratiques animés par des experts.
          </p>

          {/* Filtres par Catégorie */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                    : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grille des formations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFormations.map((formation, index) => {
            const Icon = formation.icon;
            return (
              <motion.div
                key={formation.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1"
              >
                <div>
                  {/* Badge & Icone */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3.5 rounded-2xl text-white ${formation.color} shadow-md`}>
                      <Icon size={26} />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${formation.badgeColor}`}>
                      {formation.badge}
                    </span>
                  </div>

                  {/* Titre & Description */}
                  <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {formation.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {formation.description}
                  </p>

                  {/* Détails */}
                  <div className="space-y-2.5 text-sm mb-6 border-t border-b border-slate-100 dark:border-slate-700/60 py-4">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Clock size={16} className="text-indigo-500 flex-shrink-0" />
                      <span>Durée : <strong>{formation.duration}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Laptop size={16} className="text-indigo-500 flex-shrink-0" />
                      <span>Format : <strong>{formation.modalite}</strong></span>
                    </div>
                    <div className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <User size={16} className="text-indigo-500 mt-1 flex-shrink-0" />
                      <span className="line-clamp-1">Public : <strong>{formation.target}</strong></span>
                    </div>
                  </div>

                  {/* Compétences clés */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-400 mb-2">
                      Compétences clés :
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {formation.skills.map((skill) => (
                        <span 
                          key={skill}
                          className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700/60 rounded-md text-xs font-medium text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-600/50"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bouton d'action */}
                <button
                  onClick={() => handleEnrollClick(formation)}
                  className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 group-hover:shadow-indigo-500/20"
                >
                  <span>S'inscrire à cette session</span>
                  <ArrowRight size={18} />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Section Méthode DTech-Africa */}
        <div className="mt-24 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
              La Méthode DTech-Africa
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Une pédagogie axée sur l'excellence, la pratique intensive et l'accompagnement personnalisé.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PILIERS.map((pilier, idx) => {
              const PilierIcon = pilier.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-md text-center"
                >
                  <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/40 rounded-2xl flex items-center justify-center mx-auto mb-4 text-indigo-600 dark:text-indigo-400">
                    <PilierIcon size={26} />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {pilier.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pilier.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section FAQ Accordéon */}
        <div className="mt-24 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-semibold text-sm mb-2">
              <HelpCircle size={18} />
              Questions fréquentes
            </span>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Foire Aux Questions (FAQ)
            </h2>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left font-semibold text-slate-900 dark:text-white flex justify-between items-center gap-4 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown 
                    size={20} 
                    className={`text-slate-400 transition-transform duration-300 flex-shrink-0 ${openFaq === idx ? "rotate-180 text-indigo-600" : ""}`} 
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 pt-2 text-slate-600 dark:text-slate-300 text-sm leading-relaxed border-t border-slate-100 dark:border-slate-700/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Section Appel à l'action final */}
        <div className="mt-24">
          <motion.div
            className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 rounded-3xl p-8 lg:p-14 text-center text-white shadow-xl relative overflow-hidden max-w-5xl mx-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-extrabold mb-4">
                Vous souhaitez une formation sur-mesure pour votre entreprise ?
              </h3>
              <p className="text-indigo-100 text-base md:text-lg mb-8 max-w-2xl mx-auto">
                Nous concevons des programmes intra-entreprises adaptés aux besoins spécifiques de vos équipes techniques.
              </p>
              <a 
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-700 font-bold rounded-full shadow-lg hover:bg-indigo-50 transition-all transform hover:scale-105"
              >
                <span>Demander un devis entreprise</span>
                <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Modal d'Inscription Rapide */}
      <AnimatePresence>
        {selectedFormation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 dark:border-slate-700 relative"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 dark:hover:text-white p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <X size={20} />
              </button>

              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Demande envoyée avec succès !
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Merci {formData.name || "cher candidat"}. Notre équipe pédagogique vous recontactera sous 24h sur votre téléphone / WhatsApp pour finaliser votre inscription.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="mb-6">
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      Pré-inscription
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                      {selectedFormation.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Durée : {selectedFormation.duration} • Format : {selectedFormation.modalite}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Jean Koffi"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="jean@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Téléphone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+229 01 00 00 00"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Format préféré
                      </label>
                      <select
                        value={formData.modalite}
                        onChange={(e) => setFormData({ ...formData, modalite: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                      >
                        <option value="En ligne">En ligne (Live Zoom / Google Meet)</option>
                        <option value="Présentiel">Présentiel (Atelier pratique)</option>
                        <option value="Hybride">Hybride (En ligne + Présentiel)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Message ou questions (optionnel)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Avez-vous des attentes particulières ?"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-2"
                    >
                      <Send size={18} />
                      <span>Valider ma pré-inscription</span>
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}