// components/ProjectCover.jsx
// Visuel d'un projet : dégradé de sa catégorie, motif pointillé et grande icône du projet.

import React from 'react';
import { CATEGORY_STYLE } from '../data/projects';

export default function ProjectCover({ project, large = false }) {
  const style = CATEGORY_STYLE[project.category];
  const Icon = project.icon;
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${style.gradient} ${large ? 'h-56' : 'h-44'}`}>
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]" aria-hidden="true" />
      <Icon
        className={`absolute text-white/20 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6 ${large ? '-right-6 -bottom-8 w-56 h-56' : '-right-4 -bottom-6 w-40 h-40'}`}
        aria-hidden="true"
      />
      <div className="absolute top-5 left-5 w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm text-white flex items-center justify-center">
        <Icon size={28} />
      </div>
      <span className="absolute top-5 right-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">
        <style.icon size={14} /> {style.label}
      </span>
    </div>
  );
}
