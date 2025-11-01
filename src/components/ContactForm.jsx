// components/ContactForm.jsx

import React, { useState } from "react";
import {
  Loader2,
  CheckCircle,
  XCircle,
  Mail,
  User,
  MessageSquare,
  Briefcase
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../api/api";

export default function ContactForm() {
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
      className="py-16 md:py-24 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white"
    >
      <div className="container mx-auto px-6 max-w-2xl">
        
        {/* En-tête de la section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            Discutons de vos besoins et de la manière dont nous pouvons vous aider à innover.
          </p>
        </div>

        {/* Formulaire */}
        <motion.div
          className="bg-white dark:bg-slate-800 border dark:border-slate-700 shadow-xl rounded-2xl p-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Nom */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Nom complet
              </label>
              <div className="relative mt-1">
                <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-2 bg-gray-100 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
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
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-2 bg-gray-100 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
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
                <Briefcase className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full pl-10 pr-3 py-2 bg-gray-100 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  placeholder="Décrivez votre besoin et vos attentes..."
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
              {status === "sending" && <Loader2 className="animate-spin w-5 h-5" />}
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
                  <CheckCircle className="w-4 h-4" /> Demande envoyée avec succès !
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  className="text-red-600 flex items-center gap-2 text-sm mt-2 font-medium"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <XCircle className="w-4 h-4" /> Une erreur est survenue. Réessayez plus tard.
                </motion.p>
              )}
              {status === "invalid" && (
                <p className="text-orange-600 text-sm">Veuillez entrer une adresse e-mail valide.</p>
              )}
              {status === "missing" && (
                <p className="text-orange-600 text-sm">Tous les champs sont requis.</p>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
}