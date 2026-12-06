// components/AboutSection.jsx

import { BookOpenText, Handshake, Lightbulb, SquareKanban, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import React from "react";

const principles = [
  {
    icon: <Lightbulb className="w-8 h-8 text-indigo-500" />,
    title: "Innovation Ciblée",
    desc: "Nous créons des solutions basées sur les technologies de pointe pour répondre précisément aux défis de votre entreprise.",
  },
  {
    icon: <SquareKanban className="w-8 h-8 text-green-500" />,
    title: "Excellence Technique",
    desc: "Notre engagement est de livrer des produits numériques de la plus haute qualité, robustes et sécurisés.",
  },
  {
    icon: <Handshake className="w-8 h-8 text-blue-500" />,
    title: "Partenariat Stratégique",
    desc: "Nous collaborons étroitement avec vous pour comprendre vos besoins et vous accompagner à chaque étape du projet.",
  },
  {
    icon: <BookOpenText className="w-8 h-8 text-orange-500" />,
    title: "Transfert de Compétences",
    desc: "Nous ne nous contentons pas de livrer un produit, nous renforçons aussi vos équipes avec des formations sur mesure.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-slate-900/60 relative">
      <div className="container mx-auto px-6 lg:px-8">
        
        {/* En-tête de la section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full mb-3">
            Pourquoi DTech-Africa ?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Notre Philosophie
          </h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto mt-2 rounded-full"></div>
          <p className="mt-6 text-gray-600 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
            Nous transformons vos défis en opportunités numériques grâce à une approche basée sur l'innovation, la collaboration et l'excellence.
          </p>
        </div>

        {/* Grille des cartes */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {principles.map((item, idx) => (
            <motion.div
              key={idx}
              className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 shadow-lg rounded-2xl p-8 text-center transition-all transform hover:-translate-y-1 hover:shadow-xl group"
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <div className="mx-auto mb-6 flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 transition-colors">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Lien vers la page complète À Propos */}
        <div className="mt-14 text-center">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold hover:text-indigo-700 dark:hover:text-indigo-300 transition-all text-base group"
          >
            <span>Découvrir toute notre histoire et notre équipe</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}