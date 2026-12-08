// pages/About.jsx
// Page « À propos » : récit au fil du défilement (en-tête animé, chiffres, mission,
// expertise interactive, méthode, valeurs, équipe). Les animations continues sont désactivées
// si le visiteur a demandé à réduire les animations dans son système.

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Linkedin, ArrowRight } from 'lucide-react';
import eric from '../assets/team-eric.jpg';
import raymond from '../assets/team-raymond.webp';
import touss from '../assets/touss.jpeg';
import aziz from '../assets/team-aziz.webp';
import moniquese from '../assets/team-moniquese.webp';
import usePageMeta from '../hooks/usePageMeta';
import { fadeUp, SectionHeader, CountUp, TiltCard, AnimatedBlobs } from '../components/ui/motion';

/* ------------------------------------------------------------------ */
/* Données                                                             */
/* ------------------------------------------------------------------ */

// Mots qui défilent dans le titre principal
const ROTATING_WORDS = ['la data', "l'IA", 'le logiciel', 'la formation'];

// Chiffres clés (le nombre est animé, le suffixe est ajouté après)
const STATS_DATA = [
  { label: 'Projets numériques', value: 10, suffix: '+' },
  { label: 'Talents & apprenants formés', value: 50, suffix: '+' },
  { label: 'Taux de satisfaction', value: 99, suffix: '%' },
  { label: "Pays d'impact en Afrique", value: 4, suffix: '+' },
];

const TEAM_DATA = [
  {
    id: 1,
    name: 'Dona Eric KOULODJI',
    title: 'CEO & Founder',
    bio: "Data Scientist et Engineer Machine Learning, Dona est le cerveau derrière nos solutions de données, spécialisé dans l'IA et le machine learning. Il est dévoué à transformer les données en valeur business concrète.",
    image: eric,
    skills: ['Data Science', 'Machine Learning', 'Python', 'IA'],
    color: 'from-brand-500 to-brand-800',
    link: 'https://www.linkedin.com/in/dona-erick',
  },
  {
    id: 2,
    name: 'Raymond ODOUNHITAN',
    title: 'CEO & CTO',
    bio: "Avec une expertise en développement full-stack et en architecture cloud, il assure que nos solutions sont robustes, sécurisées et évolutives. Il est le garant de l'excellence technique de DTech-Africa.",
    image: raymond,
    skills: ['Développement Web', 'Architecture Cloud', 'Sécurité'],
    color: 'from-brand-600 to-brand-800',
    link: 'https://www.linkedin.com/in/adéniran',
  },
  {
    id: 4,
    name: 'Aziz TEHOUNDE',
    title: 'Co-Founder & Chimiste',
    bio: "Chimiste de formation et co-fondateur de DTech-Africa, Aziz est responsable des partenariats et des relations externes. Il apporte à l'équipe la rigueur de la démarche scientifique.",
    image: aziz,
    skills: ['Partenariats', 'Relations externes', 'Chimie'],
    color: 'from-brand-600 to-slate-950',
    link: 'https://www.linkedin.com/in/aziz-tehounde',
  },
  {
    id: 3,
    name: 'Toussaint TOVITCHEDE',
    title: 'Statisticien & Data Analyst',
    bio: 'Spécialiste en analyse de données orienté business intelligence, Toussaint transforme les idées en solutions fonctionnelles et performantes. Son expertise garantit que nos produits sont livrés à temps et dépassent les attentes.',
    image: touss,
    skills: ['Business Analyst', 'Statistics', 'Data Analysis', 'Data Visualization'],
    color: 'from-brand-700 to-brand-900',
    link: 'https://www.linkedin.com/in/toussaint-tovitchede',
  },
  {
    id: 5,
    name: 'Moniquèse AVOCEVOU',
    title: 'Marketing digital & Directrice de la communication',
    bio: "Au sein du pôle commercial, Moniquèse pilote le marketing digital et la communication de DTech-Africa. Elle anime nos communautés en ligne et fait connaître nos solutions et nos formations.",
    image: moniquese,
    skills: ['Marketing digital', 'Communication', 'Community management'],
    color: 'from-brand-500 to-brand-700',
    link: 'https://www.linkedin.com/in/merveille-avocevou',
  },
];

