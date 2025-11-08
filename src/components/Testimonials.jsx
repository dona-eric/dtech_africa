// components/Testimonials.jsx

import React from "react";
import { motion } from "framer-motion";

// Données des témoignages avec des images d'avatar en ligne
const testimonialsData = [
  {
    id: 1,
    quote: "L'équipe de DTECH Africa a révolutionné notre présence en ligne. Leur approche stratégique et leur expertise technique ont dépassé nos attentes.",
    author: "Amadou Diallo",
    role: "Directeur Général, Groupe Diallo & Fils",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=faces&q=80"
  },
  {
    id: 2,
    quote: "Un service client exceptionnel et une équipe réactive. Notre site e-commerce a vu ses ventes augmenter de 150% après leur intervention.",
    author: "Aïssatou Bâ",
    role: "Fondatrice, Mode Africaine Élégante",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces&q=80"
  },
  {
    id: 3,
    quote: "Leur expertise en développement d'applications mobiles est tout simplement impressionnante. Livraison dans les délais et qualité irréprochable.",
    author: "Koffi Mensah",
    role: "PDG, Tech Solutions Africa",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=faces&q=80"
  },
  {
    id: 4,
    quote: "Formation professionnelle de haute qualité. Nos équipes ont pu rapidement maîtriser les outils et technologies enseignés.",
    author: "Fatoumata Keita",
    role: "DRH, Entreprise Générale des Bâtiments",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=faces&q=80"
  },
  {
    id: 5,
    quote: "Un accompagnement personnalisé qui a permis à notre startup de se lancer avec des bases solides. Vraiment professionnel !",
    author: "Idriss Diop",
    role: "Co-fondateur, AgriTech Solutions",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=faces&q=80"
  },
  {
    id: 6,
    quote: "Leur approche centrée utilisateur a totalement transformé notre application. Les retours de nos clients sont extrêmement positifs.",
    author: "Aminata Bamba",
    role: "Chef de Projet Digital, Innovation Lab",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=faces&q=80"
  }
];

const TestimonialCard = ({ quote, author, role, image }) => (
  <motion.div
    className="bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-2xl p-8 
               shadow-lg transform transition-all duration-300 hover:scale-[1.02]
               flex flex-col items-center text-center"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <img
      src={image}
      alt={author}
      className="w-16 h-16 rounded-full object-cover mb-4 ring-2 ring-indigo-500"
    />
    <p className="text-gray-600 dark:text-gray-300 italic text-lg leading-relaxed mb-4">
      “{quote}”
    </p>
    <div>
      <h4 className="font-semibold text-gray-900 dark:text-white">{author}</h4>
      <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
        {role}
      </p>
    </div>
  </motion.div>
);

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300 rounded-full mb-4">
            Témoignages
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Ce que nos clients disent de nous
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Découvrez les retours de nos clients satisfaits qui ont fait confiance à nos solutions innovantes.
          </p>
        </div>

        {/* Grille des témoignages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}