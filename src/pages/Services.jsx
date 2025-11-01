// pages/Services.jsx

import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Database,
  Shield,
  BookOpen,
  ArrowRight,
  Monitor,
  Cloud,
  Layers,
  Activity,
  UserCheck,
} from "lucide-react";

// Updated services data with more detail and new icons
const services = [
  {
    title: "Développement Logiciel",
    description: "Conception et création d'applications web et mobiles sur mesure pour répondre à vos défis métiers et vous donner un avantage concurrentiel.",
    icon: <Monitor size={36} className="text-indigo-600 dark:text-indigo-400" />,
    color: "bg-indigo-100 dark:bg-indigo-900",
  },
  {
    title: "Intelligence Artificielle & Data",
    description: "Exploitation de vos données pour en extraire des insights exploitables. Nous développons des solutions d'IA et de Machine Learning pour automatiser et optimiser vos processus.",
    icon: <Database size={36} className="text-purple-600 dark:text-purple-400" />,
    color: "bg-purple-100 dark:bg-purple-900",
  },
  {
    title: "Cybersécurité",
    description: "Protection de votre infrastructure et de vos données sensibles. Nos experts en cybersécurité auditent vos systèmes et mettent en place des protocoles de défense robustes.",
    icon: <Shield size={36} className="text-red-600 dark:text-red-400" />,
    color: "bg-red-100 dark:bg-red-900",
  },
  {
    title: "Déploiement Cloud",
    description: "Migration, gestion et optimisation de vos applications sur des plateformes cloud comme AWS, Azure et Google Cloud pour une évolutivité et une fiabilité maximales.",
    icon: <Cloud size={36} className="text-sky-600 dark:text-sky-400" />,
    color: "bg-sky-100 dark:bg-sky-900",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
    },
  }),
};

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 dark:bg-slate-900 py-16 lg:py-24">
      <div className="container mx-auto px-6">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Nos Services
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Nous offrons une gamme complète de services technologiques pour aider votre entreprise à se transformer et à innover.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-transparent dark:border-slate-700
                         transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={idx}
              variants={cardVariants}
            >
              <div className={`p-4 rounded-xl inline-block mb-6 ${service.color}`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Call to Action section */}
        <div className="text-center mt-20">
          <motion.div
            className="bg-indigo-600 dark:bg-indigo-800 text-white rounded-2xl p-8 lg:p-12"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Prêt à discuter de votre projet ?
            </h3>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Contactez notre équipe pour une consultation gratuite et un devis personnalisé.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 font-semibold rounded-full shadow-lg hover:scale-105 transition-transform"
            >
              Commencer un projet
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}