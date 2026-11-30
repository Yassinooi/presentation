import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildA1Range,
  buildPresentationExportRows,
  extractSpreadsheetId,
  summarizeSheetColumns,
} from './sheetsHelpers';

test('extractSpreadsheetId parses full URLs and raw IDs safely', () => {
  assert.equal(
    extractSpreadsheetId(
      'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit#gid=0'
    ),
    '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms'
  );
  assert.equal(
    extractSpreadsheetId('1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms'),
    '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms'
  );
  assert.equal(extractSpreadsheetId('   '), null);
  assert.equal(extractSpreadsheetId('short'), null);
});

test('buildA1Range quotes sheet names and escapes single quotes', () => {
  assert.equal(buildA1Range('Données Transport', 'A1:F20'), "'Données Transport'!A1:F20");
  assert.equal(buildA1Range("L'échantillon 2026"), "'L''échantillon 2026'!A1:Z100");
});

test('summarizeSheetColumns detects headers and categorical class counts', () => {
  const sample = [
    ['Distance', 'Budget', 'Mode_Choisi'],
    ['5', 'Bas', 'Bus'],
    ['12', 'Moyen', 'Voiture'],
    ['3', 'Haut', 'Taxi'],
    ['8', 'Bas', 'Bus'],
  ];

  const summary = summarizeSheetColumns(sample);
  assert.equal(summary.rowCount, 4);
  assert.deepEqual(summary.headers, ['Distance', 'Budget', 'Mode_Choisi']);
  const targetCol = summary.columns[2];
  assert.equal(targetCol.distinctValuesCount, 3);
  assert.equal(targetCol.topCategories[0].value, 'Bus');
  assert.equal(targetCol.topCategories[0].count, 2);
});

test('buildPresentationExportRows generates valid header and rows for Slide 4 and Slide 3', () => {
  const slide4Rows = buildPresentationExportRows('exercice_slide4');
  // 1 header + 3 scenarios * 3 classes = 10 rows
  assert.equal(slide4Rows.length, 10);
  assert.equal(slide4Rows[0][0], 'Scénario (X)');

  const slide3Rows = buildPresentationExportRows('simulation_slide3');
  assert.equal(slide3Rows.length, 10);
  assert.equal(slide3Rows[0][0], 'Distance (km)');
});
