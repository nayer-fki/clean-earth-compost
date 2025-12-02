"use client";

import { useState } from "react";

export default function SuiviPage() {
  const [kg, setKg] = useState("");

  const parsed = parseFloat(kg);
  const kgWeek = isNaN(parsed) || parsed < 0 ? 0 : parsed;

  const co2Week = kgWeek * 1.8; // estimation simple
  const co2Month = co2Week * 4; // approx 4 semaines
  const co2Year = co2Week * 52; // 52 semaines

  // conversion très approximative : 1 arbre absorbe ~10 kg CO2/an
  const treesEquivalent = co2Year > 0 ? co2Year / 10 : 0;

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <section className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold text-green-900">
          Suivi de votre impact avec Clean Earth 🌍
        </h1>
        <p className="text-sm text-gray-600 max-w-xl">
          Estimez la quantité de CO₂ que vous évitez en compostant régulièrement vos
          déchets organiques avec les produits Clean Earth.
        </p>
      </section>

      {/* FORMULAIRE + IMPACT PRINCIPAL */}
      <section className="bg-white rounded-2xl shadow-sm border border-green-100 p-5 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <label className="text-sm font-medium text-gray-700">
            Kg de déchets compostés par semaine :
          </label>
          <input
            type="number"
            min={0}
            value={kg}
            onChange={(e) => setKg(e.target.value)}
            className="w-40 px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Ex: 5"
          />
        </div>

        <div className="mt-2 text-sm bg-green-50 border border-green-200 rounded-xl px-4 py-4 text-green-900 space-y-1">
          <p>
            En compostant <span className="font-semibold">{kgWeek} kg</span> de
            déchets organiques par semaine, vous évitez environ :
          </p>
          <p className="text-lg font-bold">
            {co2Week.toFixed(1)} kg de CO₂ <span className="text-sm font-normal">/ semaine</span>
          </p>
          <p className="text-xs text-green-800">
            (Estimation indicative basée sur un facteur moyen de 1,8 kg de CO₂ évité par kg de déchet composté.)
          </p>
        </div>
      </section>

      {/* STATS DÉTAILLÉES */}
      <section className="grid md:grid-cols-3 gap-5 text-sm">
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 space-y-2">
          <h2 className="font-semibold text-green-800 text-sm">
            Impact mensuel
          </h2>
          <p className="text-2xl font-bold text-green-900">
            {co2Month.toFixed(1)} <span className="text-sm font-normal">kg CO₂</span>
          </p>
          <p className="text-xs text-gray-600">
            Soit environ un mois de compostage régulier avec les sacs Clean Earth.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 space-y-2">
          <h2 className="font-semibold text-green-800 text-sm">
            Impact annuel
          </h2>
          <p className="text-2xl font-bold text-green-900">
            {co2Year.toFixed(1)} <span className="text-sm font-normal">kg CO₂</span>
          </p>
          <p className="text-xs text-gray-600">
            Sur une année, vos habitudes de compostage ont un véritable impact sur le climat.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 space-y-2">
          <h2 className="font-semibold text-green-800 text-sm">
            Équivalent arbres
          </h2>
          <p className="text-2xl font-bold text-green-900">
            {treesEquivalent.toFixed(1)}{" "}
            <span className="text-sm font-normal">arbres / an</span>
          </p>
          <p className="text-xs text-gray-600">
            Comparaison indicative : environ 10 kg de CO₂ absorbés par arbre et par an.
          </p>
        </div>
      </section>

      {/* BANDEAU MOTIVATIONNEL */}
      <section className="rounded-2xl bg-green-900 text-green-50 px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
        <p className="max-w-xl">
          Chaque kilo de déchets composté avec Clean Earth, c&apos;est moins de CO₂ émis
          et un sol plus riche. Continuez vos efforts, et n&apos;hésitez pas à
          partager ces chiffres dans votre rapport ou présentation.
        </p>
        <a
          href="/#products"
          className="px-5 py-2 rounded-lg bg-white text-green-900 font-semibold text-xs hover:bg-green-100 transition"
        >
          Découvrir les sacs de compost
        </a>
      </section>
    </div>
  );
}
