// pages/Services.jsx

import React from "react";
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';
import {
  Code,
  Database,
  Shield,
  Cloud,
  ArrowRight,
  Search,
  Rocket,
  TrendingUp
} from "lucide-react";

// Données des services
const services = [
  { title: "Développement sur Mesure", description: "Création d'applications web et mobiles performantes, conçues pour répondre précisément à vos besoins.", icon: Code },
  { title: "Science des Données & IA", description: "Transformation de vos données en insights stratégiques grâce à l'IA et au Machine Learning.", icon: Database },
  { title: "Cybersécurité & Audit", description: "Protection de vos actifs numériques avec des audits de sécurité et des stratégies de défense robustes.", icon: Shield },
  { title: "Architecture Cloud & DevOps", description: "Conception d'infrastructures cloud évolutives et automatisation de vos déploiements pour une efficacité maximale.", icon: Cloud },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function Services() {
  return (
    <div className="bg-white dark:bg-primary-dark text-slate-800 dark:text-slate-200 min-h-screen">
      {/* En-tête */}
      <header className="text-center py-28 px-6 border-b dark:border-slate-800 bg-slate-50 dark:bg-primary">
        <motion.h1 initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-4">
          Services Technologiques
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.7 }}
          className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Nous offrons une gamme complète de services pour transformer vos idées en solutions numériques robustes et performantes.
        </motion.p>
      </header>

      {/* Grille des Services */}
      <main className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              className="group bg-white dark:bg-primary rounded-lg border dark:border-slate-200 dark:border-slate-800 p-8 transition-all duration-300 hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-2xl"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={idx}
            >
              <service.icon className="w-10 h-10 text-accent dark:text-accent mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{service.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6">{service.description}</p>
              <Link to="/contact" className="inline-flex items-center gap-2 font-semibold text-slate-500 dark:text-slate-400 group-hover:text-accent dark:group-hover:text-accent transition-colors">
                Discuter de votre projet <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform"/>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Appel à l'action */}
      <section className="py-24 px-6 border-t dark:border-slate-800 bg-slate-50 dark:bg-primary">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Prêt à démarrer ?</h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-8">
            Contactez-nous dès aujourd'hui pour une consultation gratuite et découvrez comment nous pouvons vous aider à atteindre vos objectifs.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-white font-semibold rounded-lg shadow-lg hover:bg-accent-hover hover:scale-105 transition-all duration-300">
              Demander un devis
          </Link>
        </div>
      </section>
    </div>
  );
}