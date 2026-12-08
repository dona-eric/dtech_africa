// pages/Home.jsx
// Page d'accueil, dans l'esprit des affiches de la charte : aplats bleu roi et noir, titres blancs,
// photos de personnes en tenue DTech-Africa. Volontairement sobre : peu d'éléments par section.
// Les contenus viennent des mêmes données que les pages dédiées.

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import { fadeUp, NetworkMotif, Wave } from '../components/ui/motion';
import ProjectCover from '../components/ProjectCover';
import { SERVICES } from '../data/services';
import { PROJECTS_DATA } from '../data/projects';
import { FORMATIONS_DATA } from '../data/formations';
// Photos d'illustration tirées de la charte graphique (personnes en tenue DTech-Africa)
import photoPortable from '../assets/brand/equipe-portable.webp';
import photoBureau from '../assets/brand/equipe-bureau.webp';
import photoFormation from '../assets/brand/formation-support.webp';

const PRINCIPLES = ['Innovation ciblée', 'Excellence technique', 'Partenariat stratégique', 'Transfert de compétences'];

// Numéro à deux chiffres : 01, 02...
const num = (i) => String(i + 1).padStart(2, '0');

// Petit libellé au-dessus des titres de section
function Eyebrow({ children, light = false }) {
  return (
    <p className={`text-xs font-bold uppercase tracking-[0.18em] mb-4 ${light ? 'text-brand-200' : 'text-brand-600 dark:text-brand-300'}`}>
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-600 to-brand-800 text-white">
      <NetworkMotif className="absolute -left-16 top-10 w-72 h-72 text-white/10" />
      <div className="container mx-auto px-6 pt-14 pb-28 md:pt-20 md:pb-36 relative grid lg:grid-cols-2 gap-14 items-center">
        <div className="text-center lg:text-left">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <Eyebrow light>Solutions numériques & formations tech au Bénin</Eyebrow>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-tight mb-6"
          >
            Accélérez votre innovation avec nos solutions numériques
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg text-brand-100 max-w-xl mx-auto lg:mx-0 mb-9"
          >
            Notre équipe crée des solutions digitales sur mesure et forme vos collaborateurs pour propulser votre
            organisation vers l'avenir.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Link
              to="/contact?sujet=projet"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-7 py-3.5 bg-white text-brand-700 font-bold rounded-full shadow-lg shadow-black/20 hover:bg-brand-50 transition transform hover:scale-105"
            >
              Discutons de votre projet <ArrowRight size={18} />
            </Link>
            <Link
              to="/formations"
              className="inline-flex items-center justify-center whitespace-nowrap px-7 py-3.5 border-2 border-white/50 text-white font-bold rounded-full hover:bg-white/10 transition"
            >
              Découvrir nos formations
            </Link>
          </motion.div>
        </div>

        {/* Photo dans une arche, comme sur les affiches de la charte */}
        <div className="relative w-full max-w-md mx-auto">
          <div className="absolute -top-6 right-2 w-56 h-56 rounded-full border-[10px] border-white/15" aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative mx-auto w-64 sm:w-80 aspect-[4/5] rounded-t-[8rem] sm:rounded-t-[10rem] rounded-b-[2.5rem] overflow-hidden ring-8 ring-white/20 shadow-2xl bg-brand-800"
          >
            <img
              src={photoPortable}
              alt="Homme souriant en polo DTech-Africa, un ordinateur portable à la main"
              width="800"
              height="1182"
              fetchpriority="high"
              className="w-full h-full object-cover object-top"
            />
          </motion.div>
        </div>
      </div>
      {/* Vague de transition vers la section suivante */}
      <Wave className="absolute bottom-0 inset-x-0 h-12 md:h-20 text-brand-50 dark:text-slate-900 translate-y-px" />
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="pt-16 pb-24 md:pb-28 bg-brand-50 dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} className="max-w-2xl mx-auto text-center mb-14">
          <Eyebrow>Nos services</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Quatre expertises pour réussir votre transformation numérique
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div key={s.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="h-full">
              <Link
                to={`/services#${s.id}`}
                className="group h-full flex flex-col p-7 rounded-3xl bg-white dark:bg-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <span className="font-display font-bold text-4xl text-brand-200 dark:text-brand-800 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors mb-5">
                  {num(i)}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{s.tagline}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
                  En savoir plus <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="py-24 md:py-28 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative max-w-md mx-auto w-full pb-6 pl-6"
        >
          <div className="absolute left-0 bottom-0 w-2/3 h-2/3 rounded-3xl bg-brand-600" aria-hidden="true" />
          <img
            src={photoBureau}
            alt="Homme en polo DTech-Africa travaillant sur un ordinateur portable à son bureau"
            width="800"
            height="1180"
            loading="lazy"
            className="relative w-full aspect-[4/5] object-cover rounded-3xl shadow-2xl"
          />
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} className="text-center lg:text-left">
          <Eyebrow>Pourquoi DTech-Africa ?</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-5">
            Des passionnés derrière chaque ligne de code
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
            Nous ne nous contentons pas de créer des technologies. Notre équipe, basée à Abomey-Calavi, travaille à vos
            côtés pour transformer vos défis en opportunités.
          </p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-left max-w-md mx-auto lg:mx-0 mb-9">
            {PRINCIPLES.map((p) => (
              <li key={p} className="flex items-center gap-3 font-semibold text-slate-800 dark:text-slate-100">
                <span className="w-5 h-0.5 bg-brand-600 dark:bg-brand-400 flex-shrink-0" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <Link
            to="/about"
            className="group inline-flex items-center gap-2 font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 transition"
          >
            Rencontrer l'équipe
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const featured = PROJECTS_DATA.slice(0, 3);
  return (
    <section className="py-24 md:py-28 bg-slate-950 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center md:text-left">
            <Eyebrow light>Réalisations</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Projets à la une</h2>
          </motion.div>
          <Link
            to="/projects"
            className="group self-center md:self-auto inline-flex items-center gap-2 font-semibold text-brand-300 hover:text-white transition"
          >
            Voir tous les projets <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((p, i) => (
            <motion.div key={p.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="h-full">
              <Link
                to="/projects"
                className="group h-full flex flex-col bg-white dark:bg-slate-800 rounded-3xl overflow-hidden hover:-translate-y-1 transition-transform"
              >
                <ProjectCover project={p} />
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{p.description}</p>
                  <p className="mt-auto text-xs text-slate-500 dark:text-slate-400">Client : {p.client}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedFormations() {
  return (
    <section className="py-24 md:py-28 bg-brand-50 dark:bg-slate-900">
      <div className="container mx-auto px-6 grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 relative max-w-xs sm:max-w-sm mx-auto w-full"
        >
          <img
            src={photoFormation}
            alt="Femme en polo DTech-Africa présentant un support de formation en intelligence artificielle"
            width="800"
            height="1182"
            loading="lazy"
            className="relative w-full aspect-[4/5] object-cover object-top rounded-t-[10rem] sm:rounded-t-[12rem] rounded-b-[2.5rem] ring-8 ring-white dark:ring-slate-800 shadow-2xl"
          />
        </motion.div>

        <div className="lg:col-span-3">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} className="text-center lg:text-left mb-8">
            <Eyebrow>Formations</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Développez les compétences que le marché s'arrache
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Des parcours intensifs et 100% pratiques, en ligne ou en présentiel.
            </p>
          </motion.div>
          {/* Liste simple des parcours */}
          <ul className="divide-y divide-brand-200 dark:divide-slate-700 border-y border-brand-200 dark:border-slate-700 mb-9">
            {FORMATIONS_DATA.map((f, i) => (
              <motion.li key={f.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}>
                <Link to="/formations#catalogue" className="group flex items-center justify-between gap-4 py-4">
                  <span>
                    <span className="block font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                      {f.title}
                    </span>
                    <span className="block text-sm text-slate-500 dark:text-slate-400">
                      {f.category} · {f.duration}
                    </span>
                  </span>
                  <ArrowRight size={18} className="flex-shrink-0 text-brand-600 dark:text-brand-300 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.li>
            ))}
          </ul>
          <div className="text-center lg:text-left">
            <Link
              to="/formations"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-600 text-white font-bold hover:bg-brand-700 transition shadow-lg shadow-brand-600/25"
            >
              Réserver ma place <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-24 md:py-28 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl p-10 sm:p-14 text-center text-white bg-slate-950 dark:bg-brand-700 shadow-2xl"
        >
          <NetworkMotif className="absolute -right-8 -top-10 w-56 h-56 text-brand-500/40 dark:text-white/10" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Prêt à transformer votre vision en réalité digitale ?</h2>
            <p className="text-slate-300 dark:text-brand-100 max-w-2xl mx-auto mb-8 text-lg">
              Parlez-nous de votre projet : un membre de l'équipe vous répond et vous propose un premier échange.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact?sujet=projet"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand-600 dark:bg-white text-white dark:text-brand-700 font-bold rounded-full shadow-lg hover:bg-brand-500 dark:hover:bg-brand-50 transition transform hover:scale-105"
              >
                Discutons de votre projet <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/partenaires"
                className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white/40 text-white font-bold rounded-full hover:bg-white/10 transition"
              >
                Devenir partenaire
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  usePageMeta({ path: '/' });

  return (
    <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <Hero />
      <ServicesSection />
      <WhyUs />
      <FeaturedProjects />
      <FeaturedFormations />
      <FinalCta />
    </div>
  );
}
