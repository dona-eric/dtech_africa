// pages/Formations.jsx
// Page « Formations » : en-tête avec pile de cartes animée, catalogue filtrable, parcours de l'apprenant,
// méthode pédagogique, FAQ et formulaire de pré-inscription (envoyé par email via EmailJS).

import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
import { sendEmail } from "../SERVICES/mail-service.js";
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  Code,
  User,
  Clock,
  ArrowRight,
  Shield,
  BarChart2,
  Brain,
  CheckCircle2,
  X,
  Send,
  HelpCircle,
  ChevronDown,
  Award,
  Laptop,
  Sparkles,
  Layers,
  Loader2,
  XCircle,
  PhoneCall,
  Building2,
  Handshake,
} from "lucide-react";
import usePageMeta from '../hooks/usePageMeta';
import { fadeUp, SectionHeader, CountUp, TiltCard, AnimatedBlobs } from '../components/ui/motion';

// Données des formations
const FORMATIONS_DATA = [
  {
    id: 1,
    title: "Masterclass en Machine Learning & IA",
    category: "Data & IA",
    badge: "Intensif",
    description: "Devenez un expert en apprentissage automatique, de la théorie à la mise en œuvre de modèles complexes. Apprenez à construire et déployer des solutions d'IA évolutives.",
    skills: ["Python", "Scikit-learn", "TensorFlow", "Modélisation", "Déploiement API"],
    target: "Développeurs, Data Scientists juniors, Ingénieurs",
    duration: "4 semaines",
    modalite: "En ligne & Présentiel",
    icon: Brain,
    color: "bg-indigo-600",
    gradient: "from-indigo-500 to-blue-600",
    badgeColor: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300"
  },
  {
    id: 2,
    title: "Développement Full-Stack avec React & Node.js",
    category: "Développement Web",
    badge: "Populaire",
    description: "Maîtrisez les deux côtés du développement web moderne. De la conception d'API robustes avec Node.js à la création d'interfaces utilisateur dynamiques avec React.",
    skills: ["React", "Node.js", "APIs RESTful", "MongoDB", "Déploiement Cloud"],
    target: "Développeurs débutants et intermédiaires",
    duration: "6 semaines",
    modalite: "En ligne & Présentiel",
    icon: Code,
    color: "bg-purple-600",
    gradient: "from-purple-500 to-fuchsia-600",
    badgeColor: "bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-300"
  },
  {
    id: 3,
    title: "Analyse de Données & Business Intelligence",
    category: "Data & IA",
    badge: "Recommandé",
    description: "Apprenez à transformer des données brutes en informations stratégiques. Découvrez les bibliothèques clés pour l'analyse, la manipulation et la visualisation de données complexes.",
    skills: ["Python", "Pandas", "Power BI", "SQL", "Analyse de données"],
    target: "Analystes, chefs de projet, étudiants",
    duration: "3 semaines",
    modalite: "En ligne & Présentiel",
    icon: BarChart2,
    color: "bg-emerald-600",
    gradient: "from-emerald-500 to-teal-600",
    badgeColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300"
  },
  {
    id: 4,
    title: "Cybersécurité & Sécurité des Applications",
    category: "Cybersécurité",
    badge: "Nouveau",
    description: "Protégez vos applications et infrastructures numériques contre les menaces. Ce cours couvre les meilleures pratiques de sécurité, le testing et la gestion des risques.",
    skills: ["OWASP", "Tests d'intrusion", "Sécurité Cloud", "Cryptographie"],
    target: "Administrateurs système, développeurs, ingénieurs IT",
    duration: "5 semaines",
    modalite: "En ligne",
    icon: Shield,
    color: "bg-rose-600",
    gradient: "from-rose-500 to-orange-500",
    badgeColor: "bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300"
  },
];

// Piliers de la méthode DTech
const PILIERS = [
  {
    icon: Laptop,
    title: "100% Pratique & Projets Réels",
    desc: "Pas de cours théoriques ennuyeux. Vous construisez des projets concrets adaptés au marché africain et international."
  },
  {
    icon: User,
    title: "Formateurs & Mentors Experts",
    desc: "Un accompagnement individuel par des Data Scientists et Ingenieurs Logiciel en activité dans l'industrie."
  },
  {
    icon: Layers,
    title: "Format Hybride & Souple",
    desc: "Suivez vos cours en ligne ou en présentiel avec des horaires adaptés aux étudiants et professionnels."
  },
  {
    icon: Award,
    title: "Attestation & Insertion",
    desc: "Recevez une certification reconnue et intégrez notre réseau de talents pour des opportunités."
  }
];

