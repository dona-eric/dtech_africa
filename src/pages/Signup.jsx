// pages/Signup.jsx

import React from "react";
import { motion } from "framer-motion";
import SignupForm from "../components/SignupForm";
import { Code, Cpu, Layers, BookOpen, Shield, BarChart2 } from "lucide-react";

// Données des programmes ajustées pour correspondre à la page Formations
const programs = [
  {
    title: "Développement Full-Stack",
    icon: <Code size={28} className="text-indigo-600 dark:text-indigo-400" />,
    description: "Maîtrisez les technologies front-end et back-end pour créer des applications web complètes.",
  },
  {
    title: "Intelligence Artificielle & Data",
    icon: <Cpu size={28} className="text-purple-600 dark:text-purple-400" />,
    description: "Apprenez les fondamentaux de l'IA et de la Data Science pour transformer les données en valeur.",
  },
  {
    title: "Cybersécurité Avancée",
    icon: <Shield size={28} className="text-red-600 dark:text-red-400" />,
    description: "Développez une expertise en défense et protection des systèmes d'information.",
  },
  {
    title: "Analyse de Données & Visualisation",
    icon: <BarChart2 size={28} className="text-emerald-600 dark:text-emerald-400" />,
    description: "Explorez, nettoyez et visualisez des données pour des analyses stratégiques.",
  },
];

export default function Signup() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white py-16 lg:py-24">
      {/* Header */}
      <header className="text-center mb-16 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
        >
          S'inscrire à une formation
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg"
        >
          Démarrez votre parcours d'apprentissage en choisissant l'une de nos formations axées sur les compétences techniques les plus demandées.
        </motion.p>
      </header>

      {/* Programs & Form */}
      <section className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Programs */}
        <div className="space-y-6">
          {programs.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 border dark:border-slate-700 p-6 rounded-2xl shadow-lg
                         flex items-start gap-4 transform transition-all hover:scale-[1.02] hover:shadow-xl cursor-pointer"
            >
              <div className="p-3 rounded-lg bg-gray-100 dark:bg-slate-900">
                {p.icon}
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{p.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Signup Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-slate-800 border dark:border-slate-700 p-6 rounded-2xl shadow-xl"
        >
          <SignupForm />
        </motion.div>
      </section>

      {/* Footer Note */}
      <motion.section
        className="text-center mt-16 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Un membre de notre équipe vous contactera sous peu pour finaliser votre inscription et répondre à vos questions.
        </p>
      </motion.section>
    </main>
  );
}