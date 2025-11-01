// components/ServicesShowcase.jsx

import React from 'react';
import { Code, Users, Lightbulb } from 'lucide-react';

const services = [
  {
    icon: <Code size={40} />,
    title: 'Développement de solutions',
    description: 'De l’application mobile au logiciel d’entreprise, nous codons des solutions robustes et évolutives.'
  },
  {
    icon: <Lightbulb size={40} />,
    title: 'Innovation et conseil',
    description: 'Nous aidons les entreprises à identifier les opportunités numériques et à élaborer des stratégies technologiques.'
  },
  {
    icon: <Users size={40} />,
    title: 'Formation et mentorat',
    description: 'Nous formons votre équipe aux dernières technologies pour renforcer vos compétences internes.'
  }
];

export default function ServicesShowcase() {
  return (
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        Nos domaines d'expertise
      </h2>
      <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12">
        Nous transformons vos idées en produits numériques performants.
      </p>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="p-8 border rounded-lg dark:border-slate-700">
            <div className="text-indigo-600 dark:text-indigo-400 mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">{service.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}