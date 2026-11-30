export interface TransportFeatures {
  distanceKm: number;
  budgetIndex: number;
}

export interface CategoryScore {
  id: 'bus' | 'taxi' | 'voiture';
  label: string;
  score: number;
  probability: number;
}

export interface OddsRatioSummary {
  beta: number;
  oddsRatio: number;
  percentChange: number;
  direction: 'positif' | 'neutre' | 'negatif';
}

export interface SlideSummary {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
}

/**
 * Computes illustrative linear predictor scores for the Bus / Taxi / Voiture
 * conceptual flow diagram (Slide 3), with Bus as the reference category (score = 0).
 */
export function computeTransportScores(features: TransportFeatures): Array<{
  id: 'bus' | 'taxi' | 'voiture';
  label: string;
  score: number;
}> {
  const { distanceKm, budgetIndex } = features;
  // Bus is reference category: eta_bus = 0
  const busScore = 0;
  // Taxi becomes preferred for short distances and higher budget
  const taxiScore = -1.1 - 0.14 * (distanceKm - 8) + 0.48 * (budgetIndex - 5);
  // Voiture becomes preferred as distance increases and budget is moderate-to-high
  const carScore = -0.35 + 0.16 * (distanceKm - 8) + 0.34 * (budgetIndex - 5);

  return [
    { id: 'bus', label: 'Bus (Réf.)', score: Number(busScore.toFixed(2)) },
    { id: 'taxi', label: 'Taxi', score: Number(taxiScore.toFixed(2)) },
    { id: 'voiture', label: 'Voiture', score: Number(carScore.toFixed(2)) },
  ];
}

/**
 * Applies the numerically stable Softmax transformation to convert arbitrary
 * real-valued linear scores into probabilities summing strictly to 1.0.
 */
export function softmax(scores: number[]): number[] {
  if (scores.length === 0) {
    return [];
  }
  const maxScore = Math.max(...scores);
  const exps = scores.map((s) => Math.exp(s - maxScore));
  const sumExps = exps.reduce((acc, v) => acc + v, 0);
  return exps.map((e) => e / sumExps);
}

/**
 * Computes full transport category probabilities and identifies the predicted mode.
 */
export function evaluateTransportChoice(features: TransportFeatures): {
  categories: CategoryScore[];
  predicted: CategoryScore;
} {
  const raw = computeTransportScores(features);
  const probs = softmax(raw.map((item) => item.score));
  const categories: CategoryScore[] = raw.map((item, idx) => ({
    ...item,
    probability: probs[idx],
  }));

  const predicted = categories.reduce((best, current) =>
    current.probability > best.probability ? current : best
  );

  return { categories, predicted };
}

/**
 * Computes Odds Ratio OR = exp(beta), relative percentage variation,
 * and direction of effect for Slide 7 interpretation.
 */
export function computeOddsRatio(beta: number): OddsRatioSummary {
  const oddsRatio = Math.exp(beta);
  const percentChange = (oddsRatio - 1) * 100;
  let direction: OddsRatioSummary['direction'] = 'neutre';
  if (beta > 0.005) {
    direction = 'positif';
  } else if (beta < -0.005) {
    direction = 'negatif';
  }

  return {
    beta,
    oddsRatio,
    percentChange,
    direction,
  };
}

/**
 * Validates that the presentation strictly respects the 8-slide requirement.
 */
export function validateDeckStructure(slides: SlideSummary[]): {
  valid: boolean;
  count: number;
} {
  if (slides.length !== 8) {
    return { valid: false, count: slides.length };
  }
  const idsValid = slides.every((slide, index) => slide.id === index + 1 && slide.title.trim().length > 0);
  return { valid: idsValid, count: slides.length };
}

export interface SimpleExerciseRow {
  id: 'bus' | 'velo' | 'voiture';
  label: string;
  formulaText: string;
  score: number;
  expScore: number;
  probability: number;
  isWinner: boolean;
}

/**
 * Computes the step-by-step basic math application exercise for Slide 4:
 * Bus (Réf): Score = 0
 * Vélo: Score = 0.5 * x
 * Voiture: Score = 1.0 * x
 */
export function computeSimpleExercise(x: number): {
  x: number;
  rows: SimpleExerciseRow[];
  totalExp: number;
  winnerLabel: string;
} {
  const raw = [
    { id: 'bus' as const, label: 'Bus (Réf.)', formulaText: '0', score: 0 },
    { id: 'velo' as const, label: 'Vélo', formulaText: `0,5 × ${x}`, score: 0.5 * x },
    { id: 'voiture' as const, label: 'Voiture', formulaText: `1,0 × ${x}`, score: 1.0 * x },
  ];

  const exps = raw.map((item) => Math.exp(item.score));
  const totalExp = exps.reduce((sum, val) => sum + val, 0);
  const probs = exps.map((val) => val / totalExp);
  const maxProb = Math.max(...probs);

  const rows: SimpleExerciseRow[] = raw.map((item, idx) => ({
    ...item,
    expScore: exps[idx],
    probability: probs[idx],
    isWinner: probs[idx] === maxProb && x > 0,
  }));

  const winner = rows.reduce((best, curr) => (curr.probability > best.probability ? curr : best));

  return {
    x,
    rows,
    totalExp,
    winnerLabel: x === 0 ? 'Égalité (33 % chacun)' : winner.label,
  };
}
