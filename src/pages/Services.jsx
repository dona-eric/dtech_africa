// pages/Services.jsx
// Page « Services » : en-tête avec orbite animée, un bloc détaillé par service avec son illustration animée,
// les façons de collaborer et un appel à l'action.

import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Code,
  Database,
  Shield,
  Cloud,
  ArrowRight,
  Check,
  Lock,
  Server,
  Package,
  RefreshCcw,
  SearchCheck,
  TrendingUp,
} from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import { fadeUp, SectionHeader, TiltCard } from '../components/ui/motion';

/* ------------------------------------------------------------------ */
/* Données                                                             */
/* ------------------------------------------------------------------ */

const SERVICES = [
  {
    id: 'developpement',
    short: 'Développement',
    title: 'Développement sur mesure',
    tagline: 'Des applications web et mobiles pensées pour vos utilisateurs.',
    description:
      "Création d'applications web et mobiles performantes, conçues pour répondre précisément à vos besoins : de la vitrine en ligne à l'outil métier qui fait tourner votre activité.",
    points: [
      'Sites vitrines et boutiques en ligne',
      'Applications web métier et plateformes',
      'Applications mobiles Android & iOS',
      'APIs, intégrations et paiements en ligne',
    ],
    tech: ['React', 'Node.js', 'React Native', 'FastAPI', 'MongoDB'],
    icon: Code,
    gradient: 'from-indigo-500 to-blue-600',
    accent: 'text-indigo-600 dark:text-indigo-400',
    visual: 'dev',
  },
  {
    id: 'data-ia',
    short: 'Data & IA',
    title: 'Science des données & IA',
    tagline: 'Vos données deviennent des décisions.',
    description:
      "Transformation de vos données en informations stratégiques grâce à l'IA et au Machine Learning : suivez vos indicateurs, anticipez et automatisez.",
    points: [
      'Tableaux de bord et Business Intelligence',
      'Modèles prédictifs et Machine Learning',
      'Chatbots et assistants intelligents',
      'Collecte, nettoyage et analyse de données',
    ],
    tech: ['Python', 'Scikit-learn', 'TensorFlow', 'Power BI', 'SQL'],
    icon: Database,
    gradient: 'from-purple-500 to-fuchsia-600',
    accent: 'text-purple-600 dark:text-purple-400',
    visual: 'data',
  },
  {
    id: 'cybersecurite',
    short: 'Cybersécurité',
    title: 'Cybersécurité & audit',
    tagline: 'Protégez ce que vous avez construit.',
    description:
      'Protection de vos actifs numériques avec des audits de sécurité et des stratégies de défense robustes, adaptées à la taille de votre organisation.',
    points: [
      'Audit de sécurité de vos applications',
      "Tests d'intrusion et analyse de vulnérabilités",
      'Plan de correction priorisé',
      'Sensibilisation de vos équipes',
    ],
    tech: ['OWASP', "Tests d'intrusion", 'Sécurité cloud', 'Cryptographie'],
    icon: Shield,
    gradient: 'from-rose-500 to-orange-500',
    accent: 'text-rose-600 dark:text-rose-400',
    visual: 'security',
  },
  {
    id: 'cloud-devops',
    short: 'Cloud & DevOps',
    title: 'Architecture cloud & DevOps',
    tagline: 'Une infrastructure fiable qui grandit avec vous.',
    description:
      "Conception d'infrastructures cloud évolutives et automatisation de vos déploiements, pour des services disponibles, rapides et faciles à faire évoluer.",
    points: [
      'Hébergement et migration vers le cloud',
      'Automatisation des déploiements (CI/CD)',
      'Conteneurisation de vos applications',
      'Supervision, sauvegardes et haute disponibilité',
    ],
    tech: ['Linux', 'Docker', 'Nginx', 'CI/CD', 'Cloud'],
    icon: Cloud,
    gradient: 'from-sky-500 to-cyan-600',
    accent: 'text-sky-600 dark:text-sky-400',
    visual: 'cloud',
  },
];

