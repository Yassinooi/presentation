import { AlertTriangle, CheckCircle2, Scale } from 'lucide-react';
import { SlideShell } from '../SlideShell';

const ADVANTAGES = [
  {
    title: 'Prédiction multi-classes native',
    desc: 'Modélise directement K ≥ 3 catégories sans multiplier des classifications binaires incohérentes.',
  },
  {
    title: 'Estimation de probabilités calibrées',
    desc: 'Fournit pour chaque individu une distribution complète de probabilités totalisant 100 %.',
  },
  {
    title: 'Analyse multivariée simultanée',
    desc: 'Intègre conjointement des variables explicatives quantitatives et qualitatives.',
  },
  {
    title: 'Modèle paramétrique interprétable',
    desc: 'Les Odds Ratios permettent de quantifier et d’expliquer clairement l’effet de chaque facteur.',
  },
];

const LIMITATIONS = [
  {
    title: 'Hypothèse IIA restrictive',
    desc: 'Suppose que l’ajout ou le retrait d’une alternative n’altère pas le ratio des chances entre les autres.',
  },
  {
    title: 'Sensibilité à la multicolinéarité',
    desc: 'De fortes corrélations entre prédicteurs déstabilisent les coefficients estimés.',
  },
  {
    title: 'Exigence en volume et qualité de données',
    desc: 'Nécessite un échantillon suffisant dans chacune des modalités de la variable cible.',
  },
  {
    title: 'Lecture directe des β peu intuitive',
    desc: 'Les coefficients log-odds doivent être transformés en Odds Ratios ou probabilités pour être communiqués.',
  },
];

export function Slide08Conclusion() {
  return (
    <SlideShell
      slideNumber={8}
      sectionTag="Synthèse"
      title="Avantages, Limites et Conclusion"
      subtitle="Bilan méthodologique et portée en analyse statistique multivariée"
    >
      <div className="flex h-full flex-col justify-between gap-5">
        {/* Balanced Advantages vs Limitations comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1">
          {/* Advantages column */}
          <div className="rounded-xl bg-white border border-teal-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-teal-600" aria-hidden="true" />
                  <h3 className="text-base font-bold text-navy-900">Avantages majeurs</h3>
                </div>
                <span className="font-mono text-xs font-semibold text-teal-700">Points forts</span>
              </div>

              <ul className="space-y-3">
                {ADVANTAGES.map((item, idx) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-teal-700 mt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-navy-900">{item.title}</div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Limitations column */}
          <div className="rounded-xl bg-white border border-amber-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle className="h-5 w-5 text-amber-600" aria-hidden="true" />
                  <h3 className="text-base font-bold text-navy-900">Limites et vigilance</h3>
                </div>
                <span className="font-mono text-xs font-semibold text-amber-700">Contraintes</span>
              </div>

              <ul className="space-y-3">
                {LIMITATIONS.map((item, idx) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-amber-700 mt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-navy-900">{item.title}</div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Final Key Takeaway / Conclusion Banner */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 text-navy-900 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4 max-w-4xl">
            <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal-50 border border-teal-200 text-teal-700">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                Conclusion · Message clé
              </div>
              <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-700">
                La régression logistique multinomiale constitue un pilier incontournable de
                l&apos;analyse multivariée : elle allie{' '}
                <strong className="text-navy-900 font-semibold">rigueur probabiliste</strong> et{' '}
                <strong className="text-teal-700 font-semibold">interprétabilité</strong> pour
                expliquer et anticiper les décisions complexes à choix multiples.
              </p>
            </div>
          </div>

          <div className="shrink-0 text-right border-t sm:border-t-0 sm:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-6">
            <div className="text-xs text-slate-500">Fin de la partie théorique</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-teal-700">
              8 / 8 Diapositives
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