// FAQ
const FAQ_ITEMS = [
  {
    question: "Comment s'inscrire et quelles sont les modalités de paiement ?",
    answer: "Vous pouvez vous inscrire directement via le bouton 'S'inscrire' sur la formation choisie. Nous acceptons les paiements par Mobile Money (MTN, Moov) et virement bancaire. Des facilités de paiement en tranches sont également disponibles."
  },
  {
    question: "Les formations sont-elles adaptées aux débutants ?",
    answer: "Oui ! Nos programmes sont structurés par niveaux. Certains modules démarrent par les fondamentaux avant d'aborder des projets avancés."
  },
  {
    question: "Obtient-on une attestation / certificat à la fin ?",
    answer: "Absolument. Chaque participant qui valide les projets pratiques de fin de parcours reçoit une attestation de formation certifiée par DTech-Africa."
  },
  {
    question: "Comment se déroulent les cours en ligne et en présentiel ?",
    answer: "Les cours combinent des sessions en direct (webinaires interactifs), des exercices pratiques sur notre plateforme, et des ateliers de mentorat individuel."
  }
];

const CATEGORIES = ["Toutes", "Data & IA", "Développement Web", "Cybersécurité"];

// Parcours de l'apprenant, de l'inscription à l'attestation
const PARCOURS = [
  { icon: Send, title: "Pré-inscription", desc: "Choisissez votre formation et remplissez le formulaire en 2 minutes." },
  { icon: PhoneCall, title: "Échange & validation", desc: "Nous vous rappelons pour confirmer votre niveau, le format et les modalités." },
  { icon: Laptop, title: "Apprentissage pratique", desc: "Sessions en direct, exercices pratiques et mentorat individuel." },
  { icon: Award, title: "Projet final & attestation", desc: "Validez votre projet de fin de parcours et recevez votre attestation." },
];

/* ------------------------------------------------------------------ */
/* Composants de présentation                                          */
/* ------------------------------------------------------------------ */

