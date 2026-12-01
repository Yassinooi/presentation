import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeOddsRatio,
  computeSimpleExercise,
  computeTransportScores,
  evaluateTransportChoice,
  predictStudentResult,
  softmax,
  validateDeckStructure,
} from './presentationMath';
import { SLIDES } from '../data/slides';

test('softmax returns probabilities summing to 1', () => {
  const probs = softmax([0, 1.2, -0.4]);
  const total = probs.reduce((acc, p) => acc + p, 0);
  assert.ok(Math.abs(total - 1) < 1e-9);
  assert.ok(probs[1] > probs[0] && probs[0] > probs[2]);
});

test('softmax handles large scores without overflow', () => {
  const probs = softmax([1000, 1001, 999]);
  const total = probs.reduce((acc, p) => acc + p, 0);
  assert.ok(Number.isFinite(total));
  assert.ok(Math.abs(total - 1) < 1e-9);
});

test('transport model selects predicted category with highest probability', () => {
  const longDistance = evaluateTransportChoice({ distanceKm: 25, budgetIndex: 7 });
  assert.equal(longDistance.predicted.id, 'voiture');

  const lowBudgetShort = evaluateTransportChoice({ distanceKm: 4, budgetIndex: 2 });
  assert.equal(lowBudgetShort.predicted.id, 'bus');
});

test('reference category Bus always has score 0', () => {
  const scores = computeTransportScores({ distanceKm: 12, budgetIndex: 6 });
  const bus = scores.find((c) => c.id === 'bus');
  assert.equal(bus?.score, 0);
});

test('computeOddsRatio accurately interprets positive, neutral, and negative beta', () => {
  const pos = computeOddsRatio(0.693147);
  assert.equal(pos.direction, 'positif');
  assert.ok(Math.abs(pos.oddsRatio - 2) < 0.01);

  const zero = computeOddsRatio(0);
  assert.equal(zero.direction, 'neutre');
  assert.equal(zero.oddsRatio, 1);

  const neg = computeOddsRatio(-0.693147);
  assert.equal(neg.direction, 'negatif');
  assert.ok(Math.abs(neg.oddsRatio - 0.5) < 0.01);
});

test('deck strictly contains exactly 8 numbered slides', () => {
  const result = validateDeckStructure(SLIDES);
  assert.equal(result.valid, true);
  assert.equal(result.count, 8);
});

test('computeSimpleExercise computes exact probabilities summing to 100%', () => {
  const ex2 = computeSimpleExercise(2);
  const sum = ex2.rows.reduce((acc, r) => acc + r.probability, 0);
  assert.ok(Math.abs(sum - 1) < 1e-9);
  assert.equal(ex2.winnerLabel, 'Voiture');

  const ex0 = computeSimpleExercise(0);
  assert.equal(ex0.winnerLabel, 'Égalité (33 % chacun)');
  assert.ok(Math.abs(ex0.totalExp - 3) < 1e-9);
});

test('predictStudentResult predicts Passable for [13, 7] and sums to 1', () => {
  const res = predictStudentResult(13, 7);
  assert.equal(res.predicted, 'Passable');
  const sum = res.rows.reduce((acc, r) => acc + r.probability, 0);
  assert.ok(Math.abs(sum - 1) < 1e-9);
  const passable = res.rows.find((r) => r.label === 'Passable');
  assert.ok(passable && passable.probability > 0.8);

  const fail = predictStudentResult(3, 1);
  assert.equal(fail.predicted, 'Echec');

  const exc = predictStudentResult(22, 10);
  assert.equal(exc.predicted, 'Excellent');
});
