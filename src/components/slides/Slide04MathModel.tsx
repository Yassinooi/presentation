import { useState } from 'react';
import { BarChart3, Calculator, Check, CheckCircle2, Code2, Copy } from 'lucide-react';
import { SlideShell } from '../SlideShell';
import {
  computeSimpleExercise,
  predictStudentResult,
  STUDENT_MODEL_SUMMARY,
} from '../../utils/presentationMath';

const PYTHON_EXAMPLE = `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression

# 1. Données simples
X = [[2, 1], [3, 2], [4, 1], [5, 3], [6, 4],
     [8, 5], [10, 5], [12, 6], [14, 7], [15, 8],
     [16, 8], [18, 9], [20, 9], [22, 10], [25, 10]]
y = ['Echec', 'Echec', 'Echec', 'Echec', 'Echec',
     'Passable', 'Passable', 'Passable', 'Passable', 'Passable',
     'Excellent', 'Excellent', 'Excellent', 'Excellent', 'Excellent']

# 2. Train / Test et Entraînement
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
model = LogisticRegression().fit(X_train, y_train)

# 3. Coefficients, Intercept et Score
print("Classes :", model.classes_)
print("Coefficients :\\n", model.coef_)
print("Intercept :", model.intercept_)
print("Score (Accuracy) :", model.score(X_test, y_test))

# 4. Prédiction
print("Prédiction [13, 7] :", model.predict([[13, 7]])[0])
print("Probabilités :", model.predict_proba([[13, 7]]))`;

const PRESETS = [
  { label: '[4, 2]', hours: 4, homeworks: 2 },
  { label: '[13, 7]', hours: 13, homeworks: 7 },
  { label: '[20, 9]', hours: 20, homeworks: 9 },
];

const EXERCISE_X_PRESETS = [0, 1, 2, 3];