// Pile de cartes de formation : la carte du dessus passe derrière toutes les 3,5 secondes
function FormationDeck({ onEnroll }) {
  const reduce = useReducedMotion();
  const [order, setOrder] = useState(FORMATIONS_DATA.map((f) => f.id));
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setOrder((o) => [...o.slice(1), o[0]]), 3500);
    return () => clearInterval(id);
  }, [reduce, paused]);

  return (
    <div
      className="relative h-[24rem] w-full max-w-sm mx-auto"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {order.map((id, pos) => {
        const f = FORMATIONS_DATA.find((x) => x.id === id);
        const Icon = f.icon;
        const isFront = pos === 0;
        return (
          <motion.div
            key={id}
            className={`absolute inset-x-0 top-0 rounded-3xl p-7 text-white bg-gradient-to-br ${f.gradient} shadow-2xl`}
            style={{ zIndex: FORMATIONS_DATA.length - pos }}
            animate={{
              y: pos * 22,
              scale: 1 - pos * 0.06,
              rotate: pos === 0 ? 0 : pos % 2 ? 3 : -3,
              opacity: pos > 2 ? 0 : 1,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            aria-hidden={!isFront}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                <Icon size={24} />
              </div>
              <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-semibold">{f.badge}</span>
            </div>
            <p className="text-xs uppercase tracking-wider text-white/70 mb-1">{f.category}</p>
            <h3 className="text-xl font-bold mb-4 text-white leading-snug">{f.title}</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {f.skills.slice(0, 3).map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-md bg-white/15 text-xs">{s}</span>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5"><Clock size={16} /> {f.duration}</span>
              <button
                type="button"
                tabIndex={isFront ? 0 : -1}
                onClick={() => onEnroll(f)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-900 font-semibold hover:bg-white/90 transition"
              >
                S'inscrire <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function FormationCard({ formation, onEnroll }) {
  const Icon = formation.icon;
  return (
    <TiltCard max={5} className="group h-full flex flex-col bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow overflow-hidden">
      {/* Bandeau coloré */}
      <div className={`relative p-6 bg-gradient-to-br ${formation.gradient} text-white overflow-hidden`}>
        <Icon className="absolute -right-6 -bottom-6 w-28 h-28 text-white/15 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" aria-hidden="true" />
        <div className="relative flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
            <Icon size={24} />
          </div>
          <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-semibold">{formation.badge}</span>
        </div>
        <p className="relative text-xs uppercase tracking-wider text-white/75">{formation.category}</p>
        <h3 className="relative text-xl font-bold leading-snug text-white">{formation.title}</h3>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-5 leading-relaxed">{formation.description}</p>

        <div className="grid grid-cols-2 gap-3 text-sm mb-5">
          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300">
            <Clock size={16} className="text-indigo-500 flex-shrink-0" />
            <span className="font-semibold">{formation.duration}</span>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300">
            <Laptop size={16} className="text-indigo-500 flex-shrink-0" />
            <span className="font-semibold text-xs leading-tight">{formation.modalite}</span>
          </div>
        </div>

        <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400 mb-5">
          <User size={16} className="text-indigo-500 mt-0.5 flex-shrink-0" />
          <span>{formation.target}</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {formation.skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700/60 rounded-md text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              {skill}
            </span>
          ))}
        </div>

        <button
          onClick={() => onEnroll(formation)}
          className={`mt-auto w-full py-3 px-4 bg-gradient-to-r ${formation.gradient} text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2`}
        >
          <span>S'inscrire à cette session</span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </TiltCard>
  );
}

// Étapes du parcours, avec une ligne qui se remplit au défilement
function Parcours() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section className="py-24 md:py-28 bg-slate-50 dark:bg-slate-800/30">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Votre parcours"
          title="De l'inscription à l'attestation"
          subtitle="Un accompagnement à chaque étape, pour que vous alliez jusqu'au bout."
        />
        <div ref={ref} className="relative">
          {/* Ligne de progression (horizontale sur grand écran, verticale sur mobile) */}
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-1 rounded-full bg-slate-200 dark:bg-slate-700" aria-hidden="true">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 origin-left" style={{ scaleX: progress }} />
          </div>
          <div className="md:hidden absolute top-0 bottom-0 left-8 w-1 -translate-x-1/2 rounded-full bg-slate-200 dark:bg-slate-700" aria-hidden="true">
            <motion.div className="w-full h-full rounded-full bg-gradient-to-b from-indigo-500 to-purple-500 origin-top" style={{ scaleY: progress }} />
          </div>

          <ol className="relative grid md:grid-cols-4 gap-10 md:gap-6">
            {PARCOURS.map((step, i) => (
              <motion.li
                key={step.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="flex md:flex-col items-start md:items-center gap-5 md:text-center"
              >
                <div className="relative z-10 w-16 h-16 flex-shrink-0 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-lg">
                  <step.icon size={26} />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{step.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{step.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function Formations() {
  usePageMeta({ title: 'Formations tech', description: 'Formations pratiques en Machine Learning, développement Full-Stack, analyse de données et cybersécurité, en ligne et en présentiel au Bénin.', path: '/formations' });

  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [selectedFormation, setSelectedFormation] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(null);
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const recaptchaRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    modalite: "En ligne",
    message: ""
  });

  const filteredFormations = selectedCategory === "Toutes"
    ? FORMATIONS_DATA
    : FORMATIONS_DATA.filter(f => f.category === selectedCategory);

  const handleEnrollClick = (formation) => {
    setSelectedFormation(formation);
    setSubmitted(false);
    setSendError(null);
    setRecaptchaToken(null);
  };

  const handleCloseModal = () => {
    if (sending) return;
    setSelectedFormation(null);
    setSubmitted(false);
    setSendError(null);
    setRecaptchaToken(null);
  };

  // Fenêtre d'inscription : fermeture avec Échap et blocage du défilement de la page
  useEffect(() => {
    if (!selectedFormation) return;
    const onKey = (e) => e.key === "Escape" && handleCloseModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSendError(null);

    if (!recaptchaToken) {
      setSendError("Veuillez valider que vous n'êtes pas un robot.");
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const message = [
      "Nouvelle pré-inscription à une formation",
      "",
      `Formation : ${selectedFormation.title}`,
      `Durée : ${selectedFormation.duration}`,
      `Format souhaité : ${formData.modalite}`,
      "",
      `Nom : ${name}`,
      `Email : ${email}`,
      `Téléphone / WhatsApp : ${phone}`,
      "",
      "Message :",
      formData.message.trim() || "(aucun)",
    ].join("\n");

    setSending(true);
    try {
      await sendEmail(
        { name, email },
        message,
        `Pré-inscription : ${selectedFormation.title} (${name})`,
        recaptchaToken
      );
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", modalite: "En ligne", message: "" });
    } catch (err) {
      setSendError(
        "L'envoi a échoué. Réessayez dans un instant ou contactez-nous directement depuis la page Contact."
      );
    } finally {
      setSending(false);
      setRecaptchaToken(null);
      recaptchaRef.current?.reset();
    }
  };

  const reduce = useReducedMotion();

  return (
    <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">

      {/* ===== En-tête ===== */}
      <section className="relative overflow-hidden">
        <AnimatedBlobs colors={["bg-indigo-400/20 dark:bg-indigo-500/10", "bg-emerald-400/20 dark:bg-emerald-500/10"]} />
        <div className="container mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 relative grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full mb-6"
            >
              <Sparkles size={14} /> Bootcamps & Formations DTech-Africa
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold leading-tight mb-6"
            >
              Formez-vous aux compétences tech{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600 dark:from-indigo-400 dark:via-purple-400 dark:to-emerald-400 bg-clip-text text-transparent">
                les plus recherchées
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 mb-8"
            >
              Des parcours 100% pratiques animés par des experts en activité, en ligne ou en présentiel, pour passer de la
              théorie à des projets concrets.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
            >
              <a
                href="#catalogue"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-600 text-white font-semibold rounded-full shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition transform hover:scale-105"
              >
                Voir les formations <ArrowRight size={18} />
              </a>
              <a
                href="#entreprise"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-semibold rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                Formation en entreprise
              </a>
            </motion.div>
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              {[
                { value: FORMATIONS_DATA.length, suffix: "", label: "parcours" },
                { value: 100, suffix: "%", label: "pratique" },
                { value: 2, suffix: "", label: "formats : en ligne & présentiel" },
              ].map((k) => (
                <div key={k.label} className="text-center lg:text-left">
                  <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                    <CountUp value={k.value} suffix={k.suffix} duration={1.2} />
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 leading-tight">{k.label}</div>
                </div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            <FormationDeck onEnroll={handleEnrollClick} />
          </motion.div>
        </div>
      </section>

      {/* ===== Catalogue ===== */}
      <section id="catalogue" className="py-20 md:py-28 scroll-mt-20">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Catalogue"
            title="Nos programmes de formation"
            subtitle="Choisissez votre domaine et rejoignez la prochaine session."
            className="mb-10"
          />

          {/* Filtres, avec une pastille qui glisse vers la catégorie active */}
          <div className="flex flex-wrap justify-center gap-2 mb-12 p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 w-fit mx-auto">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`relative px-5 py-2 rounded-full font-medium text-sm transition-colors ${
                    active ? "text-white" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="formation-filter"
                      className="absolute inset-0 rounded-full bg-indigo-600 shadow-md shadow-indigo-500/30"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{cat}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout={!reduce} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <AnimatePresence mode="popLayout">
              {filteredFormations.map((formation) => (
                <motion.div
                  key={formation.id}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                >
                  <FormationCard formation={formation} onEnroll={handleEnrollClick} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ===== Parcours de l'apprenant ===== */}
      <Parcours />

      {/* ===== Méthode ===== */}
      <section className="py-24 md:py-28">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Notre pédagogie"
            title="La méthode DTech-Africa"
            subtitle="Une pédagogie axée sur l'excellence, la pratique intensive et l'accompagnement personnalisé."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILIERS.map((pilier, idx) => (
              <motion.div
                key={pilier.title}
                custom={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                whileHover={{ y: -8 }}
                className="group relative bg-white dark:bg-slate-800 p-7 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-md hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/40 rounded-2xl flex items-center justify-center mb-5 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors"
                >
                  <pilier.icon size={26} />
                </motion.div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{pilier.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{pilier.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-24 md:py-28 bg-slate-50 dark:bg-slate-800/30">
        <div className="container mx-auto px-6 max-w-3xl">
          <SectionHeader badge="FAQ" title="Questions fréquentes" />
          <div className="space-y-4">
            {FAQ_ITEMS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <motion.div
                  key={faq.question}
                  custom={idx}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`bg-white dark:bg-slate-800 border rounded-2xl overflow-hidden transition-colors ${
                    open ? "border-indigo-300 dark:border-indigo-500/50 shadow-md" : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    className="w-full p-6 text-left font-semibold text-slate-900 dark:text-white flex justify-between items-center gap-4 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle size={18} className="text-indigo-500 flex-shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronDown size={20} className={`text-slate-400 transition-transform duration-300 flex-shrink-0 ${open ? "rotate-180 text-indigo-600" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="px-6 pb-6 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Formation en entreprise ===== */}
      <section id="entreprise" className="py-24 md:py-28 scroll-mt-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl p-10 sm:p-14 text-white bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 shadow-2xl"
          >
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <Building2 className="absolute -left-8 -bottom-8 w-48 h-48 text-white/5" aria-hidden="true" />
            <div className="relative grid lg:grid-cols-3 gap-10 items-center">
              <div className="lg:col-span-2 text-center lg:text-left">
                <h2 className="text-2xl md:text-3xl font-extrabold mb-4 text-white">
                  Vous souhaitez une formation sur mesure pour votre entreprise ?
                </h2>
                <p className="text-indigo-100 text-base md:text-lg max-w-2xl">
                  Nous concevons des programmes intra-entreprise adaptés aux besoins spécifiques de vos équipes techniques.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  to="/contact?sujet=formation"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-indigo-700 font-bold rounded-full shadow-lg hover:bg-indigo-50 transition transform hover:scale-105"
                >
                  Demander un devis entreprise <ArrowRight size={18} />
                </Link>
                <Link
                  to="/partenaires"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition"
                >
                  <Handshake size={18} /> Devenir partenaire académique
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal d'Inscription Rapide */}
      <AnimatePresence>
        {selectedFormation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 dark:border-slate-700 relative"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                aria-label="Fermer"
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 dark:hover:text-white p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <X size={20} />
              </button>

              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Demande envoyée avec succès !
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Merci pour votre intérêt. Notre équipe pédagogique vous recontactera sous 24h sur votre téléphone / WhatsApp pour finaliser votre inscription.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="mb-6">
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      Pré-inscription
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                      {selectedFormation.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Durée : {selectedFormation.duration} • Format : {selectedFormation.modalite}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Jean Koffi"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="jean@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Téléphone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+229 01 00 00 00"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Format préféré
                      </label>
                      <select
                        value={formData.modalite}
                        onChange={(e) => setFormData({ ...formData, modalite: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                      >
                        <option value="En ligne">En ligne (Live Zoom / Google Meet)</option>
                        <option value="Présentiel">Présentiel (Atelier pratique)</option>
                        <option value="Hybride">Hybride (En ligne + Présentiel)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Message ou questions (optionnel)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Avez-vous des attentes particulières ?"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none"
                      ></textarea>
                    </div>

                    <div className="flex justify-center">
                      {/* Captcha réduit sur les petits écrans (sa largeur fixe de 304 px déborderait) */}
                      <div className="w-[259px] h-[67px] min-[400px]:w-auto min-[400px]:h-auto">
                        <div className="origin-top-left scale-[0.85] min-[400px]:scale-100">
                          <ReCAPTCHA
                            ref={recaptchaRef}
                            sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                            onChange={(token) => {
                              setRecaptchaToken(token);
                              setSendError(null);
                            }}
                            onExpired={() => setRecaptchaToken(null)}
                          />
                        </div>
                      </div>
                    </div>

                    {sendError && (
                      <div role="alert" className="flex items-start gap-2 p-3 rounded-xl text-sm bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300">
                        <XCircle className="flex-shrink-0 w-5 h-5 mt-0.5" />
                        <span>{sendError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-2"
                    >
                      {sending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                      <span>{sending ? "Envoi en cours..." : "Valider ma pré-inscription"}</span>
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}