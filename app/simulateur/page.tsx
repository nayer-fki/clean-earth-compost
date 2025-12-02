"use client";

import { useState } from "react";

const compostables = [
  "Épluchures de fruits",
  "Épluchures de légumes",
  "Marc de café",
  "Filtres à café en papier",
  "Carton brun non imprimé",
  "Coquilles d'œufs écrasées",
];

const nonCompostables = [
  "Plastique",
  "Verre",
  "Métal",
  "Piles",
  "Médicaments",
  "Huiles de friture",
];

type ResultType = "oui" | "non" | "inconnu" | null;

export default function SimulateurPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<ResultType>(null);

  const handleCheck = () => {
    const term = input.toLowerCase().trim();

    if (!term) {
      setResult(null);
      return;
    }

    if (compostables.some((item) => item.toLowerCase().includes(term))) {
      setResult("oui");
    } else if (
      nonCompostables.some((item) => item.toLowerCase().includes(term))
    ) {
      setResult("non");
    } else {
      setResult("inconnu");
    }
  };

  const handleQuickFill = (value: string) => {
    setInput(value);
    setResult(null);
  };

  const reset = () => {
    setInput("");
    setResult(null);
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <section className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold text-green-900">
          Simulateur de compostage Clean Earth ♻️
        </h1>
        <p className="text-sm text-gray-600 max-w-xl">
          Indiquez un type de déchet (ex: &quot;épluchures de pomme&quot;,
          &quot;plastique&quot;). Clean Earth vous aide à savoir s&apos;il est
          compostable et comment le gérer.
        </p>
      </section>

      {/* FORMULAIRE */}
      <section className="bg-white rounded-2xl shadow-sm border border-green-100 p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            placeholder="Ex: Épluchures de carottes, sachet plastique..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <div className="flex gap-2">
            <button
              onClick={handleCheck}
              className="px-5 py-2 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition"
            >
              Vérifier
            </button>
            <button
              onClick={reset}
              className="px-4 py-2 rounded-lg border border-gray-300 text-xs text-gray-600 hover:bg-gray-50 transition"
            >
              Réinitialiser
            </button>
          </div>
        </div>

        {/* Suggestions rapides */}
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="text-gray-500 mr-2">Exemples rapides :</span>
          {[
            "Épluchures de fruits",
            "Marc de café",
            "Carton brun",
            "Plastique",
            "Piles",
          ].map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => handleQuickFill(suggestion)}
              className="px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-800 hover:bg-green-100 transition"
            >
              {suggestion}
            </button>
          ))}
        </div>

        {/* RESULTAT */}
        {result && (
          <div className="mt-4">
            {result === "oui" && (
              <div className="text-sm rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-green-800 space-y-1">
                <p className="font-semibold">
                  ✅ Ce déchet est compostable dans la plupart des cas.
                </p>
                <p>
                  Jetez-le dans votre bac à compost Clean Earth ou dans un
                  composteur domestique. Évitez les sacs plastiques non
                  biodégradables.
                </p>
              </div>
            )}

            {result === "non" && (
              <div className="text-sm rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-red-800 space-y-1">
                <p className="font-semibold">
                  ⚠️ Ce déchet n&apos;est pas compostable.
                </p>
                <p>
                  Déposez-le dans la poubelle adaptée (recyclage, déchetterie…)
                  et évitez de le mélanger à votre compost Clean Earth.
                </p>
              </div>
            )}

            {result === "inconnu" && (
              <div className="text-sm rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-amber-800 space-y-1">
                <p className="font-semibold">
                  ℹ️ Déchet non reconnu dans notre liste.
                </p>
                <p>
                  Vérifiez le type de matière (organique, plastique, métal,
                  chimique...). En cas de doute, mieux vaut ne pas le mettre
                  dans le compost.
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* LISTES D'EXEMPLES */}
      <section className="grid md:grid-cols-2 gap-6 text-sm">
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
          <h2 className="font-semibold text-green-700 mb-2">
            Exemples de déchets compostables
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            {compostables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-red-100 p-5">
          <h2 className="font-semibold text-red-700 mb-2">
            Exemples de déchets non compostables
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            {nonCompostables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
