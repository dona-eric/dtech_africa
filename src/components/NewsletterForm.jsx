// components/NewsletterForm.jsx
// Formulaire d'inscription à la newsletter : envoie la demande par email (EmailJS)
// à l'équipe DTech-Africa, qui ajoute ensuite l'adresse à sa liste de diffusion.

import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { sendEmail } from '../lib/mail-service.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// onColor : à activer quand le formulaire est posé sur un aplat de couleur (messages en blanc)
export default function NewsletterForm({ className = '', inputClassName = '', buttonClassName = '', messageClassName = '', onColor = false }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error' | 'invalid'

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setStatus('invalid');
      return;
    }

    setStatus('sending');
    try {
      await sendEmail(
        { name: trimmed, email: trimmed },
        `Nouvelle demande d'inscription à la newsletter : ${trimmed}`,
        'Inscription newsletter'
      );
      setEmail('');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const messages = {
    success: { text: 'Merci ! Votre inscription est bien enregistrée.', tone: 'text-emerald-500' },
    error: { text: "L'inscription a échoué. Réessayez plus tard.", tone: 'text-red-500' },
    invalid: { text: 'Veuillez entrer une adresse email valide.', tone: 'text-red-500' },
  };
  const msg = messages[status];

  return (
    <div>
      <form onSubmit={handleSubmit} className={className} noValidate>
        <label htmlFor="newsletter-email" className="sr-only">Adresse email</label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status && status !== 'sending') setStatus(null);
          }}
          placeholder="Votre adresse email"
          className={inputClassName}
          required
        />
        <button type="submit" disabled={status === 'sending'} className={`${buttonClassName} disabled:opacity-70 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2`}>
          {status === 'sending' && <Loader2 size={16} className="animate-spin" />}
          {status === 'sending' ? 'Envoi...' : "S'inscrire"}
        </button>
      </form>
      {msg && (
        <p role="status" className={`mt-3 text-sm ${onColor ? 'text-white font-semibold' : msg.tone} ${messageClassName}`}>
          {msg.text}
        </p>
      )}
    </div>
  );
}
