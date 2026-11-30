import { useState } from 'react';
import { SlideShell } from '../SlideShell';
import { computeOddsRatio } from '../../utils/presentationMath';

export function Slide07Interpretation() {
  const [beta, setBeta] = useState(0.69);
  const summary = computeOddsRatio(beta);

  // Illustrative baseline vs +1 unit probability shift (fictitious example)
  const baseProb = 0.25;
  const shiftedOdds = (baseProb / (1 - baseProb)) * summary.oddsRatio;
  const newProb = shiftedOdds / (1 + shiftedOdds);

  return (
    <SlideShell
      slideNumber={7}
      sectionTag="Analyse des sorties"
      title="Interprétation des Résultats"
      subtitle="Lecture conjointe des coefficients β, des Odds Ratios, des p-valeurs et des probabilités"
    >
      <div className="grid h-full grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Core statistical indicators */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-3">
          <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
            <h3 className="text-sm font-bold text-navy-900">
              Les 5 indicateurs essentiels d&apos;interprétation
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-3 pb-2 border-b border-slate-100">
                <span className="font-mono font-bold text-teal-700 w-16 shrink-0">β</span>
                <div>
                  <div className="font-semibold text-navy-900">Coefficient log-odds</div>
                  <p className="text-slate-600 mt-0.5">
                    Variation du logarithme du rapport des chances P(Y=j)/P(Y=réf) pour une hausse
                    d&apos;une unité de X.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pb-2 border-b border-slate-100">
                <span className="font-mono font-bold text-teal-700 w-16 shrink-0">Signe</span>
                <div>
                  <div className="font-semibold text-navy-900">Direction de l&apos;effet</div>
                  <p className="text-slate-600 mt-0.5">
                    β &gt; 0 favorise la modalité j face à la référence ; β &lt; 0 la défavorise.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pb-2 border-b border-slate-100">
                <span className="font-mono font-bold text-teal-700 w-16 shrink-0">exp(β)</span>
                <div>
                  <div className="font-semibold text-navy-900">Odds Ratio (OR)</div>
                  <p className="text-slate-600 mt-0.5">
                    Facteur multiplicatif des chances relatives : OR &gt; 1 (hausse), OR = 1 (effet
                    nul), OR &lt; 1 (baisse).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pb-2 border-b border-slate-100">
                <span className="font-mono font-bold text-teal-700 w-16 shrink-0">p-valeur</span>
                <div>
                  <div className="font-semibold text-navy-900">Significativité statistique</div>
                  <p className="text-slate-600 mt-0.5">
                    Si p &lt; 0,05, l&apos;effet de la variable explicative est statistiquement
                    significatif au seuil de 5 %.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-teal-700 w-16 shrink-0">P(Y=j)</span>
                <div>
                  <div className="font-semibold text-navy-900">Probabilités prédites</div>
                  <p className="text-slate-600 mt-0.5">
                    Traduisent concrètement l&apos;impact d&apos;une variable sur la probabilité
                    finale de chaque classe.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Fictitious numerical example */}
          <div className="rounded-xl bg-teal-50/60 border border-teal-200 text-navy-900 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-teal-700">
                Exemple numérique fictif (Transport · Réf = Bus)
              </span>
              <span className="font-mono font-semibold text-teal-800">p = 0,012 &lt; 0,05</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Variable <strong className="text-navy-900">Revenu (+1 unité)</strong> pour la modalité{' '}
              <strong className="text-navy-900">Voiture</strong> :{' '}
              <span className="font-mono font-semibold text-teal-700">β = +0,69</span> →{' '}
              <span className="font-mono text-navy-900 font-bold">OR = exp(0,69) ≈ 2,00</span>.
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-navy-900">Lecture :</strong> toutes choses égales par ailleurs,
              une hausse d&apos;une unité de revenu <strong className="text-teal-800">double</strong>{' '}
              (+100 %) les chances relatives de choisir la Voiture plutôt que le Bus.
            </p>
          </div>
        </div>

        {/* Right: Graphical Odds Ratio & Probability visualizer */}
        <div className="lg:col-span-6 rounded-xl bg-white border border-slate-200 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-navy-900">
                Visualisation : β ↔ Odds Ratio &amp; Probabilité
              </h3>
              <p className="text-xs text-slate-500">
                Explorez l&apos;effet du signe et de l&apos;amplitude de β
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBeta(0.69)}
              className="text-xs font-medium text-teal-700 hover:text-teal-900 underline underline-offset-2 cursor-pointer"
            >
              Exemple (β = 0,69)
            </button>
          </div>

          {/* Interactive beta slider */}
          <div className="my-3 rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="beta-slider" className="font-semibold text-navy-900">
                Coefficient estimé (β)
              </label>
              <span className="font-mono font-bold text-navy-900 tabular-nums">
                β = {beta > 0 ? `+${beta.toFixed(2)}` : beta.toFixed(2)}
              </span>
            </div>
            <input
              id="beta-slider"
              type="range"
              min={-1.2}
              max={1.2}
              step={0.01}
              value={beta}
              onChange={(e) => setBeta(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>−1,20 (Effet négatif)</span>
              <span>0,00 (Neutre)</span>
              <span>+1,20 (Effet positif)</span>
            </div>
          </div>

          {/* Odds Ratio Scale & Values */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Odds Ratio</div>
              <div className="mt-1 font-mono text-xl font-bold text-navy-900 tabular-nums">
                {summary.oddsRatio.toFixed(2)}
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Variation relative</div>
              <div
                className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                  summary.direction === 'positif'
                    ? 'text-teal-700'
                    : summary.direction === 'negatif'
                    ? 'text-rose-700'
                    : 'text-slate-600'
                }`}
              >
                {summary.percentChange >= 0 ? '+' : ''}
                {summary.percentChange.toFixed(0)} %
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Direction</div>
              <div className="mt-1 text-sm font-bold capitalize text-navy-900">
                {summary.direction}
              </div>
            </div>
          </div>

          {/* Graphical Odds Ratio Bar relative to OR = 1 */}
          <div className="my-3 rounded-lg border border-slate-200 p-4 space-y-3">
            <div className="flex justify-between text-xs font-medium text-navy-900">
              <span>Position sur l&apos;échelle des Odds Ratios (seuil neutre OR = 1)</span>
              <span className="font-mono text-slate-500">OR = exp(β)</span>
            </div>
            <svg
              viewBox="0 0 320 56"
              className="w-full h-14"
              role="img"
              aria-label={`Échelle graphique montrant l'Odds Ratio à ${summary.oddsRatio.toFixed(2)} par rapport au seuil neutre 1`}
            >
              {/* Track */}
              <rect x="20" y="20" width="280" height="8" rx="4" fill="#E2E8F0" />
              {/* Neutral line OR=1 at center (x=160) */}
              <line x1="160" y1="8" x2="160" y2="38" stroke="#0B192C" strokeWidth="2" />
              <text x="160" y="51" textAnchor="middle" fontSize="9.5" fill="#0B192C" fontWeight="600">
                OR = 1 (Neutre)
              </text>
              <text x="20" y="51" fontSize="9" fill="#BE123C">
                OR &lt; 1
              </text>
              <text x="300" y="51" textAnchor="end" fontSize="9" fill="#0F766E">
                OR &gt; 1
              </text>
              {/* Active indicator */}
              {(() => {
                // Map beta [-1.2, 1.2] linearly to [28, 292] around center 160
                const markerX = 160 + (beta / 1.2) * 132;
                const fill = beta > 0.01 ? '#0D9488' : beta < -0.01 ? '#E11D48' : '#64748B';
                return (
                  <>
                    <rect
                      x={Math.min(160, markerX)}
                      y="20"
                      width={Math.abs(markerX - 160)}
                      height="8"
                      rx="2"
                      fill={fill}
                    />
                    <circle cx={markerX} cy="24" r="6" fill={fill} stroke="#FFFFFF" strokeWidth="2" />
                  </>
                );
              })()}
            </svg>

            {/* Probability shift illustration */}
            <div className="pt-2 border-t border-slate-100 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">
                  Impact illustratif sur P(Voiture) pour +1 unité de X (base 25 %)
                </span>
                <span className="font-mono font-bold text-teal-800 tabular-nums">
                  25 % → {(newProb * 100).toFixed(1)} %
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-teal-600 transition-all duration-200"
                  style={{ width: `${Math.min(100, Math.max(4, newProb * 100))}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
