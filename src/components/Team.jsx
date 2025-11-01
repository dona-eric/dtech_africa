// components/Team.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

// Données de l'équipe
const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Éric KOULODJI",
    role: "Co-Founder & Data Scientist Lead",
    bio: "Expert en Data Science et Machine Learning avec une passion pour transformer les données en solutions concrètes. Il dirige les projets d'IA et d'analyse de données.",
    image: "/src/assets/team-eric.jpg",
    socials: {
      linkedin: "https://www.linkedin.com/in/eric-koulodji",
      github: "https://github.com/eric-koulodji",
      email: "eric.koulodji@dtech-africa.com"
    }
  },
  {
    id: 2,
    name: "Raymond A. ODOUNHITAN",
    role: "Co-fondateur & CTO",
    bio: "Architecte logiciel et expert DevOps avec une solide expérience dans le développement de solutions cloud scalables. Il supervise l'infrastructure technique et la qualité du code.",
    image: "/src/assets/raymn.jpeg",
    socials: {
      linkedin: "https://www.linkedin.com/in/raymond-odounhitan",
      github: "https://github.com/raymond-tech",
      email: "raymond@dtech-africa.com"
    }
  }
];

const TeamMemberCard = ({ member }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 flex flex-col items-center text-center transform transition-all duration-300 hover:scale-105"
  >
    <img
      src={member.image}
      alt={member.name}
      className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-indigo-500"
    />
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
      {member.name}
    </h3>
    <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-3">
      {member.role}
    </p>
    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
      {member.bio}
    </p>
    <div className="flex gap-4 mt-auto">
      {member.socials.github && (
        <a
          href={member.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <Github size={20} />
        </a>
      )}
      {member.socials.linkedin && (
        <a
          href={member.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <Linkedin size={20} />
        </a>
      )}
      {member.socials.email && (
        <a
          href={`mailto:${member.socials.email}`}
          className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <Mail size={20} />
        </a>
      )}
    </div>
  </motion.div>
);

export default function Team() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Notre Équipe
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Des experts passionnés qui transforment vos idées en solutions numériques innovantes.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {TEAM_MEMBERS.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}