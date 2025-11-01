// components/SignupForm.jsx

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Phone, Layers, Loader2, CheckCircle, XCircle } from "lucide-react";
import { api } from "../api/api"; // L'API pour l'envoi des données

const PROGRAMMES = [
  "Masterclass en Machine Learning",
  "Développement Full-Stack avec React & Node.js",
  "Analyse de Données et Visualisation avec Python",
  "Cybersécurité Avancée",
  "Autre (Précisez dans le message)",
];

export default function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", programme: "" });
  const [status, setStatus] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.programme) {
      setStatus("missing");
      return;
    }
    if (!validateEmail(form.email)) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    try {
      // Simuler l'appel API
      // await api.postSignup(form);
      await new Promise(resolve => setTimeout(resolve, 2000)); 
      
      setStatus("success");
      setForm({ name: "", email: "", phone: "", programme: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl space-y-6 border dark:border-slate-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Champ Nom */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nom complet</label>
        <div className="relative">
          <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nom & Prénom"
            className="w-full pl-10 pr-3 py-2 bg-gray-100 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
      </div>

      {/* Champ Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
        <div className="relative">
          <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="exemple@email.com"
            className="w-full pl-10 pr-3 py-2 bg-gray-100 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
      </div>

      {/* Champ Téléphone */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Téléphone</label>
        <div className="relative">
          <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+229 6X XX XX XX"
            className="w-full pl-10 pr-3 py-2 bg-gray-100 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
      </div>

      {/* Champ Programme */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Programme</label>
        <div className="relative">
          <Layers size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <select
            name="programme"
            value={form.programme}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-2 bg-gray-100 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
            required
          >
            <option value="">-- Sélectionnez un programme --</option>
            {PROGRAMMES.map((p, i) => (
              <option key={i} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bouton de soumission */}
      <button
        type="submit"
        disabled={status === "sending"}
        className={`w-full px-6 py-3 rounded-xl text-white font-medium shadow-lg flex items-center justify-center gap-2 transition-colors ${
          status === "sending" ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
        }`}
      >
        {status === "sending" && <Loader2 className="animate-spin w-5 h-5" />}
        {status === "sending" ? "Envoi en cours..." : "S'inscrire"}
      </button>

      {/* Affichage des statuts */}
      <AnimatePresence mode="wait">
        {status === "success" && (
          <motion.p
            className="text-green-600 flex items-center gap-2 text-sm mt-2 font-medium"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <CheckCircle size={16} /> Inscription réussie — merci !
          </motion.p>
        )}
        {status === "error" && (
          <motion.p
            className="text-red-600 flex items-center gap-2 text-sm mt-2 font-medium"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <XCircle size={16} /> Une erreur est survenue, veuillez réessayer.
          </motion.p>
        )}
        {status === "missing" && (
          <p className="text-orange-600 text-sm">Veuillez remplir tous les champs.</p>
        )}
        {status === "invalid" && (
          <p className="text-orange-600 text-sm">Veuillez entrer une adresse e-mail valide.</p>
        )}
      </AnimatePresence>
    </motion.form>
  );
}