// pages/About.jsx

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Users,
  Target,
  Rocket,
  Lightbulb,
  Award,
  Star,
  BookOpen,
  Briefcase,
  Code,
  Handshake,
  BrainCircuit,
  Smartphone,
  Cloud,
  LinkIcon,
  LinkedinIcon
} from 'lucide-react';
import eric from "../assets/team-eric.jpg";
import raymond from "../assets/raymn.jpeg";
import touss from "../assets/touss.jpeg";

// Constantes pour une entreprise
const SECTIONS = [
  { id: 'mission', label: 'Notre Mission', icon: Target },
  { id: 'team', label: 'Notre Équipe', icon: Users },
  { id: 'valeurs', label: 'Nos Valeurs', icon: Award },
  { id: 'expertise', label: 'Notre Expertise', icon: Briefcase }
];

// Données de l'équipe
const TEAM_DATA = [
  {
    id: 1,
    name: "Dona Eric KOULODJI",
    title: "Founder & Data Scientist Lead",
    bio: "Data Scientist et ML Engineer passionné, Dona est le cerveau derrière nos solutions de données, spécialisé dans l'IA et le machine learning. Il est dévoué à transformer les données en valeur business concrète.",
    image: eric,
    skills: ["Data Science", "Machine Learning", "Python", "IA"],
    icon: Rocket,
    color: "from-blue-500 to-cyan-500",
    link: "https://www.linkedin.com/in/dona-erick",
    LinkIcon: LinkedinIcon
  },
  {
    id: 2,
    name: "Raymond ODOUNHITAN",
    title: "Co-fondateur & CTO",
    bio: "Avec une expertise en développement full-stack et en architecture cloud, il assure que nos solutions sont robustes, sécurisées et évolutives. Il est le garant de l'excellence technique de Dtech Africa.",
    image: raymond,
    skills: ["Développement Web", "Architecture Cloud", "Sécurité"],
    icon: Code,
    color: "from-green-500 to-emerald-500",
    link: "https://www.linkedin.com/in/adéniran",
    LinkIcon: LinkedinIcon
  },
  {
    id: 3,
    name: "Toussaint TOVITCHEDE",
    title: "Co-Founder & Data Analyst",
    bio: "Spécialiste en analyse de donnee orienté bussiness intellingence, Toussaint transforme les idées en solutions fonctionnelles et performantes. Son expertise garantit que nos produits sont livrés à temps et dépassent les attentes.",
    image: touss,
    skills: ["Business Analyst", "Statistics", "Data Analysis", "Data Visualization"],
    icon: Briefcase,
    color: "from-purple-500 to-pink-500",
    link: "https://www.linkedin.com/in/toussaint-tovitchede",
    LinkIcon: LinkedinIcon
  }
];

// Données des valeurs de l'entreprise
const VALUES_DATA = [
  {
    id: 1,
    title: "Innovation",
    description: "Nous sommes des pionniers, constamment à la recherche de nouvelles solutions pour créer un impact durable et résoudre des défis complexes.",
    icon: Lightbulb,
    color: "text-blue-400",
    bgGradient: "from-blue-600/20 to-cyan-600/20"
  },
  {
    id: 2,
    title: "Excellence",
    description: "Nous nous engageons à livrer des solutions d'une qualité irréprochable, avec une attention méticuleuse aux détails et une éthique de travail rigoureuse.",
    icon: Star,
    color: "text-green-400",
    bgGradient: "from-green-600/20 to-emerald-600/20"
  },
  {
    id: 3,
    title: "Partenariat",
    description: "Nous sommes des partenaires fiables et transparents. Notre objectif est de construire des relations de confiance et d'agir avec intégrité à chaque étape.",
    icon: Handshake,
    color: "text-purple-400",
    bgGradient: "from-purple-600/20 to-pink-600/20"
  }
];

// Données de l'expertise
const EXPERTISE_DATA = [
  {
    id: 1,
    title: "Science des Données & IA",
    description: "Nous transformons les données brutes en informations stratégiques et en solutions d'IA pour optimiser vos opérations et stimuler l'innovation.",
    icon: BrainCircuit,
  },
  {
    id: 2,
    title: "Développement Web & Mobile",
    description: "Nous créons des applications sur mesure, performantes et intuitives, conçues pour offrir une expérience utilisateur exceptionnelle sur toutes les plateformes.",
    icon: Smartphone,
  },
  {
    id: 3,
    title: "Architecture Cloud & DevOps",
    description: "Nous bâtissons des infrastructures cloud robustes, sécurisées et évolutives, en automatisant les déploiements pour garantir une performance optimale.",
    icon: Cloud,
  },
  {
    id: 4,
    title:'Formation et Coaching',
    description: "Nous formons et coachons les jeunes africains pour les aider à développer des solutions numériques sur mesure qui stimulent la croissance et l'innovation.",
    icon: BookOpen,
  }

];

// Composants (basés sur votre code, adaptés)
const NavigationTab = ({ section, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`
      flex items-center gap-3 pb-4 font-semibold border-b-2 transition-all duration-300
      focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-t-md
      ${
        isActive
          ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400'
          : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500'
      }
    `}
    aria-pressed={isActive}
  >
    <section.icon className="w-5 h-5" />
    {section.label}
  </button>
);

