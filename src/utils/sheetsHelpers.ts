import { computeSimpleExercise, evaluateTransportChoice } from './presentationMath';

export interface SheetColumnSummary {
  header: string;
  nonEmptyCount: number;
  distinctValuesCount: number;
  topCategories: Array<{ value: string; count: number }>;
}

export interface SheetPreviewSummary {
  headers: string[];
  rowCount: number;
  columns: SheetColumnSummary[];
}

/**
 * Extracts a Google Spreadsheet ID from either a full Google Sheets URL
 * or a raw spreadsheet ID string.
 */
export function extractSpreadsheetId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) {
    return null;
  }

  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch && urlMatch[1]) {
    return urlMatch[1];
  }

  if (/^[a-zA-Z0-9-_]{15,}$/.test(trimmed)) {
    return trimmed;
  }

  return null;
}

/**
 * Formats an A1 notation range safely by single-quoting the actual sheet tab name
 * and escaping embedded single quotes. Never assumes a hardcoded tab name.
 */
export function buildA1Range(sheetTitle: string, cellRange = 'A1:Z100'): string {
  const escapedTitle = sheetTitle.replace(/'/g, "''");
  return `'${escapedTitle}'!${cellRange}`;
}

/**
 * Computes categorical distribution summaries from 2D Google Sheets values.
 * Helpful for inspecting multinomial target variables (3+ classes).
 */
export function summarizeSheetColumns(values: string[][]): SheetPreviewSummary {
  if (!values || values.length === 0) {
    return { headers: [], rowCount: 0, columns: [] };
  }

  const headers = values[0].map((cell, idx) => {
    const label = String(cell ?? '').trim();
    return label || `Colonne ${idx + 1}`;
  });
  const dataRows = values.slice(1);

  const columns: SheetColumnSummary[] = headers.map((header, colIdx) => {
    const counts = new Map<string, number>();
    let nonEmptyCount = 0;

    for (const row of dataRows) {
      const raw = row[colIdx];
      const val = raw === undefined || raw === null ? '' : String(raw).trim();
      if (val !== '') {
        nonEmptyCount += 1;
        counts.set(val, (counts.get(val) ?? 0) + 1);
      }
    }

    const topCategories = Array.from(counts.entries())
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);

    return {
      header,
      nonEmptyCount,
      distinctValuesCount: counts.size,
      topCategories,
    };
  });

  return {
    headers,
    rowCount: dataRows.length,
    columns,
  };
}

/**
 * Builds tabular rows from the presentation's multinomial regression examples
 * (Slide 3 Bus/Taxi/Voiture & Slide 4 Bus/Vélo/Voiture) for exporting or appending
 * to Google Sheets.
 */
export function buildPresentationExportRows(
  datasetType: 'exercice_slide4' | 'simulation_slide3'
): string[][] {
  if (datasetType === 'exercice_slide4') {
    const header = [
      'Scénario (X)',
      'Catégorie',
      'Score linéaire',
      'Exp(Score)',
      'Probabilité (%)',
      'Catégorie prédite',
    ];
    const rows: string[][] = [header];

    for (const x of [0, 1, 2]) {
      const result = computeSimpleExercise(x);
      for (const r of result.rows) {
        rows.push([
          `X = ${x}`,
          r.label,
          r.score.toFixed(1),
          r.expScore.toFixed(2),
          `${Math.round(r.probability * 100)} %`,
          result.winnerLabel,
        ]);
      }
    }
    return rows;
  }

  const header = [
    'Distance (km)',
    'Indice Budget (/10)',
    'Mode',
    'Score linéaire',
    'Probabilité (%)',
    'Mode prédit',
  ];
  const scenarios = [
    { distanceKm: 3, budgetIndex: 8 },
    { distanceKm: 8, budgetIndex: 5 },
    { distanceKm: 18, budgetIndex: 7 },
  ];
  const rows: string[][] = [header];

  for (const s of scenarios) {
    const result = evaluateTransportChoice(s);
    for (const cat of result.categories) {
      rows.push([
        String(s.distanceKm),
        String(s.budgetIndex),
        cat.label,
        cat.score.toFixed(2),
        `${Math.round(cat.probability * 100)} %`,
        result.predicted.label,
      ]);
    }
  }

  return rows;
}