const COLLABORATION = [
  {
    icon: Package,
    title: 'Projet clé en main',
    desc: 'Vous avez un besoin précis : nous prenons en charge la conception, le développement et la mise en ligne, avec un périmètre et un calendrier clairs.',
  },
  {
    icon: RefreshCcw,
    title: 'Accompagnement dans la durée',
    desc: 'Nous restons à vos côtés après la livraison : maintenance, évolutions, nouvelles fonctionnalités et support de vos équipes.',
  },
  {
    icon: SearchCheck,
    title: 'Audit & conseil',
    desc: "Vous voulez y voir clair : nous analysons l'existant (sécurité, données, architecture) et vous remettons des recommandations concrètes.",
  },
];

/* ------------------------------------------------------------------ */
/* Illustrations animées                                               */
/* ------------------------------------------------------------------ */

const frame = 'relative h-72 sm:h-80 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-2xl';

// Navigateur dans lequel des lignes de code s'écrivent
function DevVisual() {
  const reduce = useReducedMotion();
  const lines = [
    { w: '55%', c: 'bg-indigo-400', indent: 0 },
    { w: '70%', c: 'bg-sky-400', indent: 1 },
    { w: '45%', c: 'bg-purple-400', indent: 2 },
    { w: '60%', c: 'bg-emerald-400', indent: 2 },
    { w: '35%', c: 'bg-sky-400', indent: 1 },
    { w: '50%', c: 'bg-amber-400', indent: 1 },
    { w: '25%', c: 'bg-indigo-400', indent: 0 },
  ];
  return (
    <div className={`${frame} bg-slate-900`}>
      <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
        <span className="w-3 h-3 rounded-full bg-red-400" />
        <span className="w-3 h-3 rounded-full bg-amber-400" />
        <span className="w-3 h-3 rounded-full bg-emerald-400" />
        <span className="ml-3 flex-1 h-6 rounded-md bg-slate-700/70 text-[11px] text-slate-400 flex items-center px-3 font-mono">
          votre-app.africa
        </span>
      </div>
      <div className="p-6 space-y-3 font-mono">
        {lines.map((l, i) => (
          <div key={i} className="flex items-center gap-3" style={{ paddingLeft: `${l.indent * 1.5}rem` }}>
            <span className="text-[10px] text-slate-600 w-4 text-right">{i + 1}</span>
            <motion.span
              className={`h-2.5 rounded-full ${l.c}`}
              initial={{ width: reduce ? l.w : '0%' }}
              whileInView={{ width: l.w }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.25, ease: 'easeOut' }}
            />
          </div>
        ))}
        <motion.span
          className="inline-block ml-7 w-2 h-4 bg-indigo-300"
          animate={reduce ? undefined : { opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-5 right-5 flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500 text-white text-xs font-semibold shadow-lg"
      >
        <Check size={14} /> Déployé en production
      </motion.div>
    </div>
  );
}

// Graphique en barres + courbe qui se dessine
function DataVisual() {
  const reduce = useReducedMotion();
  const bars = [35, 55, 42, 68, 60, 85];
  return (
    <div className={`${frame} bg-white dark:bg-slate-800 p-6`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Indicateur clé</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">Tableau de bord</p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.4 }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold"
        >
          <TrendingUp size={14} /> Tendance
        </motion.div>
      </div>
      <div className="relative h-44 flex items-end gap-3 border-b border-l border-slate-200 dark:border-slate-700 pl-2 pb-1">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-lg bg-gradient-to-t from-purple-500 to-fuchsia-400"
            initial={{ height: reduce ? `${h}%` : '0%' }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
          />
        ))}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <motion.path
            d="M2 70 L20 52 L37 60 L54 35 L71 42 L90 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            className="text-slate-800 dark:text-white"
            initial={{ pathLength: reduce ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.8, ease: 'easeInOut' }}
          />
        </svg>
      </div>
    </div>
  );
}

