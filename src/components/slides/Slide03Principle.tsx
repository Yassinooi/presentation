import { useState } from 'react';
import { ArrowRight, Bus, Car, CarTaxiFront, CheckCircle2 } from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { evaluateTransportChoice } from '../../utils/presentationMath';

export function Slide03Principle() {
  const [distanceKm, setDistanceKm] = useState(10);
  const [budgetIndex, setBudgetIndex] = useState(5);

  const { categories, predicted } = evaluateTransportChoice({
    distanceKm,
    budgetIndex,
  });

  const getIcon = (id: 'bus' | 'taxi' | 'voiture') => {
    if (id === 'bus') return Bus;
    if (id === 'taxi') return CarTaxiFront;
    return Car;
  };

  return (
    <SlideShell
      slideNumber={3}
      sectionTag="Mécanisme"
      title="Principe et Fonctionnement"
      subtitle="Chaîne de décision probabiliste illustrée sur le choix de transport"
    >
      <div className="flex h-full flex-col justify-between gap-5">
        {/* 4-Step Pipeline Flow Diagram */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: 'Étape 1',
              title: 'Variables explicatives',
              desc: 'Observation des caractéristiques individuelles X₁, X₂, …, Xₚ (ex. distance, budget).',
            },
            {
              step: 'Étape 2',
              title: 'Calcul des scores',
              desc: 'Le modèle calcule un score linéaire ηⱼ pour chaque catégorie face à la référence.',
            },
            {
              step: 'Étape 3',
              title: 'Probabilités',
              desc: 'Les scores sont normalisés entre 0 % et 100 % avec une somme totale égale à 100 %.',
            },
            {
              step: 'Étape 4',
              title: 'Catégorie prédite',
              desc: 'Sélection de la classe obtenant la probabilité prédite maximale (arg max).',
            },
          ].map((item, idx) => (
            <div
              key={item.step}
              className={`relative rounded-xl border p-4 flex flex-col justify-between ${
                idx === 3
                  ? 'bg-teal-50/70 border-teal-300 text-navy-900'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div>
                <div
                  className={`text-xs font-mono font-semibold ${
                    idx === 3 ? 'text-teal-800' : 'text-teal-700'
                  }`}
                >
                  {item.step}
                </div>
                <h3 className="mt-1 text-sm font-bold text-navy-900">{item.title}</h3>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    idx === 3 ? 'text-slate-700' : 'text-slate-600'
                  }`}
                >
                  {item.desc}
                </p>
              </div>
              {idx < 3 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-navy-900">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Interactive Conceptual Flow Example: Bus / Taxi / Voiture */}
        <div className="flex-1 rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-navy-900">
                Exemple conceptuel : Variables → Modèle → Probabilités → Choix prédit
              </h3>
              <p className="text-xs text-slate-500">
                Ajustez les variables d&apos;entrée pour illustrer le basculement de probabilité lors
                de la présentation
              </p>
            </div>
            <span className="text-xs font-mono text-teal-700 font-semibold">
              Mode prédit : {predicted.label}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-4">
            {/* Stage 1: Inputs */}
            <div className="lg:col-span-4 rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                1. Variables d&apos;entrée (X)
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <label htmlFor="slider-distance" className="font-medium text-navy-900">
                    Distance du trajet (X₁)
                  </label>
                  <span className="font-mono font-semibold text-teal-700 tabular-nums">
                    {distanceKm} km
                  </span>
                </div>
                <input
                  id="slider-distance"
                  type="range"
                  min={2}
                  max={25}
                  step={1}
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(Number(e.target.value))}
                  className="w-full accent-teal-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <label htmlFor="slider-budget" className="font-medium text-navy-900">
                    Indice de budget (X₂)
                  </label>
                  <span className="font-mono font-semibold text-teal-700 tabular-nums">
                    {budgetIndex} / 10
                  </span>
                </div>
                <input
                  id="slider-budget"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={budgetIndex}
                  onChange={(e) => setBudgetIndex(Number(e.target.value))}
                  className="w-full accent-teal-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Stage 2 & 3: Scores -> Probabilities */}
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-semibold tracking-wide text-slate-500">
                2. Scores ηⱼ &amp; 3. Probabilités prédites
              </div>

              {categories.map((cat) => {
                const Icon = getIcon(cat.id);
                const pct = Math.round(cat.probability * 100);
                const isWinner = cat.id === predicted.id;
                return (
                  <div
                    key={cat.id}
                    className={`rounded-lg border p-3 transition-colors ${
                      isWinner
                        ? 'border-teal-500 bg-teal-50/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <div className="flex items-center gap-2 font-semibold text-navy-900">
                        <Icon className="h-4 w-4 text-teal-700" aria-hidden="true" />
                        <span>{cat.label}</span>
                      </div>
                      <div className="flex items-center gap-3 font-mono tabular-nums">
                        <span className="text-slate-500">
                          score = {cat.score > 0 ? `+${cat.score.toFixed(2)}` : cat.score.toFixed(2)}
                        </span>
                        <span
                          className={`font-bold ${
                            isWinner ? 'text-teal-800' : 'text-navy-900'
                          }`}
                        >
                          {pct} %
                        </span>
                      </div>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${
                          isWinner ? 'bg-teal-600' : 'bg-navy-800/60'
                        }`}
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stage 4: Predicted Category */}
            <div className="lg:col-span-3 rounded-xl bg-teal-50/70 border border-teal-300 text-navy-900 p-5 flex flex-col items-center justify-center text-center h-full">
              <div className="text-xs uppercase tracking-wider text-teal-800 font-semibold">
                4. Décision finale
              </div>
              <div className="mt-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-teal-200 text-teal-700">
                {(() => {
                  const WinnerIcon = getIcon(predicted.id);
                  return <WinnerIcon className="h-6 w-6" aria-hidden="true" />;
                })()}
              </div>
              <div className="mt-3 text-xl font-bold text-navy-900">{predicted.label}</div>
              <div className="mt-1 font-mono text-sm font-semibold text-teal-700 tabular-nums">
                {Math.round(predicted.probability * 100)} % de probabilité
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-600">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                <span>Probabilité maximale</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
