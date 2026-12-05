'use client';

import React, { useState } from 'react';

interface ContactModalProps {
  professor: {
    id: string | number;
    name?: string;
    full_name?: string;
  };
  isOpen?: boolean;
  onClose: () => void;
}

export default function ContactModal({
  professor,
  isOpen = true,
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const professorLabel = professor.name || professor.full_name || 'ce professeur';

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/leads/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          professor_id: professor.id,
          student_name: name,
          student_phone: phone,
          student_email: email,
          subject,
          message,
        }),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Erreur lors de l'envoi");

      alert('Votre demande a bien été envoyée au professeur !');
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
      onClose();
    } catch (err: any) {
      alert(`Erreur : ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            Contacter {professorLabel}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmitLead} className="space-y-3">
          <div>
            <label className="block text-sm font-medium">Nom complet</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2 text-sm"
              placeholder="Votre nom"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Téléphone</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2 text-sm"
              placeholder="06..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2 text-sm"
              placeholder="exemple@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Matière / Niveau</label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2 text-sm"
              placeholder="Ex. Maths - Bac / 2BAC"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2 text-sm"
              placeholder="Précisez vos disponibilités ou besoins..."
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded border px-4 py-2 text-sm"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            >
              {submitting ? 'Envoi...' : 'Envoyer la demande'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}