// Bouclier avec ondes et ligne de scan
function SecurityVisual() {
  const reduce = useReducedMotion();
  return (
    <div className={`${frame} bg-slate-900 flex items-center justify-center`}>
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#f43f5e_1px,transparent_1px)] [background-size:22px_22px]" />
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute w-40 h-40 rounded-full border-2 border-rose-400/60"
          animate={reduce ? undefined : { scale: [1, 2.2], opacity: [0.7, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: i, ease: 'easeOut' }}
        />
      ))}
      <motion.div
        className="relative w-28 h-28 rounded-3xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center text-white shadow-2xl shadow-rose-500/40"
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 200, damping: 14 }}
      >
        <Shield size={56} />
      </motion.div>
      {!reduce && (
        <motion.div
          className="absolute left-0 right-0 h-16 bg-gradient-to-b from-transparent via-rose-400/20 to-transparent"
          animate={{ top: ['-15%', '100%'] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
        />
      )}
      <div className="absolute bottom-5 left-5 right-5 flex justify-between text-xs font-semibold">
        {['Vulnérabilités', 'Accès', 'Données'].map((l, i) => (
          <motion.span
            key={l}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 + i * 0.25 }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 text-white"
          >
            <Lock size={12} className="text-emerald-400" /> {l}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

// Nuage relié à des serveurs, avec des données qui circulent
function CloudVisual() {
  const reduce = useReducedMotion();
  const nodes = [
    { x: 15, y: 22 },
    { x: 85, y: 22 },
    { x: 15, y: 78 },
    { x: 85, y: 78 },
  ];
  return (
    <div className={`${frame} bg-gradient-to-br from-sky-50 to-cyan-50 dark:from-slate-800 dark:to-slate-900`}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodes.map((n, i) => (
          <motion.line
            key={i}
            x1="50"
            y1="50"
            x2={n.x}
            y2={n.y}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
            className="text-sky-400"
            animate={reduce ? undefined : { strokeDashoffset: [0, -16] }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.3 + i * 0.15 }}
            className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-700 shadow-lg flex items-center justify-center text-sky-600 dark:text-sky-300 relative"
          >
            <Server size={24} />
            <motion.span
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400"
              animate={reduce ? undefined : { opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
            />
          </motion.div>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-500 to-cyan-600 text-white flex items-center justify-center shadow-2xl shadow-sky-500/40"
        >
          <Cloud size={44} />
        </motion.div>
      </div>
    </div>
  );
}

const VISUALS = { dev: DevVisual, data: DataVisual, security: SecurityVisual, cloud: CloudVisual };

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

// Icônes des services en orbite autour du logo
function Orbit() {
  const reduce = useReducedMotion();
  // Positions sur le cercle : haut, droite, bas, gauche
  const positions = [
    { left: '50%', top: '0%' },
    { left: '100%', top: '50%' },
    { left: '50%', top: '100%' },
    { left: '0%', top: '50%' },
  ];
  return (
    <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto" aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-white/15" />
      <div className="absolute inset-10 rounded-full border border-dashed border-white/15" />
      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        {SERVICES.map((s, i) => (
          <div key={s.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={positions[i]}>
            <motion.div
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.gradient} text-white flex items-center justify-center shadow-xl`}
            >
              <s.icon size={28} />
            </motion.div>
          </div>
        ))}
      </motion.div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-28 h-28 rounded-full bg-white shadow-2xl shadow-indigo-500/30 flex items-center justify-center p-4">
          <img src="/favicon-192.png" alt="" className="w-full h-full object-contain" />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]" aria-hidden="true" />
      <div className="absolute -top-40 right-0 w-[32rem] h-[32rem] rounded-full bg-indigo-600/30 blur-3xl" aria-hidden="true" />
      <div className="container mx-auto px-6 py-20 md:py-28 relative grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 text-xs font-semibold bg-white/10 text-indigo-200 rounded-full mb-6"
          >
            Nos services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold leading-tight mb-6 text-white"
          >
            Des solutions numériques qui font{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-purple-300 bg-clip-text text-transparent">avancer</span> votre
            organisation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 mb-8"
          >
            Développement, data & IA, cybersécurité, cloud : nous couvrons toute la chaîne pour transformer vos idées en
            outils robustes et utiles.
          </motion.p>
          {/* Accès rapide à chaque service */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } } }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            {SERVICES.map((s) => (
              <motion.a
                key={s.id}
                href={`#${s.id}`}
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-sm font-medium transition"
              >
                <s.icon size={16} /> {s.short}
              </motion.a>
            ))}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <Orbit />
        </motion.div>
      </div>
    </section>
  );
}

function ServiceBlock({ service, index }) {
  const Visual = VISUALS[service.visual];
  const reversed = index % 2 === 1;
  return (
    <section id={service.id} className={`py-20 md:py-28 scroll-mt-20 ${reversed ? 'bg-slate-50 dark:bg-slate-800/30' : ''}`}>
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: reversed ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className={reversed ? 'lg:order-2' : ''}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.gradient} text-white flex items-center justify-center shadow-lg`}>
              <service.icon size={24} />
            </div>
            <span className={`text-sm font-bold uppercase tracking-wider ${service.accent}`}>0{index + 1}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3">{service.title}</h2>
          <p className={`text-lg font-medium mb-4 ${service.accent}`}>{service.tagline}</p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{service.description}</p>
          <ul className="grid sm:grid-cols-2 gap-3 mb-6">
            {service.points.map((p, i) => (
              <motion.li
                key={p}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300"
              >
                <span className={`mt-0.5 w-5 h-5 flex-shrink-0 rounded-full bg-gradient-to-br ${service.gradient} text-white flex items-center justify-center`}>
                  <Check size={12} />
                </span>
                <span className="text-sm">{p}</span>
              </motion.li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 mb-8">
            {service.tech.map((t) => (
              <span key={t} className="px-3 py-1 text-xs font-mono rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {t}
              </span>
            ))}
          </div>
          <Link
            to="/contact?sujet=projet"
            className={`group inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold bg-gradient-to-r ${service.gradient} shadow-lg hover:shadow-xl transition transform hover:scale-105`}
          >
            Discuter de votre projet
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className={reversed ? 'lg:order-1' : ''}
        >
          <Visual />
        </motion.div>
      </div>
    </section>
  );
}

function Collaboration() {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Collaboration"
          title="Comment travailler ensemble ?"
          subtitle="Choisissez la formule qui correspond à votre besoin. Nous l'adaptons ensuite à votre contexte."
        />
        <div className="grid md:grid-cols-3 gap-8">
          {COLLABORATION.map((c, i) => (
            <motion.div key={c.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>
              <TiltCard className="group h-full bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <c.icon size={26} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{c.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{c.desc}</p>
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
    <section className="pb-24 md:pb-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl p-10 sm:p-14 text-center text-white bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 shadow-2xl"
        >
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Prêt à démarrer ?</h2>
            <p className="text-indigo-100 max-w-2xl mx-auto mb-8 text-lg">
              Contactez-nous pour une consultation gratuite et découvrez comment nous pouvons vous aider à atteindre vos objectifs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact?sujet=projet"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-indigo-700 font-semibold rounded-full shadow-lg hover:bg-indigo-50 transition transform hover:scale-105"
              >
                Demander un devis <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition"
              >
                Voir nos réalisations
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

export default function Services() {
  usePageMeta({
    title: 'Nos services',
    description:
      'Développement web et mobile sur mesure, data science et IA, cybersécurité, cloud et DevOps : les services de DTech-Africa.',
    path: '/services',
  });

  return (
    <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <Hero />
      {SERVICES.map((s, i) => (
        <ServiceBlock key={s.id} service={s} index={i} />
      ))}
      <Collaboration />
      <FinalCta />
    </div>
  );
}
