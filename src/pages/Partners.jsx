// pages/Partners.jsx
// Page « Devenir partenaire » : types de partenariat, avantages, processus et formulaire de candidature.

import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ReCAPTCHA from 'react-google-recaptcha';
import {
  Handshake,
  Cpu,
  GraduationCap,
  Building2,
  HeartHandshake,
  Megaphone,
  Users,
  Lightbulb,
  Network,
  CalendarDays,
  Wrench,
  MessageSquare,
  PhoneCall,
  FileText,
  Rocket,
  Send,
  Loader2,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ArrowRight,
  Check,
} from 'lucide-react';
import { sendEmail } from '../SERVICES/mail-service.js';
import usePageMeta from '../hooks/usePageMeta';

// Types de partenariat proposés
const PARTNER_TYPES = [
  {
    id: 'technologique',
    label: 'Partenaire technologique',
    icon: Cpu,
    color: 'from-indigo-500 to-blue-500',
    audience: 'Éditeurs de logiciels, fournisseurs cloud, startups tech',
    benefits: [
      'Intégration de vos outils dans nos projets clients',
      'Co-développement de solutions pour le marché africain',
      'Démonstrations et ateliers auprès de nos apprenants',
    ],
  },
  {
    id: 'academique',
    label: 'Partenaire académique',
    icon: GraduationCap,
    color: 'from-emerald-500 to-teal-500',
    audience: 'Universités, écoles, centres de formation',
    benefits: [
      'Programmes de formation co-construits et certifiants',
      'Stages et projets réels pour vos étudiants',
      'Interventions de nos experts Data, IA et développement',
    ],
  },
  {
    id: 'entreprise',
    label: 'Entreprise & institution',
    icon: Building2,
    color: 'from-purple-500 to-fuchsia-500',
    audience: 'PME, grands comptes, administrations',
    benefits: [
      'Accès prioritaire aux talents que nous formons',
      'Formations intra-entreprise pour vos équipes',
      'Accompagnement dans votre transformation numérique',
    ],
  },
  {
    id: 'impact',
    label: "Partenaire d'impact",
    icon: HeartHandshake,
    color: 'from-orange-500 to-rose-500',
    audience: 'ONG, fondations, programmes de développement',
    benefits: [
      "Programmes d'inclusion numérique pour les jeunes",
      'Bourses de formation et parrainage de talents',
      'Projets tech au service des communautés',
    ],
  },
];

// Ce que le partenariat apporte
const ADVANTAGES = [
  { icon: Megaphone, title: 'Visibilité', desc: 'Votre marque mise en avant sur nos supports, événements et réseaux sociaux.' },
  { icon: Users, title: 'Accès aux talents', desc: 'Rencontrez des profils Data, IA et développement formés sur des projets concrets.' },
  { icon: Lightbulb, title: 'Co-innovation', desc: 'Concevons ensemble des solutions adaptées aux réalités du marché africain.' },
  { icon: Network, title: 'Réseau', desc: "Rejoignez un écosystème d'entreprises, d'écoles et d'acteurs tech engagés." },
  { icon: CalendarDays, title: 'Événements', desc: 'Participez à nos ateliers, bootcamps et rencontres en tant que partenaire.' },
  { icon: Wrench, title: 'Expertise technique', desc: 'Bénéficiez du savoir-faire de notre équipe en data, cloud et développement.' },
];

// Étapes du processus
const STEPS = [
  { icon: MessageSquare, title: 'Prise de contact', desc: 'Vous remplissez le formulaire ci-dessous en quelques minutes.' },
  { icon: PhoneCall, title: 'Échange découverte', desc: 'Un appel pour comprendre vos objectifs et vos attentes.' },
  { icon: FileText, title: 'Proposition sur mesure', desc: 'Nous vous proposons un partenariat adapté, avec des engagements clairs.' },
  { icon: Rocket, title: 'Lancement & suivi', desc: 'Nous lançons les premières actions et faisons des points réguliers.' },
];

const FAQ_ITEMS = [
  {
    question: 'Faut-il obligatoirement un apport financier pour devenir partenaire ?',
    answer:
      "Non. Un partenariat peut reposer sur un échange de compétences, de ressources, de visibilité ou d'opportunités pour nos apprenants. Nous construisons chaque partenariat selon ce que chacun peut apporter.",
  },
  {
    question: 'Les partenariats sont-ils ouverts aux structures hors du Bénin ?',
    answer:
      'Oui. Nous sommes basés à Abomey-Calavi, mais nous travaillons volontiers avec des partenaires partout en Afrique et ailleurs, à distance comme en présentiel.',
  },
  {
    question: 'Combien de temps faut-il pour lancer un partenariat ?',
    answer:
      "Cela dépend de sa nature. Nous revenons vers vous rapidement après réception de votre demande pour planifier un premier échange, puis nous avançons à votre rythme.",
  },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_FORM = {
  organization: '',
  name: '',
  role: '',
  email: '',
  phone: '',
  website: '',
  type: PARTNER_TYPES[0].label,
  message: '',
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' } }),
};

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition';
const labelClass = 'block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1';

function SectionHeader({ badge, title, subtitle }) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-14">
      <span className="inline-block px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full mb-4">
        {badge}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">{title}</h2>
      {subtitle && <p className="text-lg text-slate-600 dark:text-slate-300">{subtitle}</p>}
    </div>
  );
}

