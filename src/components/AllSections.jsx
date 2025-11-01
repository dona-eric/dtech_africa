// src/components/AllSections.jsx

import React from 'react';
import Hero from './Hero';
import About from './About';
import Services from './Services';
import Portfolio from './PortfolioShowcase';
import Testimonials from './Testimonials';
import Formations from './Formations';
import Partners from './Partners';
import ContactForm from './ContactForm';

export default function AllSections(){
  return (
    <div className="space-y-24 lg:space-y-32">
      {/* 1. Section Héro - La première impression */}
      <Hero />

      {/* 2. Section "À propos" - Qui nous sommes et notre mission */}
      <section id="about">
        <About />
      </section>

      {/* 3. Section Portfolio - La preuve concrète de notre savoir-faire */}
      <section id="portfolio">
        <Portfolio />
      </section>

      {/* 4. Section Témoignages - La preuve sociale, ce que disent nos clients */}
      <section id="testimonials">
        <Testimonials />
      </section>

      {/* 5. Section Services - Ce que nous proposons, maintenant que vous êtes convaincu */}
      <section id="services">
        <Services />
      </section>

      {/* 6. Section Formations - Une offre de valeur additionnelle */}
      <section id="formations">
        <Formations />
      </section>

      {/* 7. Section Partenaires - Notre écosystème */}
      <section id="partners">
        <Partners />
      </section>

      {/* 8. Section Contact - L'appel à l'action final */}
      <section id="contact" className="container mx-auto px-6">
        <ContactForm />
      </section>
    </div>
  )
}