import { ClientReview } from '../data/studioData';

const SHEETS_API_BASE = 'https://sheets.googleapis.com/v4/spreadsheets';
const HEADERS = ['ID', 'Name', 'Role', 'Rating', 'Quote', 'Date'];

export function extractSpreadsheetId(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match?.[1]) return match[1];
  return trimmed;
}

export function getAppsScriptBridgeCode(spreadsheetId?: string): string {
  const sheetIdValue = spreadsheetId || '';
  return `const SHEET_ID = '${sheetIdValue}';

function getReviewsSheet() {
  const ss = SHEET_ID
    ? SpreadsheetApp.openById(SHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['ID', 'Name', 'Role', 'Rating', 'Quote', 'Date']);
  }
  return sheet;
}

function doGet() {
  const sheet = getReviewsSheet();
  const rows = sheet.getDataRange().getValues();
  const reviews = rows.slice(1)
    .filter((r) => r[1] && r[4])
    .map((r, idx) => ({
      id: String(r[0] || 'sheet-' + (idx + 1)),
      name: String(r[1]),
      role: String(r[2] || 'Client'),
      rating: Math.min(5, Math.max(1, Number(r[3]) || 5)),
      quote: String(r[4]),
      date: String(r[5] || '')
    }))
    .reverse();

  return ContentService
    .createTextOutput(JSON.stringify({ reviews }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const sheet = getReviewsSheet();
  const body = JSON.parse(e.postData.contents || '{}');
  const id = body.id || ('rev-' + Date.now());
  sheet.appendRow([
    id,
    body.name || 'Anonymous',
    body.role || 'Client',
    Math.min(5, Math.max(1, Number(body.rating) || 5)),
    body.quote || '',
    body.date || new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, id }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
}

async function parseGoogleError(res: Response, fallback: string): Promise<string> {
  try {
    const data = await res.json();
    if (data?.error?.message) return data.error.message;
  } catch {
    // Ignore JSON parse error
  }
  return `${fallback} (HTTP ${res.status})`;
}

export async function getFirstSheetMetadata(
  spreadsheetId: string,
  accessToken: string
): Promise<{ spreadsheetTitle: string; sheetTitle: string }> {
  const res = await fetch(
    `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}?fields=properties.title,sheets.properties.title`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  if (!res.ok) {
    throw new Error(await parseGoogleError(res, 'Unable to read Google Sheet metadata'));
  }
  const data = await res.json();
  const sheetTitle = data?.sheets?.[0]?.properties?.title;
  if (!sheetTitle) {
    throw new Error('No tabs were found in the selected Google Sheet.');
  }
  return {
    spreadsheetTitle: data?.properties?.title || 'Google Sheet',
    sheetTitle,
  };
}

export async function createReviewsSpreadsheet(
  accessToken: string,
  seedReviews: ClientReview[]
): Promise<{ spreadsheetId: string; spreadsheetTitle: string; sheetTitle: string }> {
  const createRes = await fetch(SHEETS_API_BASE, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: { title: 'Mavique Studio — Client Reviews' },
      sheets: [{ properties: { title: 'Reviews' } }],
    }),
  });

  if (!createRes.ok) {
    throw new Error(await parseGoogleError(createRes, 'Failed to create Google Sheet'));
  }

  const created = await createRes.json();
  const spreadsheetId = created.spreadsheetId as string;
  const sheetTitle = created.sheets?.[0]?.properties?.title || 'Reviews';

  const rows = [
    HEADERS,
    ...seedReviews
      .slice()
      .reverse()
      .map((r) => [r.id, r.name, r.role, String(r.rating), r.quote, r.date]),
  ];

  const writeRes = await fetch(
    `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(sheetTitle)}!A1:F${rows.length}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: rows }),
    }
  );

  if (!writeRes.ok) {
    throw new Error(await parseGoogleError(writeRes, 'Created sheet, but failed to initialize headers'));
  }

  return {
    spreadsheetId,
    spreadsheetTitle: 'Mavique Studio — Client Reviews',
    sheetTitle,
  };
}

export async function ensureSheetHeaders(
  spreadsheetId: string,
  sheetTitle: string,
  accessToken: string,
  seedReviews: ClientReview[]
): Promise<void> {
  const rows = [
    HEADERS,
    ...seedReviews
      .slice()
      .reverse()
      .map((r) => [r.id, r.name, r.role, String(r.rating), r.quote, r.date]),
  ];

  const res = await fetch(
    `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(sheetTitle)}!A1:F${rows.length}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: rows }),
    }
  );

  if (!res.ok) {
    throw new Error(await parseGoogleError(res, 'Failed to initialize review columns in Google Sheet'));
  }
}

export async function fetchReviewsFromSheet(
  spreadsheetId: string,
  accessToken: string
): Promise<{ reviews: ClientReview[]; spreadsheetTitle: string; sheetTitle: string }> {
  const { spreadsheetTitle, sheetTitle } = await getFirstSheetMetadata(spreadsheetId, accessToken);
  const res = await fetch(
    `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(sheetTitle)}!A1:F500`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (!res.ok) {
    throw new Error(await parseGoogleError(res, 'Failed to read reviews from Google Sheet'));
  }

  const data = await res.json();
  const rows = (data.values as string[][] | undefined) || [];

  const parsed: ClientReview[] = rows
    .slice(1)
    .filter((row) => row[1]?.trim() && row[4]?.trim())
    .map((row, idx) => ({
      id: row[0]?.trim() || `sheet-row-${idx + 1}`,
      name: row[1].trim(),
      role: row[2]?.trim() || 'Client',
      rating: Math.min(5, Math.max(1, Number(row[3]) || 5)),
      quote: row[4].trim(),
      date: row[5]?.trim() || '',
    }))
    .reverse();

  return { reviews: parsed, spreadsheetTitle, sheetTitle };
}

export async function appendReviewToSheet(
  spreadsheetId: string,
  accessToken: string,
  review: ClientReview
): Promise<void> {
  const { sheetTitle } = await getFirstSheetMetadata(spreadsheetId, accessToken);
  const row = [review.id, review.name, review.role, String(review.rating), review.quote, review.date];

  const res = await fetch(
    `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(sheetTitle)}!A:F:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: [row] }),
    }
  );

  if (!res.ok) {
    throw new Error(await parseGoogleError(res, 'Failed to save review to Google Sheet'));
  }
}

export async function fetchReviewsFromWebhook(webhookUrl: string): Promise<ClientReview[]> {
  const separator = webhookUrl.includes('?') ? '&' : '?';
  const res = await fetch(`${webhookUrl}${separator}t=${Date.now()}`, {
    method: 'GET',
    redirect: 'follow',
  });
  if (!res.ok) {
    throw new Error(`Failed to sync public Google Sheet feed (HTTP ${res.status})`);
  }
  const data = await res.json();
  if (!Array.isArray(data?.reviews)) {
    throw new Error('Public Google Sheet endpoint did not return a reviews list.');
  }
  return data.reviews.map((item: Partial<ClientReview>, idx: number) => ({
    id: String(item.id || `webhook-${idx + 1}`),
    name: String(item.name || 'Client'),
    role: String(item.role || 'Client'),
    rating: Math.min(5, Math.max(1, Number(item.rating) || 5)),
    quote: String(item.quote || ''),
    date: String(item.date || ''),
  }));
}

export async function postReviewToWebhook(webhookUrl: string, review: ClientReview): Promise<void> {
  // Use text/plain to avoid CORS preflight failures on Google Apps Script Web Apps
  await fetch(webhookUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(review),
  });
}