export default function Partners() {
  usePageMeta({
    title: 'Devenir partenaire',
    description:
      "Entreprises, écoles, ONG, acteurs tech : devenez partenaire de DTech-Africa et construisons ensemble l'avenir numérique de l'Afrique.",
    path: '/partenaires',
  });

  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState(null); // { type: 'sending' | 'success' | 'error', message }
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const recaptchaRef = useRef(null);
  const formRef = useRef(null);
  const isSending = status?.type === 'sending';

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const chooseType = (label) => {
    setForm((f) => ({ ...f, type: label }));
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validate = () => {
    if (!form.organization.trim()) return "Indiquez le nom de votre organisation.";
    if (form.name.trim().length < 2) return 'Indiquez votre nom complet.';
    if (!EMAIL_REGEX.test(form.email.trim())) return 'Veuillez entrer un email valide.';
    if (form.message.trim().length < 20) return 'Décrivez votre projet de partenariat en quelques phrases (20 caractères minimum).';
    if (form.message.trim().length > 3000) return 'Le message ne peut pas dépasser 3000 caractères.';
    if (!recaptchaToken) return "Veuillez valider que vous n'êtes pas un robot.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const error = validate();
    if (error) {
      setStatus({ type: 'error', message: error });
      return;
    }

    const f = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    const message = [
      'Nouvelle demande de partenariat',
      '',
      `Type de partenariat : ${f.type}`,
      `Organisation : ${f.organization}`,
      `Site web : ${f.website || '(non renseigné)'}`,
      '',
      `Contact : ${f.name}${f.role ? ` (${f.role})` : ''}`,
      `Email : ${f.email}`,
      `Téléphone : ${f.phone || '(non renseigné)'}`,
      '',
      'Projet de partenariat :',
      f.message,
    ].join('\n');

    setStatus({ type: 'sending', message: 'Envoi en cours...' });
    try {
      await sendEmail({ name: f.name, email: f.email }, message, `Partenariat : ${f.organization} (${f.type})`, recaptchaToken);
      setStatus({
        type: 'success',
        message: 'Merci ! Votre demande de partenariat a bien été envoyée. Notre équipe vous recontacte très vite.',
      });
      setForm(EMPTY_FORM);
    } catch {
      setStatus({
        type: 'error',
        message: "L'envoi a échoué. Réessayez dans un instant ou écrivez-nous depuis la page Contact.",
      });
    } finally {
      setRecaptchaToken(null);
      recaptchaRef.current?.reset();
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      {/* ===== En-tête ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-600 to-blue-600 text-white">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-blue-400/20 blur-3xl" aria-hidden="true" />
        <div className="container mx-auto px-6 py-24 md:py-32 relative text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold bg-white/15 rounded-full mb-6"
          >
            <Handshake size={16} /> Programme Partenaires DTech-Africa
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-white"
          >
            Construisons ensemble
            <br />
            l'avenir numérique de l'Afrique
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto mb-10"
          >
            Entreprises, écoles, ONG ou acteurs tech : associez-vous à DTech-Africa pour former des talents, innover
            et créer des solutions qui ont un impact réel.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#candidature"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-700 font-semibold rounded-full shadow-lg hover:bg-indigo-50 transition transform hover:scale-105"
            >
              Proposer un partenariat <ArrowRight size={18} />
            </a>
            <a
              href="#types"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition"
            >
              Découvrir les formules
            </a>
          </motion.div>
        </div>
      </section>

      {/* ===== Types de partenariat ===== */}
      <section id="types" className="py-20 md:py-28 scroll-mt-24">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Formules"
            title="Quel partenaire êtes-vous ?"
            subtitle="Chaque partenariat est construit sur mesure. Voici les formes de collaboration les plus courantes."
          />
          <div className="grid sm:grid-cols-2 gap-8">
            {PARTNER_TYPES.map((t, i) => (
              <motion.div
                key={t.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="group flex flex-col bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${t.color} text-white flex items-center justify-center mb-6 shadow-md`}>
                  <t.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{t.label}</h3>
                <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mb-5">{t.audience}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {t.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                      <Check size={18} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => chooseType(t.label)}
                  className="inline-flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors self-start"
                >
                  Choisir cette formule
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Avantages ===== */}
      <section className="py-20 md:py-28 bg-slate-50 dark:bg-slate-800/40">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Avantages"
            title="Ce que vous gagnez à nos côtés"
            subtitle="Un partenariat gagnant-gagnant, avec des bénéfices concrets pour votre organisation."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADVANTAGES.map((a, i) => (
              <motion.div
                key={a.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                  <a.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{a.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Processus ===== */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6">
          <SectionHeader badge="Processus" title="Comment ça se passe ?" subtitle="Quatre étapes simples, du premier contact au lancement." />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="relative text-center"
              >
                <div className="relative mx-auto w-16 h-16 rounded-full bg-indigo-600 text-white flex items-center justify-center mb-5 shadow-lg shadow-indigo-500/30">
                  <s.icon size={26} />
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 text-xs font-bold flex items-center justify-center border-2 border-indigo-600">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{s.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== Formulaire de candidature ===== */}
      <section id="candidature" ref={formRef} className="py-20 md:py-28 bg-slate-50 dark:bg-slate-800/40 scroll-mt-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2">
              <span className="inline-block px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full mb-4">
                Candidature
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Parlons de votre projet</h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
                Dites-nous qui vous êtes et ce que vous souhaitez construire avec nous. Nous revenons vers vous rapidement pour
                organiser un premier échange.
              </p>
              <div className="space-y-4">
                {['Réponse personnalisée', 'Premier échange sans engagement', 'Partenariat adapté à vos moyens'].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 size={20} className="text-emerald-500 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <motion.form
              onSubmit={handleSubmit}
              noValidate
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6 sm:p-8 space-y-5"
            >
              <div>
                <label htmlFor="p-type" className={labelClass}>Type de partenariat *</label>
                <select id="p-type" name="type" value={form.type} onChange={handleChange} className={inputClass}>
                  {PARTNER_TYPES.map((t) => (
                    <option key={t.id} value={t.label}>{t.label}</option>
                  ))}
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="p-org" className={labelClass}>Organisation *</label>
                  <input id="p-org" name="organization" value={form.organization} onChange={handleChange} className={inputClass} placeholder="Nom de votre structure" autoComplete="organization" />
                </div>
                <div>
                  <label htmlFor="p-web" className={labelClass}>Site web</label>
                  <input id="p-web" name="website" type="url" value={form.website} onChange={handleChange} className={inputClass} placeholder="https://..." autoComplete="url" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="p-name" className={labelClass}>Nom complet *</label>
                  <input id="p-name" name="name" value={form.name} onChange={handleChange} className={inputClass} placeholder="Votre nom" autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="p-role" className={labelClass}>Fonction</label>
                  <input id="p-role" name="role" value={form.role} onChange={handleChange} className={inputClass} placeholder="Ex : Directeur, RH, Responsable partenariats" autoComplete="organization-title" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="p-email" className={labelClass}>Email professionnel *</label>
                  <input id="p-email" name="email" type="email" value={form.email} onChange={handleChange} className={inputClass} placeholder="vous@organisation.com" autoComplete="email" />
                </div>
                <div>
                  <label htmlFor="p-phone" className={labelClass}>Téléphone / WhatsApp</label>
                  <input id="p-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className={inputClass} placeholder="+229 01 00 00 00 00" autoComplete="tel" />
                </div>
              </div>

              <div>
                <label htmlFor="p-msg" className={labelClass}>Votre projet de partenariat *</label>
                <textarea
                  id="p-msg"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                  placeholder="Qu'aimeriez-vous construire avec DTech-Africa ? Quels sont vos objectifs ?"
                />
              </div>

              {/* Captcha réduit sur les petits écrans (sa largeur fixe de 304 px déborderait) */}
              <div className="w-[259px] h-[67px] min-[400px]:w-auto min-[400px]:h-auto">
                <div className="origin-top-left scale-[0.85] min-[400px]:scale-100">
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                    onChange={(token) => {
                      setRecaptchaToken(token);
                      if (status?.type === 'error') setStatus(null);
                    }}
                    onExpired={() => setRecaptchaToken(null)}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {status && status.type !== 'sending' && (
                  <motion.div
                    key={status.type + status.message}
                    role={status.type === 'error' ? 'alert' : 'status'}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={`flex items-start gap-2 p-3 rounded-xl text-sm ${
                      status.type === 'success'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                        : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                    }`}
                  >
                    {status.type === 'success' ? <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isSending}
                className="w-full px-6 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-semibold text-lg shadow-lg flex items-center justify-center gap-3 transition"
              >
                {isSending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                {isSending ? 'Envoi en cours...' : 'Envoyer ma demande de partenariat'}
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6 max-w-3xl">
          <SectionHeader badge="FAQ" title="Questions fréquentes" />
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.question} className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden bg-white dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-slate-900 dark:text-white"
                  >
                    {item.question}
                    <ChevronDown size={20} className={`flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="px-5 pb-5 text-slate-600 dark:text-slate-300">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <p className="text-center text-slate-600 dark:text-slate-400 mt-10">
            Une autre question ?{' '}
            <Link to="/contact" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
              Contactez-nous
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