const VALUES_DATA = [
  {
    title: 'Innovation',
    description: 'Nous sommes des pionniers, constamment à la recherche de nouvelles solutions pour créer un impact durable et résoudre des défis complexes.',
    gradient: 'from-slate-700 to-slate-950',
  },
  {
    title: 'Excellence',
    description: "Nous nous engageons à livrer des solutions d'une qualité irréprochable, avec une attention méticuleuse aux détails et une éthique de travail rigoureuse.",
    gradient: 'from-brand-500 to-brand-700',
  },
  {
    title: 'Partenariat',
    description: "Nous sommes des partenaires fiables et transparents. Notre objectif est de construire des relations de confiance et d'agir avec intégrité à chaque étape.",
    gradient: 'from-brand-600 to-slate-950',
  },
];

const EXPERTISE_DATA = [
  {
    title: 'Science des Données & IA',
    description: "Nous transformons les données brutes en informations stratégiques et en solutions d'IA pour optimiser vos opérations et stimuler l'innovation.",
    points: ['Modèles prédictifs & Machine Learning', 'Tableaux de bord décisionnels', 'Assistants et chatbots IA'],
    gradient: 'from-brand-500 to-brand-600',
  },
  {
    title: 'Développement Web & Mobile',
    description: 'Nous créons des applications sur mesure, performantes et intuitives, conçues pour offrir une expérience utilisateur exceptionnelle sur toutes les plateformes.',
    points: ['Sites et applications web', 'Applications Android & iOS', 'APIs et intégrations'],
    gradient: 'from-brand-700 to-brand-900',
  },
  {
    title: 'Architecture Cloud & DevOps',
    description: 'Nous bâtissons des infrastructures cloud robustes, sécurisées et évolutives, en automatisant les déploiements pour garantir une performance optimale.',
    points: ['Hébergement et mise en production', 'Automatisation des déploiements', 'Sécurité et supervision'],
    gradient: 'from-brand-500 to-brand-800',
  },
  {
    title: 'Formation et Coaching',
    description: "Nous formons et coachons les jeunes africains pour les aider à développer des solutions numériques sur mesure qui stimulent la croissance et l'innovation.",
    points: ['Bootcamps pratiques', 'Formations intra-entreprise', 'Mentorat individuel'],
    gradient: 'from-brand-600 to-slate-950',
  },
];

// Notre façon de travailler, étape par étape
const METHOD_STEPS = [
  { title: 'Écoute & diagnostic', desc: 'Nous prenons le temps de comprendre votre activité, vos contraintes et vos objectifs avant de proposer quoi que ce soit.' },
  { title: 'Conception & prototype', desc: "Nous imaginons la solution avec vous et la rendons concrète rapidement grâce à des maquettes et prototypes." },
  { title: 'Développement & déploiement', desc: 'Nous construisons une solution robuste, testée et sécurisée, puis la mettons en production.' },
  { title: 'Formation & transfert', desc: 'Nous formons vos équipes pour qu’elles soient autonomes et puissent faire évoluer la solution.' },
];

/* ------------------------------------------------------------------ */
/* Petits composants                                                   */
/* ------------------------------------------------------------------ */

