// components/Partners.jsx
import React from 'react';
import { motion } from 'framer-motion';
import partner1 from "../assets/partner-logo-1.svg";
import partner2 from "../assets/partner-logo-2.svg";
import partner3 from "../assets/partner-logo-3.svg";
import partner4 from "../assets/partner-logo-4.svg";
import partner5 from "../assets/partner-logo-5.svg";

// Données des partenaires
const PARTNERS = [
  {
    id: 1,
    name: "TechHub Bénin",
    logo: partner1,
    description: "Hub d'innovation technologique",
  },
  {
    id: 2,
    name: "Digital Africa",
    logo: partner2,
    description: "Accélérateur de startups",
  },
  {
    id: 3,
    name: "Smart Africa",
    logo: partner3,
    description: "Alliance pour la transformation numérique",
  },
  {
    id: 4,
    name: "UAC-IFRI",
    logo: partner4,
    description: "Institut de Formation et de Recherche en Informatique",
  },
  {
    id: 5,
    name: "Africa Code Week",
    logo: partner5,
    description: "Initiative d'alphabétisation numérique",
  }
];

const PartnerCard = ({ partner }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="bg-white dark:bg-slate-800 rounded-xl p-8 flex flex-col items-center text-center hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
  >
    <div className="relative w-full h-24 mb-6 flex items-center justify-center">
      {partner.logo ? (
        <img
          src={partner.logo}
          alt={partner.name}
          className="h-full w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
        />
      ) : (
        <span className="text-gray-400 dark:text-gray-500 text-sm">Logo non disponible</span>
      )}
    </div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
      {partner.name}
    </h3>
    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
      {partner.description}
    </p>
  </motion.div>
);

export default function Partners() {
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Nos Partenaires
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Ensemble, nous construisons l'avenir numérique de l'Afrique.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {PARTNERS.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}