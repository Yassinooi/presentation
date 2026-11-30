import { useState } from 'react';
import { Check, CheckCircle2, Code2, Copy, Eye, EyeOff } from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { computeSimpleExercise } from '../../utils/presentationMath';

const PYTHON_EXAMPLE = `from sklearn.linear_model import LogisticRegression

# X : temps gagné (en tranches de 10 min)
X = [[0], [0], [1], [1], [2], [2]]
y = ["Bus", "Bus", "Vélo", "Vélo", "Voiture", "Voiture"]

# Modèle logistique multinomial
modele = LogisticRegression()
modele.fit(X, y)

# Prédiction pour X = 2
print("Choix prédit :", modele.predict([[2]])[0])
print("Classes      :", modele.classes_)
print("Probabilités :", modele.predict_proba([[2]]).round(2))`;

export function Slide04MathModel() {
  const [rightTab, setRightTab] = useState<'exercice' | 'python'>('exercice');
  const [xValue, setXValue] = useState(2);
  const [showSolution, setShowSolution] = useState(true);
  const [copied, setCopied] = useState(false);

  const exercise = computeSimpleExercise(xValue);

  const handleCopyPython = async () => {
    try {
      await navigator.clipboard.writeText(PYTHON_EXAMPLE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SlideShell
      slideNumber={4}
      sectionTag="Formalisation"
      title="Modèle Mathématique"
      subtitle="Formule de base en 2 étapes, exercice et exemple Python simple"
    >
      <div className="grid h-full grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Ultra-simple basic math explanation (no overload) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          {/* Step 1: Simple linear score */}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-teal-700">1. Calculer un score simple</span>
              <span className="font-mono text-slate-500">Comme y = a + b·X</span>
            </div>

            <div className="rounded-lg bg-white border border-slate-200 px-3 py-3 font-mono text-sm text-center text-navy-900">
              <span className="text-teal-700 font-semibold">ln</span>(P(j) / P(Réf)) ={' '}
              <span className="text-amber-700 font-semibold">β₀</span> +{' '}
              <span className="text-amber-700 font-semibold">β₁</span> · X
            </div>

            <div className="space-y-1.5 text-xs text-slate-600 pt-1">
              <p>
                <strong className="font-mono text-navy-900">X</strong> : la variable mesurée
                (ex. temps gagné).
              </p>
              <p>
                <strong className="font-mono text-amber-700">β</strong> : le poids (positif =
                augmente le score).
              </p>
              <p>
                <strong className="font-mono text-teal-700">Réf</strong> : choix de base dont le
                score vaut toujours <strong>0</strong>.
              </p>
            </div>
          </div>

          {/* Step 2: Softmax in plain basic math */}
          <div className="flex-1 rounded-xl bg-white border border-slate-200 p-5 flex flex-col justify-between space-y-3">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-teal-700">
                  2. Passer des scores aux % (Softmax)
                </span>
                <span className="font-mono text-slate-500">Total = 100 %</span>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-3 font-mono text-sm text-center text-navy-900">
                P(j) = e<sup className="text-teal-700">Score(j)</sup> / Total des e
                <sup>Score</sup>
              </div>

              <p className="text-xs leading-relaxed text-slate-600">
                L&apos;exponentielle <span className="font-mono text-navy-900">eˣ</span> rend tous
                les scores positifs, puis on divise chaque valeur par la somme totale pour obtenir
                des pourcentages.
              </p>
            </div>

            <div className="rounded-lg bg-teal-50/70 border border-teal-200 px-3.5 py-2.5 text-xs text-navy-900">
              <strong className="font-semibold text-teal-800">Règle simple :</strong> plus le score
              est grand, plus la probabilité en % est élevée.
            </div>
          </div>
        </div>

        {/* Right: Concrete Basic Math Application Exercise / Simple Python Tab */}
        <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-4">
          {/* Header with Tab Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setRightTab('exercice')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  rightTab === 'exercice'
                    ? 'bg-white text-navy-900 shadow-xs'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                Exercice d&apos;application
              </button>
              <button
                type="button"
                onClick={() => setRightTab('python')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  rightTab === 'python'
                    ? 'bg-white text-navy-900 shadow-xs'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                <Code2 className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                <span>Code Python</span>
              </button>
            </div>

            {rightTab === 'exercice' ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                  {[0, 1, 2].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setXValue(val)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors cursor-pointer ${
                        xValue === val
                          ? 'bg-white text-navy-900 shadow-xs'
                          : 'text-slate-600 hover:text-navy-900'
                      }`}
                    >
                      X = {val}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowSolution((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  {showSolution ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      <span>Masquer</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                      <span>Voir corrigé</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleCopyPython}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                    <span className="text-teal-700">Copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>Copier le code</span>
                  </>
                )}
              </button>
            )}
          </div>

          {rightTab === 'exercice' ? (
            <>
              {/* Statement */}
              <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong className="text-navy-900">Énoncé :</strong> pour{' '}
                  <span className="font-mono font-bold text-teal-700">X = {xValue}</span>, on donne :{' '}
                  <span className="font-mono">Bus = 0</span> ·{' '}
                  <span className="font-mono">Vélo = 0,5·X</span> ·{' '}
                  <span className="font-mono">Voiture = 1,0·X</span>.
                </span>
                <span className="text-slate-500">Calculer chaque probabilité.</span>
              </div>

              {/* Step-by-step Calculation Table */}
              {showSolution ? (
                <div className="flex-1 flex flex-col justify-between gap-3">
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <tr>
                          <th className="px-3.5 py-2.5 font-semibold">Choix</th>
                          <th className="px-3.5 py-2.5 font-semibold">Score</th>
                          <th className="px-3.5 py-2.5 font-semibold">Exponentielle (e^Score)</th>
                          <th className="px-3.5 py-2.5 font-semibold">Division</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">Probabilité</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {exercise.rows.map((row) => {
                          const pct = Math.round(row.probability * 100);
                          return (
                            <tr
                              key={row.id}
                              className={row.isWinner ? 'bg-teal-50/60 font-medium' : 'bg-white'}
                            >
                              <td className="px-3.5 py-3 font-semibold text-navy-900">
                                {row.label}
                              </td>
                              <td className="px-3.5 py-3 font-mono text-slate-700 tabular-nums">
                                {row.formulaText} ={' '}
                                <strong className="text-navy-900">{row.score.toFixed(1)}</strong>
                              </td>
                              <td className="px-3.5 py-3 font-mono text-slate-700 tabular-nums">
                                e<sup>{row.score.toFixed(1)}</sup> ={' '}
                                <strong className="text-navy-900">{row.expScore.toFixed(2)}</strong>
                              </td>
                              <td className="px-3.5 py-3 font-mono text-slate-600 tabular-nums">
                                {row.expScore.toFixed(2)} / {exercise.totalExp.toFixed(2)}
                              </td>
                              <td className="px-3.5 py-3 text-right font-mono font-bold tabular-nums">
                                <span className={row.isWinner ? 'text-teal-700' : 'text-navy-900'}>
                                  {pct} %
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Visual Probability Bars + Final Answer */}
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-slate-600 tabular-nums">
                        Total = {exercise.rows.map((r) => r.expScore.toFixed(2)).join(' + ')} ={' '}
                        <strong className="text-navy-900">{exercise.totalExp.toFixed(2)}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-teal-800">
                        <CheckCircle2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
                        <span>Catégorie prédite : {exercise.winnerLabel}</span>
                      </span>
                    </div>

                    <div className="flex h-3 w-full rounded-full overflow-hidden bg-slate-200">
                      {exercise.rows.map((row) => {
                        const pct = row.probability * 100;
                        const color =
                          row.id === 'bus'
                            ? 'bg-slate-400'
                            : row.id === 'velo'
                            ? 'bg-navy-800'
                            : 'bg-teal-600';
                        return (
                          <div
                            key={row.id}
                            className={`${color} transition-all duration-200`}
                            style={{ width: `${pct}%` }}
                            title={`${row.label} : ${Math.round(pct)} %`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 flex flex-col items-center justify-center text-center space-y-2">
                  <p className="text-sm font-semibold text-navy-900">
                    Calculez les scores pour X = {xValue}, puis appliquez e^Score / Total
                  </p>
                  <p className="text-xs text-slate-500 max-w-md">
                    Rappel : e⁰ = 1 · e⁰·⁵ ≈ 1,65 · e¹ ≈ 2,72 · e² ≈ 7,39. Cliquez sur « Voir
                    corrigé » pour afficher le détail.
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3">
              <pre className="rounded-lg bg-slate-50 border border-slate-200 p-4 font-mono text-xs leading-relaxed text-navy-900 overflow-x-auto">
                <code>{PYTHON_EXAMPLE}</code>
              </pre>

              <div className="rounded-lg bg-teal-50/60 border border-teal-200 p-3.5 space-y-1.5 text-xs">
                <div className="font-semibold text-teal-800">Résultat obtenu en sortie :</div>
                <div className="font-mono text-navy-900 space-y-0.5">
                  <div>Choix prédit : Voiture</div>
                  <div>Classes&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : [&apos;Bus&apos;, &apos;Voiture&apos;, &apos;Vélo&apos;]</div>
                  <div>Probabilités : [[0.09 0.61 0.30]]</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideShell>
  );
}
