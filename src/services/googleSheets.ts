import { buildA1Range } from '../utils/sheetsHelpers';

export interface DriveSpreadsheetFile {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

export interface SheetTabInfo {
  sheetId: number;
  title: string;
  index: number;
}

export interface SpreadsheetMetadata {
  spreadsheetId: string;
  title: string;
  spreadsheetUrl?: string;
  sheets: SheetTabInfo[];
}

export class GoogleApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'GoogleApiError';
    this.status = status;
  }
}

async function fetchGoogleJson<T>(
  url: string,
  accessToken: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(options?.body ? { 'Content-Type': 'application/json' } : {}),
      ...options?.headers,
    },
  });

  if (!response.ok) {
    let errorMessage = `Erreur API Google (${response.status})`;
    try {
      const payload = await response.json();
      if (payload?.error?.message) {
        errorMessage = payload.error.message;
      }
    } catch {
      // Ignore JSON parsing failure on non-JSON errors
    }
    throw new GoogleApiError(errorMessage, response.status);
  }

  return response.json() as Promise<T>;
}

/**
 * Lists recent Google Spreadsheets accessible to the signed-in user via Google Drive API.
 */
export async function listUserSpreadsheets(
  accessToken: string
): Promise<DriveSpreadsheetFile[]> {
  const query = encodeURIComponent(
    "mimeType='application/vnd.google-apps.spreadsheet' and trashed=false"
  );
  const fields = encodeURIComponent('files(id,name,modifiedTime,webViewLink)');
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&orderBy=modifiedTime%20desc&pageSize=25`;

  const data = await fetchGoogleJson<{ files?: DriveSpreadsheetFile[] }>(url, accessToken);
  return data.files ?? [];
}

/**
 * Fetches spreadsheet metadata including actual sheet tab names (never hardcoding Sheet1).
 */
export async function getSpreadsheetMetadata(
  accessToken: string,
  spreadsheetId: string
): Promise<SpreadsheetMetadata> {
  const fields = encodeURIComponent(
    'spreadsheetId,properties.title,spreadsheetUrl,sheets(properties(sheetId,title,index))'
  );
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId
  )}?fields=${fields}`;

  const data = await fetchGoogleJson<{
    spreadsheetId: string;
    properties?: { title?: string };
    spreadsheetUrl?: string;
    sheets?: Array<{ properties?: { sheetId?: number; title?: string; index?: number } }>;
  }>(url, accessToken);

  const sheets: SheetTabInfo[] = (data.sheets ?? [])
    .map((sheet, idx) => ({
      sheetId: sheet.properties?.sheetId ?? idx,
      title: sheet.properties?.title ?? `Feuille ${idx + 1}`,
      index: sheet.properties?.index ?? idx,
    }))
    .sort((a, b) => a.index - b.index);

  return {
    spreadsheetId: data.spreadsheetId,
    title: data.properties?.title ?? 'Feuille sans titre',
    spreadsheetUrl: data.spreadsheetUrl,
    sheets,
  };
}

/**
 * Reads cell values from the selected sheet tab using its actual tab name.
 */
export async function readSheetValues(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  range = 'A1:Z100'
): Promise<string[][]> {
  const a1 = encodeURIComponent(buildA1Range(sheetTitle, range));
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId
  )}/values/${a1}`;

  const data = await fetchGoogleJson<{ values?: string[][] }>(url, accessToken);
  return data.values ?? [];
}

/**
 * Creates a new Google Spreadsheet with a named initial tab and writes initial rows.
 */
export async function createSpreadsheetWithData(
  accessToken: string,
  spreadsheetTitle: string,
  sheetTabTitle: string,
  rows: string[][]
): Promise<{ spreadsheetId: string; spreadsheetUrl?: string; title: string; sheetTitle: string }> {
  const created = await fetchGoogleJson<{
    spreadsheetId: string;
    spreadsheetUrl?: string;
    properties?: { title?: string };
    sheets?: Array<{ properties?: { title?: string } }>;
  }>('https://sheets.googleapis.com/v4/spreadsheets', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      properties: { title: spreadsheetTitle },
      sheets: [{ properties: { title: sheetTabTitle } }],
    }),
  });

  const actualTab = created.sheets?.[0]?.properties?.title ?? sheetTabTitle;
  const a1 = encodeURIComponent(buildA1Range(actualTab, 'A1'));
  await fetchGoogleJson(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      created.spreadsheetId
    )}/values/${a1}?valueInputOption=USER_ENTERED`,
    accessToken,
    {
      method: 'PUT',
      body: JSON.stringify({ values: rows }),
    }
  );

  return {
    spreadsheetId: created.spreadsheetId,
    spreadsheetUrl: created.spreadsheetUrl,
    title: created.properties?.title ?? spreadsheetTitle,
    sheetTitle: actualTab,
  };
}

/**
 * Appends rows to the selected tab of an existing spreadsheet.
 */
export async function appendRowsToSheet(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  rows: string[][]
): Promise<{ updatedRows: number }> {
  const a1 = encodeURIComponent(buildA1Range(sheetTitle, 'A1'));
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId
  )}/values/${a1}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

  const result = await fetchGoogleJson<{
    updates?: { updatedRows?: number };
  }>(url, accessToken, {
    method: 'POST',
    body: JSON.stringify({ values: rows }),
  });

  return { updatedRows: result.updates?.updatedRows ?? rows.length };
}

/**
 * Replaces cell values starting at A1 on the selected sheet tab.
 */
export async function overwriteSheetValues(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  rows: string[][]
): Promise<{ updatedRows: number }> {
  const a1 = encodeURIComponent(buildA1Range(sheetTitle, 'A1'));
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId
  )}/values/${a1}?valueInputOption=USER_ENTERED`;

  const result = await fetchGoogleJson<{ updatedRows?: number }>(url, accessToken, {
    method: 'PUT',
    body: JSON.stringify({ values: rows }),
  });

  return { updatedRows: result.updatedRows ?? rows.length };
}
