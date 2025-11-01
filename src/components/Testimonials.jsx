// components/Testimonials.jsx

import React from "react";
import { motion } from "framer-motion";

// Utilisation d'une image placeholder pour le moment
const client1 = "https://via.placeholder.com/150";
const client2 = "https://via.placeholder.com/150";

// Utilisation de placeholders pour les logos des partenaires
const partner1 = "https://via.placeholder.com/200x100";
const partner2 = "https://via.placeholder.com/200x100";
const partner3 = "https://via.placeholder.com/200x100";
const partner4 = "https://via.placeholder.com/200x100";
const partner5 = "https://via.placeholder.com/200x100";

// Données des témoignages (ajustées pour la perspective d'entreprise)
const testimonialsData = [
  { 
    id: 1, 
    quote: "La solution d'IA que Dtech Africa a développée pour nous a non seulement optimisé nos opérations, mais elle a aussi ouvert de nouvelles opportunités de marché. Leur expertise est inégalable.", 
    author: "Fatou Diop", 
    role: "Directrice de l'Innovation, TechHub", 
    image: client1 
  },
  { 
    id: 2, 
    quote: "Leur approche collaborative et leur sens du détail nous ont permis de lancer notre application mobile dans les temps et au-delà de nos attentes. Un partenariat stratégique indispensable.", 
    author: "Jean Marc", 
    role: "CEO, Innovate Corp.", 
    image: client2 
  },
  { 
    id: 3, 
    quote: "Nous cherchions une équipe capable de transformer des données complexes en outils visuels pour nos clients. Dtech Africa a livré un tableau de bord intuitif qui a révolutionné nos analyses.", 
    author: "Amina Touré", 
    role: "Responsable Data, Global Solutions", 
    image: client1 
  }
];

// Logos des partenaires (réels ou fictifs)
const partners = [
  { id: 1, logo: partner1, alt: "Logo Partenaire 1" },
  { id: 2, logo: partner2, alt: "Logo Partenaire 2" },
  { id: 3, logo: partner3, alt: "Logo Partenaire 3" },
  { id: 4, logo: partner4, alt: "Logo Partenaire 4" },
  { id: 5, logo: partner5, alt: "Logo Partenaire 5" },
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
    <section id="testimonials" className="bg-gray-50 dark:bg-slate-900 py-16 lg:py-24">
      <div className="container mx-auto px-6">
        
        {/* En-tête de la section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Ce que nos clients disent de nous
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Notre succès se mesure à l'impact que nous avons sur la croissance et l'innovation de nos clients.
          </p>
        </div>

        {/* Grille des témoignages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>

        {/* Section Partenaires */}
        <div className="mt-20">
          <h4 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">
            Ils nous font confiance
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16 opacity-70">
            {partners.map((partner) => (
              <motion.img
                key={partner.id}
                src={partner.logo}
                alt={partner.alt}
                className="w-24 md:w-32 h-auto grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer"
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}