// Mot du titre qui change en boucle
function RotatingWord() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROTATING_WORDS.length), 2600);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <span className="block min-h-[1.25em]">
      <AnimatePresence mode="wait">
        <motion.span
          key={ROTATING_WORDS[index]}
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
          transition={{ duration: 0.45 }}
          className="inline-block text-brand-600 dark:text-brand-300"
        >
          {ROTATING_WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Hero() {
  const reduce = useReducedMotion();
  const float = (delay) =>
    reduce ? {} : { animate: { y: [0, -12, 0] }, transition: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay } };

  return (
    <section className="relative overflow-hidden">
      <AnimatedBlobs />

      <div className="container mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 relative grid lg:grid-cols-2 gap-16 items-center">
        {/* Texte */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold bg-brand-100 text-brand-800 dark:bg-brand-900/40 dark:text-brand-300 rounded-full mb-6"
          >
            À propos de DTech-Africa
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6"
          >
            Nous bâtissons l'avenir numérique de l'Afrique par <RotatingWord />
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 mb-10"
          >
            DTech-Africa est une équipe de passionnés basée à Abomey-Calavi, au Bénin. Nous concevons des solutions
            numériques sur mesure et formons les talents qui feront la tech africaine de demain.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a
              href="#equipe"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-600 text-white font-semibold rounded-full shadow-lg shadow-brand-500/30 hover:bg-brand-700 transition transform hover:scale-105"
            >
              Rencontrer l'équipe <ArrowRight size={18} />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-semibold rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Nous contacter
            </Link>
          </motion.div>
        </div>

        {/* Collage des photos de l'équipe */}
        <div className="relative h-[26rem] sm:h-[30rem] max-w-md mx-auto w-full" aria-hidden="true">
          {[
            { m: TEAM_DATA[0], pos: 'top-0 left-1/2 -translate-x-1/2 w-48 h-60 sm:w-56 sm:h-72 z-20', delay: 0 },
            { m: TEAM_DATA[1], pos: 'bottom-4 left-0 w-36 h-44 sm:w-40 sm:h-52 z-10', delay: 1.2 },
            { m: TEAM_DATA[2], pos: 'bottom-0 right-0 w-36 h-44 sm:w-40 sm:h-52 z-10', delay: 2.4 },
          ].map(({ m, pos, delay }, i) => (
            <div key={m.id} className={`absolute ${pos}`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="w-full h-full"
              >
                <motion.div {...float(delay)} className="w-full h-full">
                  <div className={`w-full h-full rounded-3xl p-1 bg-gradient-to-br ${m.color} shadow-2xl`}>
                    <img src={m.image} alt="" className="w-full h-full object-cover rounded-[1.3rem]" />
                  </div>
                </motion.div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="relative -mt-10 z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 p-6 md:p-10">
          {STATS_DATA.map((s, i) => (
            <motion.div
              key={s.label}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-extrabold text-brand-600 dark:text-brand-300 mb-2">
                <CountUp value={s.value} suffix={s.suffix} />
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MissionVision() {
  const cards = [
    {
      title: 'Notre mission',
      text: (
        <>
          Nous ne nous contentons pas de créer des technologies. Notre mission est de{' '}
          <strong className="text-brand-600 dark:text-brand-400">transformer les entreprises africaines</strong> en leur
          fournissant des solutions numériques sur mesure qui stimulent la croissance et l'innovation.
        </>
      ),
    },
    {
      title: 'Notre vision',
      text: (
        <>
          Nous croyons au pouvoir de la <strong className="text-brand-600 dark:text-brand-400">data</strong> et du{' '}
          <strong className="text-brand-600 dark:text-brand-400">développement logiciel</strong> pour résoudre les défis
          les plus complexes. Chaque projet est une occasion de construire un avenir numérique plus intelligent pour le continent.
        </>
      ),
    },
  ];

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative overflow-hidden rounded-3xl p-8 md:p-10 bg-gradient-to-br from-brand-50 to-white dark:from-slate-800 dark:to-slate-800/40 border border-brand-100 dark:border-slate-700"
            >
              <div className="relative">
                <span className="block w-12 h-1 rounded-full bg-brand-600 mb-6" aria-hidden="true" />
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4">{c.title}</h2>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">{c.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const EXPERTISE_INTERVAL = 6000;

function Expertise() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-100px' });
  const playing = autoplay && inView && !reduce;

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % EXPERTISE_DATA.length), EXPERTISE_INTERVAL);
    return () => clearTimeout(id);
  }, [active, playing]);

  const current = EXPERTISE_DATA[active];

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Savoir-faire"
          title="Notre expertise"
          subtitle="Quatre domaines complémentaires pour vous accompagner de l'idée jusqu'à l'autonomie de vos équipes."
        />
        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Liste des domaines */}
          <div className="lg:col-span-2 flex flex-col gap-3" role="tablist" aria-label="Domaines d'expertise">
            {EXPERTISE_DATA.map((e, i) => {
              const isActive = i === active;
              return (
                <button
                  key={e.title}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActive(i);
                    setAutoplay(false);
                  }}
                  className={`relative overflow-hidden text-left flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                    isActive
                      ? 'bg-white dark:bg-slate-800 border-brand-300 dark:border-brand-500/50 shadow-lg'
                      : 'bg-transparent border-slate-200 dark:border-slate-700 hover:bg-white/70 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className={`font-display font-bold text-2xl w-9 flex-shrink-0 ${isActive ? 'text-brand-600 dark:text-brand-300' : 'text-slate-300 dark:text-slate-600'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`font-semibold ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                    {e.title}
                  </span>
                  {/* Barre de progression de la lecture automatique */}
                  {isActive && playing && (
                    <motion.span
                      key={`progress-${active}`}
                      className="absolute left-0 bottom-0 h-1 bg-brand-500"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: EXPERTISE_INTERVAL / 1000, ease: 'linear' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Détail du domaine sélectionné */}
          <div className="lg:col-span-3 relative min-h-[22rem]" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className={`h-full rounded-3xl p-8 md:p-10 text-white bg-gradient-to-br ${current.gradient} shadow-2xl relative overflow-hidden`}
              >
                <div className="relative">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">{current.title}</h3>
                  <p className="text-white/90 text-lg leading-relaxed mb-8 max-w-xl">{current.description}</p>
                  <ul className="space-y-3 mb-8">
                    {current.points.map((p, i) => (
                      <motion.li
                        key={p}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" aria-hidden="true" />
                        {p}
                      </motion.li>
                    ))}
                  </ul>
                  <Link
                    to={current.title.startsWith('Formation') ? '/formations' : '/services'}
                    className="inline-flex items-center gap-2 font-semibold bg-white/15 hover:bg-white/25 px-5 py-2.5 rounded-full transition"
                  >
                    En savoir plus <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Method() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section className="py-24 md:py-32 bg-slate-50 dark:bg-slate-800/30">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Notre méthode"
          title="Comment nous travaillons"
          subtitle="Une démarche claire et collaborative, de la première discussion jusqu'à l'autonomie de vos équipes."
        />
        <div ref={ref} className="relative max-w-3xl mx-auto">
          {/* Ligne qui se dessine au défilement */}
          <div className="absolute left-7 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
          <div className="absolute left-7 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2" aria-hidden="true">
            <motion.div className="w-full h-full bg-gradient-to-b from-brand-500 to-brand-700 origin-top" style={{ scaleY: lineScale }} />
          </div>

          <ol className="space-y-12">
            {METHOD_STEPS.map((s, i) => {
              const left = i % 2 === 0;
              return (
                <li key={s.title} className="relative md:grid md:grid-cols-2 md:gap-16">
                  <div className="absolute left-7 md:left-1/2 -translate-x-1/2 w-14 h-14 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="w-full h-full rounded-full bg-white dark:bg-slate-900 border-4 border-brand-500 flex items-center justify-center font-display font-bold text-xl text-brand-600 dark:text-brand-400"
                    >
                      {i + 1}
                    </motion.div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, x: left ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    className={`ml-20 md:ml-0 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md border border-slate-100 dark:border-slate-700 ${
                      left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">Étape {i + 1}</span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1 mb-2">{s.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{s.desc}</p>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader badge="Nos valeurs" title="Ce qui nous guide" />
        <div className="grid md:grid-cols-3 gap-8">
          {VALUES_DATA.map((v, i) => (
            <motion.div
              key={v.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -8 }}
              className="group relative bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-shadow overflow-hidden"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${v.gradient} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500`} />
              <span className="block font-display font-bold text-5xl text-brand-200 dark:text-brand-800 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors mb-5">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{v.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="equipe" className="py-24 md:py-32 bg-slate-50 dark:bg-slate-800/30 scroll-mt-24">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Notre équipe"
          title="L'équipe derrière la vision"
          subtitle="Des profils complémentaires en data, en développement, en sciences et en communication, unis par la même ambition."
        />
        <div className="flex flex-wrap justify-center gap-8">
          {TEAM_DATA.map((m, i) => (
            <motion.div
              key={m.id}
              className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)]"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <TiltCard className="group h-full flex flex-col bg-white dark:bg-slate-800 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={m.image}
                    alt={`Photo de ${m.name}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white">{m.name}</h3>
                    <p className="text-brand-200 font-medium text-sm">{m.title}</p>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-5">{m.bio}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {m.skills.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1 bg-brand-50 dark:bg-slate-700/60 rounded-full text-xs font-medium text-brand-700 dark:text-brand-300 border border-brand-100 dark:border-slate-600"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  {m.link && (
                  <a
                    href={m.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-brand-600 dark:text-brand-300 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-500 dark:hover:text-white transition-all font-medium text-sm"
                    aria-label={`Profil LinkedIn de ${m.name}`}
                  >
                    <Linkedin className="w-4 h-4" /> Voir le profil LinkedIn
                  </a>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl p-10 sm:p-14 text-center text-white bg-gradient-to-r from-brand-600 via-brand-700 to-brand-900 shadow-2xl"
        >
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Prêt à concrétiser vos projets numériques ?</h2>
            <p className="text-brand-100 max-w-2xl mx-auto mb-8 text-lg">
              Discutons de vos besoins et découvrez comment DTech-Africa peut propulser votre organisation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-brand-700 font-semibold rounded-full shadow-lg hover:bg-brand-50 transition transform hover:scale-105"
              >
                Contactez-nous <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/partenaires"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition"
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

export default function About() {
  usePageMeta({
    title: 'À propos',
    description: "Découvrez DTech-Africa : notre mission, nos valeurs et l'équipe d'experts Data, IA et développement basée à Abomey-Calavi, au Bénin.",
    path: '/about',
  });

  return (
    <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 overflow-x-hidden">
      <Hero />
      <Stats />
      <MissionVision />
      <Expertise />
      <Method />
      <Values />
      <Team />
      <FinalCta />
    </div>
  );
}