const TeamCard = ({ member, index }) => (
  <div 
    className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl p-8 flex flex-col items-center text-center transition-all duration-300 transform hover:-translate-y-2 group"
    style={{ animationDelay: `${index * 0.15}s` }}
  >
    <img 
      src={member.image} 
      alt={`Photo de ${member.name}`} 
      className="w-32 h-32 rounded-full mb-4 object-cover border-4 border-indigo-600 group-hover:border-indigo-400 transition-colors"
    />
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 transition-colors">{member.name}</h3>
    <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-4">{member.title}</p>
    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">{member.bio}</p>
    <div className="flex flex-wrap justify-center gap-2">
      {member.skills.map((skill, skillIndex) => (
        <span 
          key={skillIndex}
          className="px-3 py-1 bg-gray-200 dark:bg-slate-700 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300"
        >
          {skill}
        </span>
      ))}
    </div>
    <div className="flex items-center gap-2 mt-4">
      <a href={member.link} target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-500 transition-colors">
        <member.LinkIcon className="w-5 h-5" />
      </a>
    </div>
  </div>
);

const ValueCard = ({ value, index }) => (
  <div 
    className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl p-8 text-center transition-all duration-300 transform hover:-translate-y-2 group"
    style={{ animationDelay: `${index * 0.15}s` }}
  >
    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-indigo-100 dark:bg-indigo-900/40 group-hover:scale-110 transition-transform`}>
      <value.icon className={`w-8 h-8 ${value.color}`} />
    </div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-indigo-600 transition-colors">
      {value.title}
    </h3>
    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
      {value.description}
    </p>
  </div>
);

const ExpertiseCard = ({ expertise, index }) => (
  <div 
    className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl p-8 text-center transition-all duration-300 transform hover:-translate-y-2 group"
    style={{ animationDelay: `${index * 0.15}s` }}
  >
    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-indigo-100 dark:bg-indigo-900/40 group-hover:scale-110 transition-transform`}>
      <expertise.icon className={`w-8 h-8 text-indigo-600 dark:text-indigo-400`} />
    </div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-indigo-600 transition-colors">
      {expertise.title}
    </h3>
    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
      {expertise.description}
    </p>
  </div>
);

const SectionContent = ({ activeSection }) => {
  const content = useMemo(() => {
    switch (activeSection) {
      case 'mission':
        return (
          <div className="space-y-8 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              Notre Mission
            </h2>
            <div className="max-w-4xl mx-auto text-lg leading-relaxed text-gray-700 dark:text-gray-300 space-y-6 text-center">
              <p>
                Chez DTech Africa, nous ne nous contentons pas de créer des technologies. Notre mission est de <span className="text-indigo-600 dark:text-indigo-400 font-semibold">transformer les entreprises africaines</span> en leur fournissant des solutions numériques sur mesure qui stimulent la croissance et l'innovation.
              </p>
              <p>
                Nous croyons au pouvoir de la <span className="text-indigo-600 dark:text-indigo-400 font-semibold">data </span> et du <span className="text-indigo-600 dark:text-indigo-400 font-semibold">développement logiciel</span> pour résoudre les défis les plus complexes et pour créer un impact mesurable sur la vie des gens. Chaque projet est une opportunité de construire un avenir numérique plus intelligent et plus efficace pour le continent.
              </p>
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="space-y-8 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              L'Équipe derrière la vision
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {TEAM_DATA.map((member, index) => (
                <TeamCard key={member.id} member={member} index={index} />
              ))}
            </div>
          </div>
        );

      case 'valeurs':
        return (
          <div className="space-y-8 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              Nos Valeurs fondamentales
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {VALUES_DATA.map((value, index) => (
                <ValueCard key={value.id} value={value} index={index} />
              ))}
            </div>
          </div>
        );

      case 'expertise':
        return (
          <div className="space-y-8 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              Notre Savoir-Faire
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {EXPERTISE_DATA.map((expertise, index) => (
                <ExpertiseCard key={expertise.id} expertise={expertise} index={index} />
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  }, [activeSection]);

  return content;
};

const About = () => {
  const [activeSection, setActiveSection] = useState('mission');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const handleSectionChange = useCallback((sectionId) => {
    setActiveSection(sectionId);
  }, []);

  const memoizedTabs = useMemo(() => 
    SECTIONS.map((section) => (
      <NavigationTab
        key={section.id}
        section={section}
        isActive={activeSection === section.id}
        onClick={() => handleSectionChange(section.id)}
      />
    )), [activeSection, handleSectionChange]
  );

  return (
    <div className={`
      min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-500
      ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
    `}>
      <header className="container mx-auto px-6 lg:px-12 pt-20 pb-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            Qui sommes-nous ?
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Nous sommes une équipe de passionnés qui bâtissent l'avenir numérique de l'Afrique.
          </p>
        </div>
        <nav className="border-b border-slate-200 dark:border-slate-700 mb-16" role="tablist">
          <div className="flex justify-center gap-8 -mb-px">
          {memoizedTabs}
          </div>
        </nav>
      </header>
      <main className="container mx-auto px-6 lg:px-12 pb-20">
        <SectionContent activeSection={activeSection} />
      </main>
    </div>
  );
};

export default About;