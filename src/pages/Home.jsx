// pages/Home.jsx
// Page d'accueil : en-tête animé, services, pourquoi nous choisir, projets et formations à la une,
// partenariats et appel à l'action. Les contenus viennent des mêmes données que les pages dédiées.

import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Lightbulb,
  SquareKanban,
  Handshake,
  BookOpenText,
  Check,
  Clock,
  Sparkles,
  BrainCircuit,
  Rocket,
  GraduationCap,
  Megaphone,
  Network,
  Users,
} from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import { fadeUp, SectionHeader, TiltCard, AnimatedBlobs } from '../components/ui/motion';
import ProjectCover from '../components/ProjectCover';
import { SERVICES } from '../data/services';
import { PROJECTS_DATA } from '../data/projects';
import { FORMATIONS_DATA } from '../data/formations';

/* ------------------------------------------------------------------ */
/* Données propres à l'accueil                                         */
/* ------------------------------------------------------------------ */

const PRINCIPLES = [
  {
    icon: Lightbulb,
    title: 'Innovation ciblée',
    desc: 'Nous créons des solutions basées sur les technologies de pointe pour répondre précisément aux défis de votre entreprise.',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    icon: SquareKanban,
    title: 'Excellence technique',
    desc: 'Notre engagement est de livrer des produits numériques de la plus haute qualité, robustes et sécurisés.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Handshake,
    title: 'Partenariat stratégique',
    desc: 'Nous collaborons étroitement avec vous pour comprendre vos besoins et vous accompagner à chaque étape du projet.',
    gradient: 'from-indigo-500 to-blue-600',
  },
  {
    icon: BookOpenText,
    title: 'Transfert de compétences',
    desc: 'Nous ne nous contentons pas de livrer un produit : nous renforçons aussi vos équipes avec des formations sur mesure.',
    gradient: 'from-purple-500 to-fuchsia-600',
  },
];

const PARTNER_BENEFITS = [
  { icon: Megaphone, title: 'Visibilité accrue', desc: "Bénéficiez d'une exposition privilégiée auprès de notre communauté et de nos clients." },
  { icon: Rocket, title: 'Opportunités commerciales', desc: 'Accédez à des projets innovants et élargissez votre portefeuille clients.' },
  { icon: Network, title: 'Réseau professionnel', desc: 'Échangez avec des experts et développez votre réseau professionnel.' },
];

/* ------------------------------------------------------------------ */
/* Illustration de l'en-tête                                           */
/* ------------------------------------------------------------------ */

