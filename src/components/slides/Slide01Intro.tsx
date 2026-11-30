import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';

interface Slide01IntroProps {
  onNext: () => void;
}

export function Slide01Intro({ onNext }: Slide01IntroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-white text-navy-900 shadow-sm border border-slate-200">
      <div className="grid h-full grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left editorial typography column */}
        <div className="lg:col-span-6 flex flex-col justify-between p-8 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-teal-700">
            <span className="font-mono font-semibold">01</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>Statistique multivariée</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>Fondements théoriques</span>
          </div>

          <div className="my-6 lg:my-0 space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.08] text-navy-900 [text-wrap:balance]">
                Analyse Multivariée
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-teal-700 tracking-tight [text-wrap:balance]">
                Régression Logistique Multinomiale
              </p>
            </div>

            <div className="h-px w-20 bg-teal-600/50" />

            <div className="space-y-4 text-slate-600 text-base leading-relaxed max-w-xl">
              <p>
                Au sein de l&apos;analyse multivariée, les modèles de{' '}
                <strong className="font-semibold text-navy-900">classification supervisée</strong>{' '}
                relient simultanément plusieurs variables explicatives à une variable qualitative.
              </p>
              <p>
                Leur finalité : expliquer les facteurs déterminants et estimer la{' '}
                <strong className="font-semibold text-navy-900">probabilité d&apos;appartenance</strong>{' '}
                à chaque catégorie lorsque l&apos;issue comporte plus de deux choix possibles.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              <div>
                <div className="text-xs text-slate-500">Entrées</div>
                <div className="mt-1 font-mono text-sm font-semibold text-navy-900">
                  X₁, X₂, …, Xₚ
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Mécanisme</div>
                <div className="mt-1 font-mono text-sm font-semibold text-teal-700">
                  Logit &amp; Softmax
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Sorties</div>
                <div className="mt-1 font-mono text-sm font-semibold text-navy-900">
                  K ≥ 3 classes
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2.5 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 cursor-pointer whitespace-nowrap"
            >
              <span>Commencer l&apos;exposé</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs text-slate-400 font-mono tabular-nums">
              1 / 8
            </span>
          </div>
        </div>

        {/* Right visual illustration column */}
        <div className="lg:col-span-6 relative bg-slate-50 flex flex-col justify-between p-6 lg:p-8 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="relative flex-1 min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-navy-900 shadow-xs">
            {!imgFailed ? (
              <img
                src="/src/assets/images/multivariate_classification_visual_1796067208097.jpg"
                alt="Illustration géométrique de classification multivariée séparant trois groupes de données dans un espace multidimensionnel"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-teal-50 p-6 text-center">
                <Layers className="h-12 w-12 text-teal-600 mb-3" aria-hidden="true" />
                <p className="text-sm font-medium text-navy-900">
                  Espace multivarié à K classes
                </p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-100">
              <span>Frontières de décision linéaires dans ℝᵖ</span>
              <span className="font-mono text-teal-300">P(Y = j | X)</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
            <div className="rounded-lg bg-white border border-slate-200 px-3 py-2.5">
              <div className="font-semibold text-teal-700">Classe A</div>
              <div className="text-slate-500 mt-0.5">Région P(Y = 1) max</div>
            </div>
            <div className="rounded-lg bg-white border border-slate-200 px-3 py-2.5">
              <div className="font-semibold text-navy-900">Classe B</div>
              <div className="text-slate-500 mt-0.5">Région P(Y = 2) max</div>
            </div>
            <div className="rounded-lg bg-white border border-slate-200 px-3 py-2.5">
              <div className="font-semibold text-amber-700">Classe C</div>
              <div className="text-slate-500 mt-0.5">Catégorie référence</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
