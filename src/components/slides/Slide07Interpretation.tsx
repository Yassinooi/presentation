import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { SlideShell } from '../SlideShell';

const ADVANTAGES = [
  {
    title: 'Prédiction multi-classes native',
    desc: 'Modélise directement K ≥ 3 catégories sans multiplier des régressions binaires séparées.',
  },
  {
    title: 'Estimation de probabilités calibrées',
    desc: 'Fournit pour chaque observation une probabilité claire par catégorie dont la somme vaut 100 %.',
  },
  {
    title: 'Analyse multivariée simultanée',
    desc: 'Intègre conjointement des variables explicatives quantitatives et qualitatives.',
  },
  {
    title: 'Modèle paramétrique interprétable',
    desc: 'Permet de comprendre l’impact et le sens de chaque variable sur la décision finale.',
  },
];

const LIMITATIONS = [
  {
    title: 'Hypothèse IIA restrictive',
    desc: 'Suppose que l’ajout d’une nouvelle option ne modifie pas le ratio des chances entre les choix existants.',
  },
  {
    title: 'Sensibilité à la multicolinéarité',
    desc: 'Des variables explicatives fortement corrélées rendent l’estimation des poids instable.',
  },
  {
    title: 'Exigence en volume et qualité de données',
    desc: 'Nécessite un nombre suffisant d’observations dans chacune des catégories étudiées.',
  },
  {
    title: 'Lecture directe des coefficients moins intuitive',
    desc: 'Les scores logarithmiques demandent une transformation en probabilités ou en cotes pour être expliqués.',
  },
];

export function Slide07Interpretation() {
  return (
    <SlideShell
      slideNumber={7}
      sectionTag="Évaluation"
      title="Avantages et Limites"
      subtitle="Forces et contraintes de la régression logistique multinomiale"
    >
      <div className="grid h-full grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Advantages column */}
        <div className="rounded-xl bg-white border border-teal-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-teal-600" aria-hidden="true" />
                <h3 className="text-lg font-bold text-navy-900">Avantages majeurs</h3>
              </div>
              <span className="font-mono text-xs font-semibold text-teal-700">Points forts</span>
            </div>

            <ul className="space-y-4">
              {ADVANTAGES.map((item, idx) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-lg bg-teal-50/40 border border-teal-100 p-3.5"
                >
                  <span className="font-mono text-xs font-bold text-teal-700 mt-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-navy-900">{item.title}</div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Limitations column */}
        <div className="rounded-xl bg-white border border-amber-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="h-5 w-5 text-amber-600" aria-hidden="true" />
                <h3 className="text-lg font-bold text-navy-900">Limites et vigilance</h3>
              </div>
              <span className="font-mono text-xs font-semibold text-amber-700">Contraintes</span>
            </div>

            <ul className="space-y-4">
              {LIMITATIONS.map((item, idx) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-lg bg-amber-50/40 border border-amber-100 p-3.5"
                >
                  <span className="font-mono text-xs font-bold text-amber-700 mt-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-navy-900">{item.title}</div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
