import React from 'react';
import { Link } from 'react-router-dom';

export default function CtaSection() {
  return (
    <div className="container mx-auto px-4">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Prêt à transformer votre vision en réalité digitale ?
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Contactez-nous dès aujourd'hui pour discuter de votre projet et découvrir comment nous pouvons vous aider à atteindre vos objectifs.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-white text-indigo-600 font-semibold px-8 py-4 rounded-lg hover:bg-opacity-90 transition-colors duration-200"
        >
          Commencer votre projet
        </Link>
      </div>
    </div>
  );
}