export function Slide04MathModel() {
  const [rightTab, setRightTab] = useState<'exercice' | 'python' | 'resultats'>('exercice');
  const [exerciseX, setExerciseX] = useState(2);
  const [hours, setHours] = useState(13);
  const [homeworks, setHomeworks] = useState(7);
  const [copied, setCopied] = useState(false);

  const simpleExercise = computeSimpleExercise(exerciseX);
  const prediction = predictStudentResult(hours, homeworks);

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
      subtitle="Formule de base en 2 étapes, exercice théorique et exemple Python (scikit-learn)"
    >
      <div className="grid h-full grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Ultra-simple basic math explanation (preserved) */}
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
                <strong className="font-mono text-navy-900">X</strong> : les variables mesurées
                (ex. heures d&apos;étude, devoirs).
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

        {/* Right: Theoretical Exercise + Python Script + Results */}
        <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-3.5 min-h-0">
          {/* Header with Tab Switch */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 shrink-0">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setRightTab('exercice')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  rightTab === 'exercice'
                    ? 'bg-white text-navy-900 shadow-xs'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                <Calculator className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                <span>Exercice théorique</span>
              </button>
              <button
                type="button"
                onClick={() => setRightTab('python')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  rightTab === 'python'
                    ? 'bg-white text-navy-900 shadow-xs'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                <Code2 className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                <span>Exemple Python</span>
              </button>
              <button
                type="button"
                onClick={() => setRightTab('resultats')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  rightTab === 'resultats'
                    ? 'bg-white text-navy-900 shadow-xs'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                <span>Résultats &amp; Prédiction</span>
              </button>
            </div>

            {rightTab === 'exercice' ? (
              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                {EXERCISE_X_PRESETS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setExerciseX(val)}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors cursor-pointer ${
                      exerciseX === val
                        ? 'bg-white text-navy-900 shadow-xs'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    X={val}
                  </button>
                ))}
              </div>
            ) : rightTab === 'python' ? (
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
            ) : (
              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                {PRESETS.map((preset) => {
                  const active = hours === preset.hours && homeworks === preset.homeworks;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setHours(preset.hours);
                        setHomeworks(preset.homeworks);
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-navy-900 shadow-xs'
                          : 'text-slate-600 hover:text-navy-900'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {rightTab === 'exercice' ? (
            <div className="flex-1 min-h-0 flex flex-col justify-between gap-3 overflow-y-auto">
              {/* Exercise Statement + Slider */}
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-navy-900">
                    Exercice théorique : choix de transport (Bus / Vélo / Voiture)
                  </span>
                  <span className="font-mono font-semibold text-teal-700">
                    X = {exerciseX} {exerciseX <= 1 ? 'unité' : 'unités'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  On suppose un score nul pour <strong className="text-navy-900">Bus (Réf.)</strong>,{' '}
                  <span className="font-mono text-navy-900">0,5·X</span> pour{' '}
                  <strong className="text-navy-900">Vélo</strong> et{' '}
                  <span className="font-mono text-navy-900">1,0·X</span> pour{' '}
                  <strong className="text-navy-900">Voiture</strong>.
                </p>
                <label className="block space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-600">
                    <span>Ajuster la variable explicative X (gain de temps)</span>
                    <span className="font-mono font-semibold text-navy-900 tabular-nums">
                      X = {exerciseX}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={3}
                    step={0.5}
                    value={exerciseX}
                    onChange={(e) => setExerciseX(Number(e.target.value))}
                    className="w-full accent-teal-600 cursor-pointer"
                  />
                </label>
              </div>

              {/* Step-by-step Softmax Table */}
              <div className="rounded-lg border border-slate-200 overflow-hidden bg-white">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2.5 px-3 font-semibold">Choix</th>
                      <th className="py-2.5 px-3 font-semibold">Score (β₁·X)</th>
                      <th className="py-2.5 px-3 font-semibold text-right">e^Score</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Probabilité P(j)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {simpleExercise.rows.map((row) => {
                      const pct = (row.probability * 100).toFixed(1);
                      return (
                        <tr
                          key={row.id}
                          className={row.isWinner ? 'bg-teal-50/70' : 'bg-white'}
                        >
                          <td className="py-2.5 px-3 font-semibold text-navy-900">
                            {row.label}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-slate-700">
                            {row.formulaText} = {row.score.toFixed(2)}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-right text-slate-700">
                            {row.expScore.toFixed(2)}
                          </td>
                          <td
                            className={`py-2.5 px-3 font-mono text-right font-bold ${
                              row.isWinner ? 'text-teal-800' : 'text-navy-900'
                            }`}
                          >
                            {pct} %
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-50 border-t border-slate-200 font-mono text-[11px] text-slate-700 tabular-nums">
                      <td className="py-2 px-3 font-semibold" colSpan={2}>
                        Total des exponentielles
                      </td>
                      <td className="py-2 px-3 text-right font-semibold">
                        {simpleExercise.totalExp.toFixed(2)}
                      </td>
                      <td className="py-2 px-3 text-right font-bold text-navy-900">
                        100.0 %
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Decision Footer */}
              <div className="shrink-0 rounded-lg bg-teal-50/70 border border-teal-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-navy-900">
                  <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" aria-hidden="true" />
                  <span>
                    Catégorie prédite :{' '}
                    <strong className="text-teal-800">{simpleExercise.winnerLabel}</strong>
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-700 tabular-nums">
                  P(j) = e^Score(j) / {simpleExercise.totalExp.toFixed(2)}
                </span>
              </div>
            </div>
          ) : rightTab === 'python' ? (
            <div className="flex-1 min-h-0 flex flex-col justify-between gap-3">
              <pre className="flex-1 min-h-0 overflow-auto rounded-lg bg-slate-50 border border-slate-200 p-3 font-mono text-[10.5px] leading-[1.35] text-navy-900">
                <code>{PYTHON_EXAMPLE}</code>
              </pre>

              <div className="shrink-0 rounded-lg bg-teal-50/70 border border-teal-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-mono text-navy-900">
                  <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" aria-hidden="true" />
                  <span>
                    Prédiction [13, 7] :{' '}
                    <strong className="text-teal-800">Passable</strong>
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-700 tabular-nums">
                  Score (Accuracy) : {(STUDENT_MODEL_SUMMARY.accuracy * 100).toFixed(0)} % · [0.007, 0.141, 0.852]
                </span>
              </div>
            </div>
          ) : (
            <div className="flex-1 min-h-0 flex flex-col justify-between gap-3 overflow-y-auto">
              {/* Top: Model Parameters & Score Summary */}
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-teal-800">
                    Classes et paramètres appris (coef_ &amp; intercept_)
                  </span>
                  <span className="font-mono font-semibold text-navy-900 tabular-nums">
                    Score (Accuracy) : {STUDENT_MODEL_SUMMARY.accuracy.toFixed(2)} (
                    {(STUDENT_MODEL_SUMMARY.accuracy * 100).toFixed(0)} %)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px] text-navy-900 tabular-nums">
                  {STUDENT_MODEL_SUMMARY.classes.map((cls, idx) => (
                    <div
                      key={cls}
                      className="rounded border border-slate-200 bg-white px-2.5 py-1.5 flex flex-col gap-0.5"
                    >
                      <span className="font-semibold text-navy-900">{cls}</span>
                      <span className="text-slate-600 text-[10px]">
                        coef [{STUDENT_MODEL_SUMMARY.coefs[idx][0].toFixed(2)},{' '}
                        {STUDENT_MODEL_SUMMARY.coefs[idx][1].toFixed(2)}] · b={' '}
                        {STUDENT_MODEL_SUMMARY.intercepts[idx].toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Input Controls for Student Profile */}
              <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-navy-900">
                    Test sur un étudiant :{' '}
                    <span className="font-mono text-teal-700">
                      [{hours}h d&apos;étude, {homeworks} devoirs]
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-teal-800">
                    <CheckCircle2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
                    <span>Prédiction : {prediction.predicted}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <label className="space-y-1 block">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Heures d&apos;étude</span>
                      <span className="font-mono font-semibold text-navy-900 tabular-nums">
                        {hours} h
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={25}
                      step={1}
                      value={hours}
                      onChange={(e) => setHours(Number(e.target.value))}
                      className="w-full accent-teal-600 cursor-pointer"
                    />
                  </label>

                  <label className="space-y-1 block">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Devoirs rendus</span>
                      <span className="font-mono font-semibold text-navy-900 tabular-nums">
                        {homeworks} / 10
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={homeworks}
                      onChange={(e) => setHomeworks(Number(e.target.value))}
                      className="w-full accent-teal-600 cursor-pointer"
                    />
                  </label>
                </div>

                {/* Probability Bars */}
                <div className="space-y-2 pt-1">
                  {prediction.rows.map((row) => {
                    const pct = (row.probability * 100).toFixed(1);
                    return (
                      <div key={row.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span
                            className={`font-semibold ${
                              row.isWinner ? 'text-teal-800' : 'text-navy-900'
                            }`}
                          >
                            {row.label}
                          </span>
                          <span className="font-mono text-slate-700 tabular-nums">
                            {pct} %
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-200 ${
                              row.isWinner ? 'bg-teal-600' : 'bg-navy-800/50'
                            }`}
                            style={{ width: `${Math.max(2, row.probability * 100)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideShell>
  );
}
