import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { SlideShell } from '../SlideShell';

const CONDITIONS = [
  {
    num: '01',
    title: 'Variable dépendante nominale (K ≥ 3)',
    why: 'Les catégories ne doivent pas posséder d’ordre hiérarchique naturel (sinon utiliser un modèle ordinal).',
  },
  {
    num: '02',
    title: 'Modalités mutuellement exclusives',
    why: 'Chaque observation appartient à une seule et unique catégorie (ex. un seul mode choisi par trajet).',
  },
  {
    num: '03',
    title: 'Indépendance des observations',
    why: 'Les individus ne doivent pas être corrélés (pas de mesures répétées non modélisées), garantissant des erreurs-types fiables.',
  },
  {
    num: '04',
    title: 'Absence de multicolinéarité sévère',
    why: 'Des prédicteurs trop corrélés rendent l’estimation des coefficients β instable et gonflent leur variance.',
  },
  {
    num: '05',
    title: 'Taille d’échantillon adéquate',
    why: 'Chaque modalité doit contenir suffisamment d’observations par variable explicative pour éviter la séparation complète.',
  },
  {
    num: '06',
    title: 'Indépendance des alternatives non pertinentes (IIA)',
    why: 'Le rapport des probabilités entre deux choix (ex. Bus / Voiture) reste invariant à l’ajout d’une troisième option.',
  },
];

export function Slide06Assumptions() {
  return (
    <SlideShell
      slideNumber={6}
      sectionTag="Validité statistique"
      title="Conditions et Hypothèses"
      subtitle="Six prérequis fondamentaux pour garantir la fiabilité des estimations"
    >
      <div className="grid h-full grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: 6-item checklist infographic */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {CONDITIONS.map((cond) => (
            <div
              key={cond.num}
              className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-teal-700">{cond.num}</span>
                  <CheckCircle2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-navy-900 leading-snug">{cond.title}</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{cond.why}</p>
            </div>
          ))}
        </div>

        {/* Right: Visual focus on IIA & Why assumptions matter */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="rounded-xl bg-white border border-slate-200 p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Focus : Hypothèse IIA</span>
              </div>
              <h3 className="mt-1 text-base font-bold text-navy-900">
                Independence of Irrelevant Alternatives
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                Le ratio des chances entre deux modalités{' '}
                <span className="font-mono text-navy-900 font-semibold">P(A) / P(B)</span> ne
                dépend pas de la présence ou des caractéristiques d&apos;une autre modalité{' '}
                <span className="font-mono text-navy-900 font-semibold">C</span>.
              </p>
            </div>

            {/* IIA Diagram SVG */}
            <div className="my-3 rounded-lg bg-slate-50 border border-slate-200 p-3.5">
              <svg
                viewBox="0 0 380 156"
                className="w-full h-40"
                role="img"
                aria-label="Schéma de l'hypothèse IIA : le ratio entre Voiture et Bus reste constant même après ajout du Taxi"
              >
                {/* Scenario 1 */}
                <text x="10" y="20" fontSize="11.5" fontWeight="700" fill="#0B192C">
                  Situation 1 (2 choix disponibles)
                </text>
                <rect x="10" y="30" width="88" height="26" rx="5" fill="#0B192C" />
                <text x="54" y="47" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
                  Voiture 50 %
                </text>
                <rect x="104" y="30" width="88" height="26" rx="5" fill="#0D9488" />
                <text x="148" y="47" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
                  Bus 50 %
                </text>
                <text x="208" y="47" fontSize="11.5" fill="#0F766E" fontFamily="monospace" fontWeight="700">
                  Ratio V / B = 1 : 1
                </text>

                {/* Divider */}
                <line x1="10" y1="76" x2="370" y2="76" stroke="#CBD5E1" strokeDasharray="4 4" />

                {/* Scenario 2 */}
                <text x="10" y="98" fontSize="11.5" fontWeight="700" fill="#0B192C">
                  Situation 2 (ajout d&apos;une 3e alternative : Taxi)
                </text>
                <rect x="10" y="110" width="76" height="26" rx="5" fill="#0B192C" />
                <text x="48" y="127" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">
                  Voiture 33 %
                </text>
                <rect x="91" y="110" width="66" height="26" rx="5" fill="#0D9488" />
                <text x="124" y="127" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">
                  Bus 33 %
                </text>
                <rect x="162" y="110" width="68" height="26" rx="5" fill="#D97706" />
                <text x="196" y="127" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">
                  Taxi 33 %
                </text>
                <text x="242" y="127" fontSize="11.5" fill="#0F766E" fontFamily="monospace" fontWeight="700">
                  Ratio V / B = 1 : 1
                </text>
              </svg>
            </div>

            <p className="text-xs text-slate-500">
              Si deux options sont de proches substituts (ex. Bus bleu vs Bus rouge), l&apos;IIA
              est violée et des modèles imbriqués deviennent préférables.
            </p>
          </div>

          <div className="rounded-xl bg-teal-50/60 border border-teal-200 text-navy-900 p-4 space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Pourquoi vérifier ces conditions ?
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Le non-respect de ces hypothèses biaise les Odds Ratios, fausse les p-valeurs et
              dégrade la précision des probabilités prédites.
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
