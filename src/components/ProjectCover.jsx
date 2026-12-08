// components/ProjectCover.jsx
// Visuel d'un projet : aplat aux couleurs de sa catégorie, motif réseau du logo et nom de la catégorie.

import React from 'react';
import { CATEGORY_STYLE } from '../data/projects';
import { NetworkMotif } from './ui/motion';

export default function ProjectCover({ project, large = false }) {
  const style = CATEGORY_STYLE[project.category];
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${style.gradient} ${large ? 'h-48' : 'h-36'}`}>
      <NetworkMotif
        className={`absolute text-white/15 transition-transform duration-700 group-hover:scale-110 ${large ? '-right-8 -bottom-12 w-56 h-56' : '-right-6 -bottom-10 w-40 h-40'}`}
      />
      <span className="absolute left-5 bottom-5 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold">
        {style.label}
      </span>
    </div>
  );
}
