import React, { useState } from "react";
import {
  Loader2,
  CheckCircle,
  XCircle,
  Mail,
  User,
  Phone,
  Building,
  Briefcase
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReCAPTCHA from "react-google-recaptcha";
import { sendEmail } from "../SERVICES/mail-service.js";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const PHONE_NUMBER = import.meta.env.VITE_PHONE_NUMBER;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Fonctions de validation
  const validateName = (name) => {
    const trimmed = name.trim();
    if (!trimmed) return { valid: false, message: 'Le nom est requis' };
    if (trimmed.length < 2) return { valid: false, message: 'Le nom doit contenir au moins 2 caractères' };
    if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(trimmed)) return { valid: false, message: 'Le nom ne doit contenir que des lettres, espaces et tirets' };
    return { valid: true };
  };

  const validateEmail = (email) => {
    const trimmed = email.trim();
    if (!trimmed) return { valid: false, message: 'L\'email est requis' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return { valid: false, message: 'Veuillez entrer un email valide' };
    return { valid: true };
  };

  const validateMessage = (message) => {
    const trimmed = message.trim();
    if (!trimmed) return { valid: false, message: 'Le message est requis' };
    if (trimmed.length < 10) return { valid: false, message: 'Le message doit contenir au moins 10 caractères' };
    if (trimmed.length > 2000) return { valid: false, message: 'Le message ne peut pas dépasser 2000 caractères' };
    return { valid: true };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setStatus(null);
    
    if (!recaptchaToken) {
      setStatus({ type: "error", message: "Veuillez valider que vous n'êtes pas un robot" });
      return;
    }

    const nameValidation = validateName(form.name);
    if (!nameValidation.valid) {
      setStatus({ type: "error", message: nameValidation.message });
      return;
    }

    const emailValidation = validateEmail(form.email);
    if (!emailValidation.valid) {
      setStatus({ type: "error", message: emailValidation.message });
      return;
    }

    const messageValidation = validateMessage(form.message);
    if (!messageValidation.valid) {
      setStatus({ type: "error", message: messageValidation.message });
      return;
    }

    setStatus({ type: "sending", message: "Envoi en cours..." });
    
    try {
      const cleanForm = {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim()
      };
      
      await sendEmail(
        { name: cleanForm.name, email: cleanForm.email },
        cleanForm.message,
        `Nouveau message de ${cleanForm.name}`,
        recaptchaToken
      );
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setStatus({ 
        type: "success", 
        message: "Message envoyé avec succès ! Nous vous répondrons dès que possible." 
      });
      
      // Réinitialiser le formulaire
      setForm({ name: "", email: "", message: "" });
      setRecaptchaToken(null);
      
      // Réinitialiser le reCAPTCHA
      if (window.grecaptcha) {
        window.grecaptcha.reset();
      }
    } catch (err) {
      console.error('Erreur lors de l\'envoi du message:', err);
      setStatus({ 
        type: "error", 
        message: "Une erreur est survenue lors de l'envoi du message. Veuillez réessayer plus tard." 
      });
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200"
    >
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 shadow-lg rounded-2xl p-8 w-full"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Prêt à innover ?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
            Discutons de votre projet. Réponse garantie sous 24h.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Votre nom
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition duration-200"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Votre email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition duration-200"
                  placeholder="dta@gmail.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Comment pouvons-nous vous aider ?
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3.5 top-4 w-5 h-5 text-slate-400" />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full pl-12 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none transition duration-200"
                  placeholder="Décrivez brièvement votre projet, vos objectifs et vos attentes..."
                />
              </div>
            </div>

            {/* Ajout du reCAPTCHA ici */}
            <div className="py-2">
              <ReCAPTCHA
                sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                onChange={(token) => {
                  setRecaptchaToken(token);
                  if (status === "recaptcha") {
                    setStatus(null);
                  }
                }}
                theme="dark"
              />
              {status === "recaptcha" && (
                <p className="mt-2 text-sm text-red-500">Veuillez valider que vous n'êtes pas un robot</p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className={`w-full px-6 py-4 rounded-lg text-white font-semibold text-lg shadow-lg flex items-center justify-center gap-3 transition-all duration-300 ${
                status === "sending"
                  ? "bg-indigo-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 hover:scale-105"
              }`}
            >
              {status === "sending" && <Loader2 className="animate-spin w-6 h-6" />}
              {status === "sending" ? "Envoi en cours..." : "Lancer mon projet"}
            </button>

            <AnimatePresence mode="wait">
              {status && (
                <div className="pt-2 text-center text-sm font-medium">
                  {status && (
                   <motion.div 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     className={`p-3 rounded-lg text-sm ${
                       status.type === "success" 
                         ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' 
                         : status.type === "error"
                         ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                         : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                     }`}
                   >
                     <div className="flex items-start gap-2">
                       {status.type === "success" ? (
                         <CheckCircle className="flex-shrink-0 w-5 h-5 mt-0.5" />
                       ) : status.type === "error" ? (
                         <XCircle className="flex-shrink-0 w-5 h-5 mt-0.5" />
                       ) : (
                         <Loader2 className="flex-shrink-0 w-5 h-5 mt-0.5 animate-spin" />
                       )}
                       <span>{status.message}</span>
                     </div>
                   </motion.div>
                 )}
                </div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>

        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-4xl font-bold text-slate-900 dark:text-white">
            Contactez-nous directement
          </h3>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg">
            Pour toute demande urgente ou pour simplement discuter, n'hésitez pas à utiliser les informations ci-dessous.
          </p>
          <div className="space-y-6">
            {[ 
              { 
                icon: Mail, 
                title: "Email", 
                content: import.meta.env.VITE_MAIL_TO, 
                href: `mailto:${import.meta.env.VITE_MAIL_TO}` 
              },
              { 
                icon: Phone, 
                title: "Téléphone & WhatsApp", 
                content: PHONE_NUMBER, 
                href: `tel:${PHONE_NUMBER.replace(/\s/g, '')}` 
              },
              { 
                icon: Building, 
                title: "Adresse", 
                content: import.meta.env.VITE_ADRESS, 
                href: "#" 
              },
            ].map((item, index) => (
              <a 
                key={index} 
                href={item.href} 
                className="block bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-center gap-5">
                  <div className="bg-indigo-100 dark:bg-slate-700 p-3 rounded-full group-hover:bg-indigo-500 transition-colors duration-300">
                    <item.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-300 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg text-slate-900 dark:text-white">{item.title}</p>
                    <p className="text-slate-600 dark:text-slate-400">{item.content}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}