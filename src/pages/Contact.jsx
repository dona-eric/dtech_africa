// pages/Contact.jsx

import React, { useState } from "react";
import {
  Loader2,
  CheckCircle,
  XCircle,
  Mail,
  User,
  MessageSquare,
  Phone,
  MapPin,
  Building,
  Briefcase
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../api/api"; // Assurez-vous que l'API est configurée pour le back-end

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("missing");
      return;
    }
    if (!validateEmail(form.email)) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      // await api.postContact(form); // Assurez-vous d'avoir une API fonctionnelle
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simuler un envoi
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white"
    >
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Formulaire */}
        <motion.div
          className="bg-white dark:bg-slate-800 border dark:border-slate-700 shadow-xl rounded-2xl p-10 w-full"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Commencez un projet avec nous
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Racontez-nous votre projet ou votre besoin. Nous reviendrons vers vous dans les 24h.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nom */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Nom complet
              </label>
              <div className="relative mt-1">
                <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Votre nom"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email professionnel
              </label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="exemple@entreprise.com"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Votre projet
              </label>
              <div className="relative mt-1">
                <Briefcase className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  placeholder="Décrivez votre besoin, le défi à relever et vos attentes..."
                />
              </div>
            </div>

            {/* Bouton */}
            <button
              type="submit"
              disabled={status === "sending"}
              className={`w-full px-6 py-3 rounded-lg text-white font-medium shadow-lg flex items-center justify-center gap-2 transition ${
                status === "sending"
                  ? "bg-indigo-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {status === "sending" && (
                <Loader2 className="animate-spin w-5 h-5" />
              )}
              {status === "sending" ? "Envoi..." : "Envoyer la demande"}
            </button>

            {/* Statuts */}
            <AnimatePresence mode="wait">
              {status === "success" && (
                <motion.p
                  className="text-green-600 flex items-center gap-2 text-sm mt-2 font-medium"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <CheckCircle className="w-4 h-4" /> Votre demande a été envoyée avec succès !
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  className="text-red-600 flex items-center gap-2 text-sm mt-2 font-medium"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <XCircle className="w-4 h-4" /> Une erreur est survenue. Veuillez réessayer.
                </motion.p>
              )}
              {status === "invalid" && (
                <p className="text-orange-600 text-sm">Veuillez entrer un email valide.</p>
              )}
              {status === "missing" && (
                <p className="text-orange-600 text-sm">Tous les champs sont requis.</p>
              )}
            </AnimatePresence>
          </form>
        </motion.div>

        {/* Coordonnées */}
        <motion.div
          className="space-y-8 text-gray-700 dark:text-gray-300"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Informations de contact
          </h3>
          <p className="text-lg leading-relaxed max-w-lg">
            Nous sommes à votre écoute pour discuter de vos défis et vous aider à bâtir des solutions.
          </p>
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Building className="w-6 h-6 text-indigo-500" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Adresse</p>
                <p>Atlantique, Abomey-Calavi, Bénin</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="w-6 h-6 text-indigo-500" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Téléphone & WhatsApp</p>
                <p>+229 01 41 73 02 40</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="w-6 h-6 text-indigo-500" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Email</p>
                <p>dtech.afrik@gmail.com</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}