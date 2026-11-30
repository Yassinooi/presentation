import { useState } from 'react';

export function Slide01Intro() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-white text-navy-900 shadow-sm border border-slate-200 flex flex-col justify-between p-6 sm:p-10 lg:p-12">
      {/* Subtle academic geometric backdrop preserving the existing illustration */}
      {!imgFailed && (
        <img
          src="/src/assets/images/multivariate_classification_visual_1796067208097.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover opacity-[0.055]"
        />
      )}

      {/* Subtle top academic framing line */}
      <div className="relative z-10 flex items-center justify-between text-xs font-medium text-slate-500">
        <span className="font-mono font-semibold text-teal-700">
          01 · Statistique multivariée
        </span>
        <span className="hidden sm:inline">Fondements théoriques · Classification supervisée</span>
      </div>

      {/* Centerpiece: Title & Presenters centered horizontally and vertically */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-2 sm:px-6 my-4">
        <div className="max-w-4xl space-y-5">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-navy-900 [text-wrap:balance]">
            Analyse Multivariée
          </h1>

          <p className="text-xl sm:text-3xl lg:text-[2.1rem] font-semibold text-teal-700 tracking-tight [text-wrap:balance]">
            Régression Logistique Multinomiale
          </p>

          <div className="mx-auto h-0.5 w-24 bg-teal-600/60" />

          {/* Presentation members underneath the title */}
          <div className="pt-3 space-y-2.5">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-500">
              Presented by:
            </p>
            <ul className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-sm sm:text-base font-medium text-navy-900">
              <li>Yassin Aguedi</li>
              <li aria-hidden="true" className="hidden sm:inline text-teal-600">
                ·
              </li>
              <li>Abdelah Bensliman</li>
              <li aria-hidden="true" className="hidden sm:inline text-teal-600">
                ·
              </li>
              <li>Challok</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom preserved context strip (unobtrusive, keeps all existing intro information) */}
      <div className="relative z-10 border-t border-slate-200/90 pt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-slate-600">
        <p className="max-w-2xl leading-relaxed">
          Modèles de <strong className="font-semibold text-navy-900">classification supervisée</strong>{' '}
          reliant plusieurs variables explicatives à une variable qualitative pour estimer la{' '}
          <strong className="font-semibold text-navy-900">probabilité d&apos;appartenance</strong>{' '}
          à plus de deux choix possibles.
        </p>

        <div className="flex flex-wrap items-center gap-5 shrink-0 font-mono text-xs">
          <div>
            <span className="text-slate-400 mr-1.5 font-sans">Entrées</span>
            <span className="font-semibold text-navy-900">X₁, X₂, …, Xₚ</span>
          </div>
          <div>
            <span className="text-slate-400 mr-1.5 font-sans">Mécanisme</span>
            <span className="font-semibold text-teal-700">Logit &amp; Softmax</span>
          </div>
          <div>
            <span className="text-slate-400 mr-1.5 font-sans">Sorties</span>
            <span className="font-semibold text-navy-900">K ≥ 3 classes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
