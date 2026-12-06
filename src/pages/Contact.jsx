// pages/Contact.jsx
// Page « Contact » : coordonnées (copie en un clic, WhatsApp, horaires en direct), formulaire avec choix du sujet
// (présélectionnable via ?sujet=projet|formation|partenariat|autre), étapes après l'envoi et carte.

import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ReCAPTCHA from 'react-google-recaptcha';
import {
  Loader2,
  CheckCircle2,
  XCircle,
  Mail,
  User,
  Phone,
  MapPin,
  MessageSquare,
  Copy,
  Check,
  Clock,
  Send,
  Rocket,
  GraduationCap,
  Handshake,
  HelpCircle,
  ArrowRight,
  Inbox,
  CalendarCheck,
  MessageCircle,
} from 'lucide-react';
import { sendEmail } from '../SERVICES/mail-service.js';
import usePageMeta from '../hooks/usePageMeta';
import { fadeUp, AnimatedBlobs } from '../components/ui/motion';

const CONTACT_EMAIL = import.meta.env.VITE_MAIL_TO || '';
const CONTACT_PHONE = import.meta.env.VITE_PHONE_NUMBER || '';
const CONTACT_ADDRESS = import.meta.env.VITE_ADRESS || 'Abomey-Calavi, Atlantique, Bénin';
const WHATSAPP_URL = CONTACT_PHONE ? `https://wa.me/${CONTACT_PHONE.replace(/\D/g, '')}` : null;
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT_ADDRESS)}&output=embed`;
const MAX_MESSAGE = 2000;

const TOPICS = [
  { id: 'projet', label: 'Projet numérique', icon: Rocket },
  { id: 'formation', label: 'Formation', icon: GraduationCap },
  { id: 'partenariat', label: 'Partenariat', icon: Handshake },
  { id: 'autre', label: 'Autre', icon: HelpCircle },
];

const NEXT_STEPS = [
  { icon: Inbox, title: 'Nous lisons votre message', desc: 'Chaque demande est lue par un membre de l’équipe, pas par un robot.' },
  { icon: MessageCircle, title: 'Nous vous répondons sous 24h', desc: 'Par email ou par WhatsApp, selon ce qui vous convient le mieux.' },
  { icon: CalendarCheck, title: 'Un premier échange', desc: 'Nous planifions un appel pour comprendre votre besoin en détail.' },
];

// Ouvert du lundi au vendredi, de 9h à 18h, heure du Bénin
function useOpenNow() {
  const compute = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Porto-Novo',
      weekday: 'short',
      hour: 'numeric',
      hour12: false,
    }).formatToParts(new Date());
    const day = parts.find((p) => p.type === 'weekday')?.value;
    const hour = Number(parts.find((p) => p.type === 'hour')?.value);
    return !['Sat', 'Sun'].includes(day) && hour >= 9 && hour < 18;
  };
  const [open, setOpen] = useState(compute);
  useEffect(() => {
    const id = setInterval(() => setOpen(compute()), 60_000);
    return () => clearInterval(id);
  }, []);
  return open;
}

// Bouton « copier » avec confirmation
function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false);
  if (!value || !navigator.clipboard) return null;
  const copy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // presse-papiers indisponible : on ne fait rien
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copier ${label}`}
      className="relative p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700 transition"
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span key="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="block text-emerald-500">
            <Check size={18} />
          </motion.span>
        ) : (
          <motion.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="block">
            <Copy size={18} />
          </motion.span>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-slate-900 text-white text-xs whitespace-nowrap"
          >
            Copié !
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

const inputClass =
  'w-full pl-12 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition';

export default function Contact() {
  usePageMeta({
    title: 'Contact',
    description: "Contactez DTech-Africa pour discuter de votre projet numérique, d'une formation ou d'un partenariat. Réponse sous 24h.",
    path: '/contact',
  });

  const [searchParams] = useSearchParams();
  const initialTopic = TOPICS.some((t) => t.id === searchParams.get('sujet')) ? searchParams.get('sujet') : 'projet';

  const [topic, setTopic] = useState(initialTopic);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // { type: 'sending' | 'success' | 'error', message }
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const recaptchaRef = useRef(null);
  const isSending = status?.type === 'sending';
  const openNow = useOpenNow();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (status?.type === 'error') setStatus(null);
  };

  // Validation : renvoie un message d'erreur, ou null si tout est correct
  const validate = () => {
    const name = form.name.trim();
    if (!name) return 'Le nom est requis.';
    if (name.length < 2) return 'Le nom doit contenir au moins 2 caractères.';
    if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(name)) return 'Le nom ne doit contenir que des lettres, espaces et tirets.';
    const email = form.email.trim();
    if (!email) return "L'email est requis.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Veuillez entrer un email valide.';
    const message = form.message.trim();
    if (!message) return 'Le message est requis.';
    if (message.length < 10) return 'Le message doit contenir au moins 10 caractères.';
    if (message.length > MAX_MESSAGE) return `Le message ne peut pas dépasser ${MAX_MESSAGE} caractères.`;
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

    const topicLabel = TOPICS.find((t) => t.id === topic)?.label || 'Autre';
    const name = form.name.trim();
    const email = form.email.trim();
    setStatus({ type: 'sending', message: 'Envoi en cours...' });
    try {
      await sendEmail({ name, email }, `Sujet : ${topicLabel}\n\n${form.message.trim()}`, `[${topicLabel}] Nouveau message de ${name}`, recaptchaToken);
      setStatus({ type: 'success', message: 'Message envoyé avec succès ! Nous vous répondrons dès que possible.' });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({ type: 'error', message: "Une erreur est survenue lors de l'envoi du message. Veuillez réessayer plus tard." });
    } finally {
      // Un jeton reCAPTCHA n'est valable qu'une fois : on le réinitialise dans tous les cas
      setRecaptchaToken(null);
      recaptchaRef.current?.reset();
    }
  };

  const channels = [
    { icon: Mail, title: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, copy: 'l’adresse email', color: 'from-indigo-500 to-blue-600' },
    { icon: Phone, title: 'Téléphone', value: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/\s/g, '')}`, copy: 'le numéro', color: 'from-purple-500 to-fuchsia-600' },
    { icon: MapPin, title: 'Adresse', value: CONTACT_ADDRESS, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_ADDRESS)}`, external: true, color: 'from-emerald-500 to-teal-600' },
  ];

  const messageLength = form.message.length;

  return (
    <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      {/* ===== En-tête ===== */}
      <section className="relative overflow-hidden">
        <AnimatedBlobs />
        <div className="container mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-16 relative text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full mb-6"
          >
            <MessageSquare size={14} /> Contact
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6"
          >
            Parlons de votre{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 dark:from-indigo-400 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              projet
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8"
          >
            Une idée, une question sur nos formations ou une envie de collaborer ? Écrivez-nous : réponse garantie sous 24h.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <span
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
                openNow
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <span className="relative flex w-2.5 h-2.5">
                {openNow && <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />}
                <span className={`relative inline-flex w-2.5 h-2.5 rounded-full ${openNow ? 'bg-emerald-500' : 'bg-slate-400'}`} />
              </span>
              {openNow ? 'Nous sommes disponibles maintenant' : 'Fermé : nous vous répondons dès la réouverture'}
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <Clock size={16} /> Lun - Ven : 9h00 - 18h00
            </span>
          </motion.div>
        </div>
      </section>

      {/* ===== Canaux de contact ===== */}
      <section className="pb-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {channels.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.href}
              {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -6 }}
              className="group flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-[box-shadow,border-color]"
            >
              <div className={`w-12 h-12 flex-shrink-0 rounded-xl bg-gradient-to-br ${c.color} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                <c.icon size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-500 dark:text-slate-400">{c.title}</p>
                <p className="font-semibold text-slate-900 dark:text-white truncate">{c.value}</p>
              </div>
              {c.copy && <CopyButton value={c.value} label={c.copy} />}
            </motion.a>
          ))}
        </div>
      </section>

      {/* ===== Formulaire + infos ===== */}
      <section className="pb-24">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Formulaire */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl rounded-3xl p-6 sm:p-10"
          >
            <AnimatePresence mode="wait">
              {status?.type === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12"
                  role="status"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.1 }}
                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center"
                  >
                    <CheckCircle2 size={44} />
                  </motion.div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">Message bien reçu !</h2>
                  <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto mb-8">
                    Merci de nous avoir écrit. Un membre de l'équipe vous répond sous 24h.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus(null)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-slate-600 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                  >
                    Envoyer un autre message
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} noValidate exit={{ opacity: 0 }} className="space-y-6">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">Écrivez-nous</h2>
                    <p className="text-slate-600 dark:text-slate-400">Tous les champs sont obligatoires.</p>
                  </div>

                  {/* Choix du sujet */}
                  <fieldset>
                    <legend className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Votre demande concerne</legend>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {TOPICS.map((t) => {
                        const active = topic === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setTopic(t.id)}
                            aria-pressed={active}
                            className={`relative flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl border text-sm font-medium transition-colors ${
                              active
                                ? 'border-transparent text-white'
                                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300 dark:hover:border-indigo-500/50'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="contact-topic"
                                className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-md"
                                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              />
                            )}
                            <t.icon size={20} className="relative" />
                            <span className="relative">{t.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <AnimatePresence>
                      {topic === 'partenariat' && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-sm text-indigo-700 dark:text-indigo-300 mt-3 overflow-hidden"
                        >
                          Astuce : notre{' '}
                          <Link to="/partenaires#candidature" className="font-semibold underline">
                            formulaire de partenariat
                          </Link>{' '}
                          est plus complet pour ce type de demande.
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </fieldset>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Votre nom</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input id="c-name" name="name" value={form.name} onChange={handleChange} autoComplete="name" className={inputClass} placeholder="Votre nom complet" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Votre email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input id="c-email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" className={inputClass} placeholder="vous@exemple.com" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between mb-1">
                      <label htmlFor="c-msg" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Comment pouvons-nous vous aider ?</label>
                      <span className={`text-xs ${messageLength > MAX_MESSAGE ? 'text-red-500 font-semibold' : 'text-slate-400'}`}>
                        {messageLength}/{MAX_MESSAGE}
                      </span>
                    </div>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                      <textarea
                        id="c-msg"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={6}
                        className={`${inputClass} resize-none`}
                        placeholder="Décrivez brièvement votre projet, vos objectifs et vos attentes..."
                      />
                    </div>
                    {/* Jauge de longueur du message */}
                    <div className="h-1 mt-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                      <motion.div
                        className={`h-full ${messageLength > MAX_MESSAGE ? 'bg-red-500' : 'bg-indigo-500'}`}
                        animate={{ width: `${Math.min(100, (messageLength / MAX_MESSAGE) * 100)}%` }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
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

                  <AnimatePresence>
                    {status?.type === 'error' && (
                      <motion.div
                        role="alert"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-start gap-2 p-3 rounded-xl text-sm bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                      >
                        <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <span>{status.message}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    type="submit"
                    disabled={isSending}
                    whileHover={isSending ? undefined : { scale: 1.02 }}
                    whileTap={isSending ? undefined : { scale: 0.98 }}
                    className="w-full px-6 py-4 rounded-xl text-white font-semibold text-lg shadow-lg flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSending ? <Loader2 className="animate-spin w-5 h-5" /> : <Send className="w-5 h-5" />}
                    {isSending ? 'Envoi en cours...' : 'Envoyer mon message'}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Colonne d'informations */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl p-8 bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-xl"
            >
              <h3 className="text-xl font-bold mb-6 text-white">Et ensuite ?</h3>
              <ol className="space-y-6">
                {NEXT_STEPS.map((s, i) => (
                  <motion.li
                    key={s.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.15 }}
                    className="flex gap-4"
                  >
                    <div className="relative flex-shrink-0">
                      <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                        <s.icon size={20} />
                      </div>
                      {i < NEXT_STEPS.length - 1 && <div className="absolute left-1/2 top-12 w-px h-6 bg-white/30" aria-hidden="true" />}
                    </div>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="text-sm text-indigo-100">{s.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
              {WHATSAPP_URL && (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#25D366] text-white font-semibold hover:brightness-95 transition"
                >
                  <MessageCircle size={20} /> Écrire sur WhatsApp
                </a>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg bg-slate-100 dark:bg-slate-800"
            >
              <iframe
                title={`Carte : ${CONTACT_ADDRESS}`}
                src={MAP_SRC}
                className="w-full h-64 border-0 dark:opacity-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 px-5 py-4 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                <span className="flex items-center gap-2">
                  <MapPin size={16} /> {CONTACT_ADDRESS}
                </span>
                <ArrowRight size={16} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
