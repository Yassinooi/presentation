import { SlideShell } from '../SlideShell';

export function Slide02Definition() {
  return (
    <SlideShell
      slideNumber={2}
      sectionTag="Cadre conceptuel"
      title="Définition et Positionnement"
      subtitle="Généralisation de la régression logistique à plus de deux catégories"
    >
      <div className="grid h-full grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Core theoretical points */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              01 · Nature du modèle
            </div>
            <h3 className="text-lg font-bold text-navy-900">
              Prédire une variable nominale (K ≥ 3)
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              La régression logistique multinomiale est une méthode statistique supervisée qui
              modélise une variable dépendante qualitative comportant{' '}
              <strong className="font-semibold text-navy-900">trois modalités ou plus</strong>, sans
              ordre hiérarchique naturel.
            </p>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              02 · Variables explicatives multiples
            </div>
            <h3 className="text-lg font-bold text-navy-900">
              Approche multivariée conjointe
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Elle combine simultanément plusieurs prédicteurs{' '}
              <strong className="font-semibold text-navy-900">quantitatifs</strong> (âge, revenu,
              durée) et <strong className="font-semibold text-navy-900">qualitatifs</strong>{' '}
              (statut, région) afin d&apos;isoler l&apos;effet propre de chaque facteur.
            </p>
          </div>

          <div className="rounded-xl bg-teal-50/60 border border-teal-200 p-5 space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Idée clé à retenir
            </div>
            <p className="text-sm leading-relaxed text-slate-700">
              Plutôt que d&apos;estimer K modèles binaires isolés, le modèle multinomial estime{' '}
              <strong className="font-semibold text-navy-900">K − 1 équations simultanées</strong>{' '}
              garantissant que la somme des probabilités vaut exactement 100 %.
            </p>
          </div>
        </div>

        {/* Right: Binary vs Multinomial comparison infographic */}
        <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-navy-900">
              Comparaison : Logistique Binaire vs Multinomiale
            </h3>
            <span className="text-xs font-mono text-slate-500">2 issues vs K ≥ 3 issues</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-4 flex-1">
            {/* Binary column */}
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-navy-900">Logistique Binaire</span>
                  <span className="font-mono text-xs text-slate-500">K = 2</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Variable cible dichotomique (Oui / Non, Succès / Échec).
                </p>
              </div>

              {/* Sigmoid SVG diagram */}
              <div className="my-4 rounded-lg bg-white border border-slate-200 p-3">
                <svg
                  viewBox="0 0 240 130"
                  className="w-full h-32"
                  role="img"
                  aria-label="Courbe sigmoïde de la régression logistique binaire entre 0 et 1"
                >
                  <line x1="28" y1="15" x2="28" y2="110" stroke="#CBD5E1" strokeWidth="1.5" />
                  <line x1="28" y1="110" x2="225" y2="110" stroke="#CBD5E1" strokeWidth="1.5" />
                  <line
                    x1="28"
                    y1="25"
                    x2="225"
                    y2="25"
                    stroke="#E2E8F0"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="28"
                    y1="67"
                    x2="225"
                    y2="67"
                    stroke="#E2E8F0"
                    strokeDasharray="3 3"
                  />
                  <path
                    d="M 32 105 C 85 105, 100 67, 126 67 C 152 67, 168 25, 220 25"
                    fill="none"
                    stroke="#0B192C"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="126" cy="67" r="4" fill="#0D9488" />
                  <text x="8" y="29" fontSize="9" fill="#64748B" fontFamily="monospace">
                    1,0
                  </text>
                  <text x="8" y="70" fontSize="9" fill="#64748B" fontFamily="monospace">
                    0,5
                  </text>
                  <text x="8" y="112" fontSize="9" fill="#64748B" fontFamily="monospace">
                    0,0
                  </text>
                  <text x="58" y="42" fontSize="10" fill="#0B192C" fontWeight="600">
                    P(Y = 1)
                  </text>
                  <text x="148" y="96" fontSize="10" fill="#64748B" fontWeight="500">
                    1 − P(Y = 1)
                  </text>
                </svg>
              </div>

              <dl className="space-y-1.5 text-xs border-t border-slate-200 pt-3">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Équations estimées</dt>
                  <dd className="font-mono font-medium text-navy-900">1 seule équation</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Lien</dt>
                  <dd className="font-mono font-medium text-navy-900">Sigmoïde logistique</dd>
                </div>
              </dl>
            </div>

            {/* Multinomial column */}
            <div className="rounded-lg bg-teal-50/50 border border-teal-200 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-navy-900">Logistique Multinomiale</span>
                  <span className="font-mono text-xs font-semibold text-teal-700">K ≥ 3</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Variable nominale multi-classes (Bus / Taxi / Voiture).
                </p>
              </div>

              {/* Multi-branch SVG diagram */}
              <div className="my-4 rounded-lg bg-white border border-teal-200/80 p-3">
                <svg
                  viewBox="0 0 240 130"
                  className="w-full h-32"
                  role="img"
                  aria-label="Diagramme multi-classes de la régression logistique multinomiale avec somme des probabilités égale à 100%"
                >
                  {/* Input node */}
                  <rect x="8" y="45" width="48" height="40" rx="6" fill="#0B192C" />
                  <text x="32" y="63" textAnchor="middle" fontSize="9" fill="#99F6E4" fontFamily="monospace">
                    X₁…Xₚ
                  </text>
                  <text x="32" y="76" textAnchor="middle" fontSize="8" fill="#FFFFFF">
                    Entrées
                  </text>

                  {/* Connecting curves */}
                  <path d="M 56 65 C 95 65, 95 24, 130 24" fill="none" stroke="#0D9488" strokeWidth="2" />
                  <path d="M 56 65 L 130 65" fill="none" stroke="#0B192C" strokeWidth="2" />
                  <path d="M 56 65 C 95 65, 95 106, 130 106" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="4 3" />

                  {/* Outcome bars */}
                  <rect x="130" y="12" width="98" height="24" rx="5" fill="#F0FDFA" stroke="#0D9488" />
                  <text x="138" y="27" fontSize="9.5" fill="#0B192C" fontWeight="600">
                    P(Y = 1) : 52 %
                  </text>

                  <rect x="130" y="53" width="98" height="24" rx="5" fill="#F8FAFC" stroke="#0B192C" />
                  <text x="138" y="68" fontSize="9.5" fill="#0B192C" fontWeight="600">
                    P(Y = 2) : 31 %
                  </text>

                  <rect x="130" y="94" width="98" height="24" rx="5" fill="#FFFBEB" stroke="#D97706" />
                  <text x="138" y="109" fontSize="9.5" fill="#92400E" fontWeight="600">
                    P(Y = Réf) : 17 %
                  </text>
                </svg>
              </div>

              <dl className="space-y-1.5 text-xs border-t border-teal-200/80 pt-3">
                <div className="flex justify-between">
                  <dt className="text-slate-600">Équations estimées</dt>
                  <dd className="font-mono font-semibold text-teal-800">K − 1 vs Référence</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">Contrainte globale</dt>
                  <dd className="font-mono font-semibold text-teal-800">∑ P(Y = j) = 100 %</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-2.5 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="font-semibold text-navy-900">Remarque :</strong> lorsque K = 2,
              la régression multinomiale se réduit exactement à la régression logistique binaire.
            </span>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
