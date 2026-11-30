import { Compass, GraduationCap, HeartPulse, Landmark, ShoppingBag } from 'lucide-react';
import { SlideShell } from '../SlideShell';

const APPLICATIONS = [
  {
    id: 'marketing',
    domain: 'Marketing',
    icon: ShoppingBag,
    summary: 'Prédire le choix d’une marque, d’une offre ou d’un canal d’achat parmi plusieurs concurrents.',
    target: 'Marque A · Marque B · Marque C',
    predictors: 'Prix, sensibilité promo, âge, fidélité',
    accent: 'text-teal-700 bg-teal-50 border-teal-200',
  },
  {
    id: 'transport',
    domain: 'Transport & Mobilité',
    icon: Compass,
    summary: 'Modéliser le choix modal des usagers pour dimensionner les réseaux urbains.',
    target: 'Bus · Taxi · Voiture · Marche',
    predictors: 'Temps de trajet, coût, distance, revenu',
    accent: 'text-navy-800 bg-slate-100 border-slate-200',
  },
  {
    id: 'education',
    domain: 'Éducation',
    icon: GraduationCap,
    summary: 'Anticiper l’orientation académique ou la filière d’études choisie par les étudiants.',
    target: 'Sciences · Économie · Lettres · Droit',
    predictors: 'Notes antérieures, profil scolaire, vœux',
    accent: 'text-teal-700 bg-teal-50 border-teal-200',
  },
  {
    id: 'finance',
    domain: 'Finance & Banque',
    icon: Landmark,
    summary: 'Expliquer le type de produit financier ou de portefeuille souscrit par un client.',
    target: 'Livret · Assurance-vie · Actions',
    predictors: 'Patrimoine, aversion au risque, horizon',
    accent: 'text-navy-800 bg-slate-100 border-slate-200',
  },
  {
    id: 'sante',
    domain: 'Santé & Recherche clinique',
    icon: HeartPulse,
    summary: 'Classer des patients entre plusieurs diagnostics ou parcours de soins dans des études épidémiologiques.',
    target: 'Sous-type 1 · Sous-type 2 · Témoin',
    predictors: 'Biomarqueurs, antécédents, âge',
    accent: 'text-teal-700 bg-teal-50 border-teal-200',
  },
];

export function Slide05UseCases() {
  return (
    <SlideShell
      slideNumber={5}
      sectionTag="Domaines"
      title="Cas d'Utilisation"
      subtitle="Cinq champs disciplinaires où les décisions comportent plus de deux issues"
    >
      <div className="flex h-full flex-col justify-between gap-5">
        {/* 5-part infographic grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
          {APPLICATIONS.map((app, index) => {
            const Icon = app.icon;
            return (
              <article
                key={app.id}
                className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col justify-between transition-colors hover:border-teal-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${app.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-navy-900">{app.domain}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{app.summary}</p>
                  </div>
                </div>

                <dl className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                  <div>
                    <dt className="text-slate-400">Modalités de Y</dt>
                    <dd className="font-medium text-navy-900 mt-0.5">{app.target}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Variables X typiques</dt>
                    <dd className="text-slate-600 mt-0.5">{app.predictors}</dd>
                  </div>
                </dl>
              </article>
            );
          })}

          {/* 6th synthesis slot: Common analytical pattern */}
          <div className="rounded-xl bg-teal-50/60 border border-teal-200 text-navy-900 p-5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                Point commun transversal
              </div>
              <h3 className="text-lg font-bold text-navy-900 leading-snug">
                Comprendre l&apos;arbitrage entre alternatives discrètes
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">
                Dans chacun de ces domaines, le chercheur ou l&apos;analyste cherche à quantifier
                comment les facteurs explicatifs déplacent les probabilités d&apos;une option vers
                une autre.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-teal-200/80 grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="text-slate-500">Sortie cible</div>
                <div className="font-mono font-semibold text-teal-800 mt-0.5">K ≥ 3 nominal</div>
              </div>
              <div>
                <div className="text-slate-500">Apport majeur</div>
                <div className="font-mono font-semibold text-navy-900 mt-0.5">Probabilités &amp; OR</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
