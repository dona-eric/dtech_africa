// components/ui/motion.jsx
// Briques d'animation partagées par les pages (À propos, Services, Formations...).
// Les animations continues respectent le réglage « réduire les animations » du visiteur.

import React, { useEffect, useRef, useState } from 'react';
import { motion, animate, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

// Apparition vers le haut, avec un délai optionnel selon l'index (prop `custom`)
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }),
};

// En-tête de section : badge + titre + sous-titre, qui apparaît au défilement
export function SectionHeader({ badge, title, subtitle, className = '' }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`max-w-3xl mx-auto text-center mb-14 ${className}`}
    >
      {badge && (
        <span className="inline-block px-4 py-1.5 text-xs font-semibold bg-brand-100 text-brand-800 dark:bg-brand-900/40 dark:text-brand-300 rounded-full mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">{title}</h2>
      {subtitle && <p className="text-lg text-slate-600 dark:text-slate-300">{subtitle}</p>}
    </motion.div>
  );
}

// Nombre qui compte de 0 jusqu'à sa valeur quand il apparaît à l'écran
export function CountUp({ value, suffix = '', duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

// Carte qui s'incline légèrement en suivant la souris
export function TiltCard({ children, className = '', max = 8 }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 200, damping: 20 });

  const handleMove = (e) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };
  const reset = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Halos de couleur flous qui dérivent lentement en arrière-plan d'une section
export function AnimatedBlobs({ colors = ['bg-brand-400/20 dark:bg-brand-500/10', 'bg-brand-400/20 dark:bg-brand-500/10'] }) {
  const reduce = useReducedMotion();
  return (
    <>
      <motion.div
        aria-hidden="true"
        className={`absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full blur-3xl ${colors[0]}`}
        animate={reduce ? undefined : { x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className={`absolute -bottom-40 right-0 w-[30rem] h-[30rem] rounded-full blur-3xl ${colors[1]}`}
        animate={reduce ? undefined : { x: [0, -40, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  );
}

// Motif « réseau » repris du logo (nœuds reliés) : décor discret, à colorer avec une classe text-*
export function NetworkMotif({ className = '' }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path d="M93.1 94.2 49.5 57.6M105.5 92.9l29.7-38.2M108.8 101.7l49.5 9.6M98.5 108.9l-8.2 49.3M91.3 102.4l-41.6 11.5" />
      <circle cx="100" cy="100" r="9" />
      <circle cx="38" cy="48" r="15" />
      <circle cx="142" cy="46" r="11" />
      <circle cx="172" cy="114" r="14" />
      <circle cx="88" cy="172" r="14" />
      <circle cx="42" cy="116" r="8" />
    </svg>
  );
}

// Vague de la charte graphique : transition entre deux sections.
// La couleur vient d'une classe text-* (celle de la section du dessous).
export function Wave({ className = '' }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" fill="currentColor" aria-hidden="true" className={`block w-full ${className}`}>
      <path d="M0,22 C0,52 60,60 180,58 C520,52 900,8 1300,2 C1400,0 1440,10 1440,30 L1440,90 L0,90 Z" />
    </svg>
  );
}