function HeroVisual() {
  const reduce = useReducedMotion();
  const float = (delay, distance = 10) =>
    reduce ? {} : { animate: { y: [0, -distance, 0] }, transition: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay } };
  const bars = [40, 62, 48, 75, 58, 88, 70];

  return (
    <div className="relative h-[24rem] sm:h-[28rem] w-full max-w-lg mx-auto" aria-hidden="true">
      {/* Fenêtre principale : tableau de bord */}
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute inset-x-4 top-8 sm:inset-x-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-700">
          <span className="w-3 h-3 rounded-full bg-red-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-emerald-400" />
          <span className="ml-3 h-5 flex-1 rounded-md bg-slate-200/70 dark:bg-slate-700/70" />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="h-2.5 w-24 rounded-full bg-slate-200 dark:bg-slate-700 mb-2" />
              <div className="h-4 w-36 rounded-full bg-slate-800 dark:bg-slate-200" />
            </div>
            <div className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
              En ligne
            </div>
          </div>
          <div className="h-36 sm:h-44 flex items-end gap-2 sm:gap-3">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-lg bg-gradient-to-t from-indigo-600 to-purple-400"
                initial={{ height: '0%' }}
                animate={reduce ? { height: `${h}%` } : { height: [`${h * 0.6}%`, `${h}%`, `${h * 0.8}%`, `${h}%`] }}
                transition={
                  reduce
                    ? { duration: 0.6, delay: 0.5 + i * 0.08 }
                    : { duration: 6, delay: 0.5 + i * 0.1, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }
                }
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Cartes flottantes */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 }} className="absolute left-0 top-0 z-10">
        <motion.div {...float(0)} className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700">
          <span className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
            <Check size={18} />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Application déployée</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Web & Mobile</p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1 }} className="absolute right-0 top-1/2 z-10">
        <motion.div {...float(1.5)} className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700">
          <span className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
            <BrainCircuit size={18} />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Modèle IA entraîné</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Data & IA</p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} className="absolute left-6 bottom-0 z-10">
        <motion.div {...float(3)} className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700">
          <span className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center">
            <GraduationCap size={18} />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Nouvelle session de formation</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">En ligne & présentiel</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <AnimatedBlobs />
      <div className="container mx-auto px-6 pt-14 pb-20 md:pt-20 md:pb-28 relative grid lg:grid-cols-2 gap-14 items-center">
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full mb-6"
          >
            <Sparkles size={14} /> Solutions numériques & formations tech au Bénin
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-slate-900 dark:text-white leading-tight mb-6"
          >
            Accélérez votre{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 dark:from-indigo-400 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              innovation
            </span>{' '}
            avec nos solutions numériques
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 mb-8"
          >
            De la conception à la mise en œuvre, nous créons des solutions digitales sur mesure et formons vos équipes
            pour propulser votre organisation vers l'avenir.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
          >
            <Link
              to="/contact?sujet=projet"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-600 text-white font-semibold rounded-full shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition transform hover:scale-105"
            >
              Démarrer un projet <ArrowRight size={18} />
            </Link>
            <Link
              to="/formations"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-semibold rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Découvrir nos formations
            </Link>
          </motion.div>
          {/* Raccourcis vers les services */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.55 } } }}
            className="flex flex-wrap gap-2 justify-center lg:justify-start"
          >
            {SERVICES.map((s) => (
              <motion.div key={s.id} variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}>
                <Link
                  to={`/services#${s.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  <s.icon size={14} /> {s.short}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="py-24 md:py-28 bg-slate-50 dark:bg-slate-800/30">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Nos domaines d'expertise"
          title="Tout ce qu'il faut pour réussir votre transformation numérique"
          subtitle="Quatre expertises complémentaires pour transformer vos idées en produits numériques performants."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div key={s.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>
              <TiltCard className="group h-full">
                <Link
                  to={`/services#${s.id}`}
                  className="relative h-full flex flex-col p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-md hover:shadow-2xl transition-shadow overflow-hidden"
                >
                  {/* Dégradé qui apparaît au survol */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity`} aria-hidden="true" />
                  <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${s.gradient} text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform`}>
                    <s.icon size={26} />
                  </div>
                  <h3 className="relative text-xl font-bold text-slate-900 dark:text-white mb-2">{s.title}</h3>
                  <p className="relative text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{s.tagline}</p>
                  <span className={`relative mt-auto inline-flex items-center gap-1.5 text-sm font-semibold ${s.accent}`}>
                    En savoir plus <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="py-24 md:py-28">
      <div className="container mx-auto px-6 grid lg:grid-cols-5 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 lg:sticky lg:top-28 text-center lg:text-left"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full mb-4">
            Pourquoi DTech-Africa ?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Notre philosophie</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
            Nous transformons vos défis en opportunités numériques grâce à une approche fondée sur l'innovation, la
            collaboration et l'excellence.
          </p>
          <Link
            to="/about"
            className="group inline-flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition"
          >
            Découvrir notre histoire et notre équipe
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="lg:col-span-3 grid sm:grid-cols-2 gap-6">
          {PRINCIPLES.map((p, i) => (
            <motion.div
              key={p.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -6 }}
              className={`group relative p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-md hover:shadow-xl transition-shadow overflow-hidden ${
                i % 2 === 1 ? 'sm:translate-y-8' : ''
              }`}
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.gradient} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500`} />
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.gradient} text-white flex items-center justify-center mb-5 shadow-md`}
              >
                <p.icon size={24} />
              </motion.div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{p.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const featured = PROJECTS_DATA.slice(0, 3);
  return (
    <section className="py-24 md:py-28 bg-slate-50 dark:bg-slate-800/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center md:text-left">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full mb-4">
              Réalisations
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Projets à la une</h2>
          </motion.div>
          <Link
            to="/projects"
            className="group self-center md:self-auto inline-flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition"
          >
            Voir tous les projets <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((p, i) => (
            <motion.div key={p.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>
              <TiltCard max={5} className="group h-full">
                <Link
                  to="/projects"
                  className="h-full flex flex-col bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-shadow overflow-hidden"
                >
                  <ProjectCover project={p} />
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{p.description}</p>
                    <p className="mt-auto flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <Users size={14} /> {p.client}
                    </p>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedFormations() {
  return (
    <section className="py-24 md:py-28">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Formations"
          title="Formez-vous aux compétences tech les plus recherchées"
          subtitle="Des parcours 100% pratiques, en ligne ou en présentiel, animés par des experts en activité."
        />
        {/* Défilement horizontal sur mobile, grille sur grand écran */}
        <div className="-mx-6 px-6 flex lg:grid lg:grid-cols-4 gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 lg:pb-0">
          {FORMATIONS_DATA.map((f, i) => (
            <motion.div
              key={f.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              className="snap-start shrink-0 w-72 lg:w-auto"
            >
              <Link
                to="/formations#catalogue"
                className={`group relative h-full flex flex-col p-6 rounded-3xl text-white bg-gradient-to-br ${f.gradient} shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden`}
              >
                <f.icon className="absolute -right-6 -bottom-6 w-32 h-32 text-white/15 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500" aria-hidden="true" />
                <div className="relative flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center">
                    <f.icon size={22} />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/20 text-xs font-semibold">{f.badge}</span>
                </div>
                <p className="relative text-xs uppercase tracking-wider text-white/75 mb-1">{f.category}</p>
                <h3 className="relative text-lg font-bold leading-snug mb-6 text-white">{f.title}</h3>
                <div className="relative mt-auto flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5">
                    <Clock size={15} /> {f.duration}
                  </span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/formations"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold hover:scale-105 transition-transform shadow-lg"
          >
            Voir le catalogue complet <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function PartnersBand() {
  return (
    <section className="py-24 md:py-28 bg-gradient-to-br from-indigo-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800/80">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Partenariats"
          title="Rejoignez notre réseau de partenaires"
          subtitle="Collaborez avec nous pour créer des solutions innovantes et atteindre de nouveaux sommets."
        />
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PARTNER_BENEFITS.map((b, i) => (
            <motion.div
              key={b.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group p-6 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <b.icon size={22} />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{b.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">{b.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/partenaires"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition transform hover:-translate-y-0.5"
          >
            Devenir partenaire <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-24 md:py-28">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl p-10 sm:p-14 text-center text-white bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 shadow-2xl"
        >
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-blue-400/20 blur-2xl" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Prêt à transformer votre vision en réalité digitale ?</h2>
            <p className="text-indigo-100 max-w-2xl mx-auto mb-8 text-lg">
              Contactez-nous dès aujourd'hui pour discuter de votre projet et découvrir comment nous pouvons vous aider à
              atteindre vos objectifs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact?sujet=projet"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-indigo-700 font-semibold rounded-full shadow-lg hover:bg-indigo-50 transition transform hover:scale-105"
              >
                Démarrer votre projet <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition"
              >
                Découvrir nos services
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
      <PartnersBand />
      <FinalCta />
    </div>
  );
}
