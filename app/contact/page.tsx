"use client";

import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    // ici normalement on enverrait les données vers un backend / API
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <section className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold text-green-900">
          Contacter Clean Earth ✉️
        </h1>
        <p className="text-sm text-gray-600 max-w-xl">
          Utilisez ce formulaire pour vos questions sur nos composts, vos idées
          d&apos;amélioration ou vos retours pour le projet. Cette page sert de
          démonstration pour l&apos;application Clean Earth.
        </p>
      </section>

      <div className="grid md:grid-cols-[1.1fr,0.9fr] gap-6">
        {/* FORMULAIRE */}
        <section className="bg-white rounded-2xl shadow-sm border border-green-100 p-5 space-y-4">
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Nom complet
              </label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Ex : Nayer Fki"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Adresse e-mail
              </label>
              <input
                type="email"
                required
                className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="vous@example.com"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Sujet
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Ex : Question sur le compost pour potager"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Message
              </label>
              <textarea
                rows={4}
                required
                className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Expliquez votre demande ou idée..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition self-start"
            >
              Envoyer (démo)
            </button>
          </form>

          {sent && (
            <div className="mt-3 text-xs rounded-lg bg-green-50 border border-green-200 px-3 py-2 text-green-800">
              ✅ Merci pour votre message ! Dans une vraie application, Clean Earth
              recevrait maintenant votre demande. (Mode démonstration)
            </div>
          )}
        </section>

        {/* INFO CONTACT / MARQUE */}
        <section className="space-y-4">
          <div className="bg-green-900 text-green-50 rounded-2xl p-5 space-y-2">
            <h2 className="text-sm font-semibold">Clean Earth – Support</h2>
            <p className="text-xs text-green-100">
              Nous imaginons Clean Earth comme une marque engagée pour un
              compostage simple, accessible et durable. Cette section peut être
              utilisée dans votre rapport pour décrire le rôle du service client.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-4 text-xs space-y-3">
            <div>
              <h3 className="font-semibold text-green-800 text-sm">
                Coordonnées (fictives)
              </h3>
              <p className="text-gray-600">
                Email : support@clean-earth.tn
                <br />
                Téléphone : +216 71 000 000
                <br />
                Adresse : Boulazhar korba/Nabeul, Tunisie
              </p>
            </div>

            <div className="border-t border-green-100 pt-3">
              <h3 className="font-semibold text-green-800 text-sm">
                Horaires d&apos;assistance
              </h3>
              <p className="text-gray-600">
                Lundi – Vendredi : 9h00 – 18h00
                <br />
                Samedi : 9h00 – 13h00
              </p>
            </div>

            <div className="border-t border-green-100 pt-3">
              <h3 className="font-semibold text-green-800 text-sm">
                Réseaux & communication
              </h3>
              <p className="text-gray-600">
                Clean Earth peut être présent sur les réseaux sociaux pour
                sensibiliser au compostage : Instagram, Facebook, LinkedIn, etc.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
